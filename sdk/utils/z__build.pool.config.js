import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from '@solana/spl-token';
import MeteoraClient from '../utils/meteora.js';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
// Connection to Solana cluster (using Helius RPC)
const connection = new web3.Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new web3.PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
import { PoolFetchType, Api, Raydium, } from '@raydium-io/raydium-sdk-v2';

/**
 * DLMM Utility functions for perpetual trading operations
 */

/*

    - fetch existing pools
    - get swap quotes
    - execute swaps
    - test pyth integration

    sol devnet usdc pool
    9sEu85vhNJ7pL6VJVT4JMBH6FYMe9osoSm5M14fn7pqK

*/

class POOL_BUILDER {
    constructor(connection, wallet, network = 'devnet') {
        this.connection = connection;
        this.network = network
    }

    async init() {
        // Try different initialization options for devnet
        this.raydium = await Raydium.load({
            connection: this.connection,
            owner: this.DEV_WALLET,
            cluster: 'devnet', // Explicitly set cluster
            disableLoadToken: true, // Keep token loading enabled
        });
        console.log('<< Raydium >>');
        //await this.setupDriftProgram();
    }

    // Derive event authority for DLMM
    _deriveEventAuthority() {
        const [eventAuthority] = PublicKey.findProgramAddressSync(
            [Buffer.from("__event_authority")],
            this.dlmmProgramId
        );
        return eventAuthority;
    }

    loadMeteoraPoolByMarketId(marketId) {
        const pools = this.loadMarketPoolData();
        for (let i = 0; i < pools.length; i++) {
            const pool = pools[i];
            if (Number(marketId - 1) == i) {
                return pool;
            }
        }
    }

    async getRaydiumPoolByMints(mintA, mintB) {
        // `
        // https://api-v3-devnet.raydium.io/pools/info/mint?mint1=So11111111111111111111111111111111111111112&mint2=4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU&poolType=concentrated&poolSortField=default&sortType=desc&pageSize=1000&page=1
        // `
        // const query = `${url}mint1=${mintA}&mint2=${mintB}&poolType=concentrated&poolSortField=default&sortType=desc&pageSize=100&page=1`
        // const pool = await fetch(query);
        // pool info
        // https://api-v3-devnet.raydium.io/pools/info/ids?ids=FXAXqgjNK6JVzVV2frumKTEuxC8hTEUhVTJTRhMMwLmM
        const BASE_URL = "https://api-v3-devnet.raydium.io/pools/info/mint";
        const params = new URLSearchParams({
            mint1: mintA,
            mint2: mintB,
            poolType: "concentrated",
            poolSortField: "default",
            sortType: "desc",
            pageSize: "1000",
            page: "1"
        });

        const url = `${BASE_URL}?${params.toString()}`;
        const res = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
        });
        //console.log(res)
        const pool = await res.json();
        console.log(pool.data.data);
        //console.log(pool)
    }

    // ==================
    async loadRaydiumPoolByMarketId(marketId) {
        return new Promise(async(resolve) => {
            const pools = this.loadMarketPoolData();
            
            // ==========
            // get raydium pool
            for (let i = 0; i < pools.length; i++) {
                const _pool = pools[i];
                if (Number(marketId - 1) == i) {
                    // =========== market state is pool id 
                    const poolId = _pool.merge.state;
                    // ==========
                    const pool = await this.raydium.clmm.getPoolInfoFromRpc(poolId);
                    const tickData = pool.tickData[poolId];
                    const tickArrays = [];
                    for (const key of Object.keys(tickData)) {
                        const tickArray = tickData[key];
                        tickArrays.push(tickArray.address);
                    }
                    //console.log(pool.poolInfo)
                    const POOL_INFO = pool.poolInfo;
                    const poolData = {
                        ..._pool.merge,
                        poolState: new PublicKey(POOL_INFO.id),
                        ammConfig: POOL_INFO.ammConfig.id,
                        inputVault: new PublicKey(POOL_INFO.vaultA),
                        outputVault: new PublicKey(POOL_INFO.vaultB),
                        inputVaultMint: new PublicKey(POOL_INFO.mintA.address),
                        outputVaultMint: new PublicKey(POOL_INFO.mintB.address),
                        observationState: new PublicKey(POOL_INFO.observationId),
                        oracle: new PublicKey(POOL_INFO.observationId),
                        tickArrays,
                    }
                    resolve(poolData);
                }
            }
        })
    }

    loadMarkets() {
        // check if pool data exist
        const POOLS = [];
        for (const market of markets) {
            // load pool data
            const poolAddresses = this.meteoraSdk.derivePoolAddresses(
                market.state,
                market.base,
                market.quote
            );
            const merge = {
                    ...market,
                    ...poolAddresses,
                }
                //console.log(merge);
            POOLS.push({
                name: merge.name,
                merge: merge
            });
        }
        return POOLS;
    }

    loadMarketPoolData() {
        // check if pool data exist
        const POOLS = [];
        for (const market of markets) {
            // load pool data
            if (market.exchange == 'meteora') {
                const poolAddresses = this.meteoraSdk.derivePoolAddresses(
                    market.state,
                    market.base,
                    market.quote
                );
                const merge = {
                    ...market,
                    ...poolAddresses,
                }
                POOLS.push({
                    name: merge.name,
                    merge: merge
                });

            } else if (market.exchange == 'raydium') {
                const merge = {
                    ...market
                }
                POOLS.push({
                    name: merge.name,
                    merge: merge
                });
            }
        }
        return POOLS;
    }
}

//const poolData = new POOL_DATA( connection, wallet );
export { POOL_BUILDER };
export const pools = [];