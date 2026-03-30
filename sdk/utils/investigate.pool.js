import web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID, AccountLayout, u64 } from '@solana/spl-token';
import MeteoraClient from '../utils/meteora.js';
import wallet from '../../wallets/dev.wallet.js';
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

class POOL_INVESTIGATOR {
    constructor(connection, wallet) {
        this.connection = connection;
        this.wallet = wallet;
        this.walletKeypair = web3.Keypair.fromSecretKey(bs58.decode(wallet.private));
        this.meteoraSdk = new MeteoraClient(this.connection, this.wallet, {});
    }

    async init() {
        // Try different initialization options for devnet
        this.raydium = await Raydium.load({
            connection: this.connection,
            owner: this.DEV_WALLET,
            cluster: 'devnet', // Explicitly set cluster
            disableLoadToken: true, // Keep token loading enabled
        });
        console.log('✅ Raydium SDK loaded with devnet config');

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

    async findPool() {
        // this.meteoraSdk.

        const _markets = [markets[0], markets[1]]; // 
        // 
        for (const market of _markets) {
            // console.log( this.meteoraSdk )
            const poolAddresses = this.meteoraSdk.derivePoolAddresses(
                market.state,
                market.base,
                market.quote
            );
            //console.log(poolAddresses);
            // ============== print details

            const DLMMModule = await import('@meteora-ag/dlmm');
            const DLMM = DLMMModule.default ?? DLMMModule;
            /*
            const dlmmPool = await DLMM.create(this.connection, market.state);
            const binArrays = await dlmmPool.getBinArrayForSwap(true);
            const binArrayPubkeys = binArrays.map(ba => ba.publicKey); // this.meteoraSdk.getPoolInfo(market.state)
            console.log(binArrayPubkeys)
            */

            const pool = await DLMM.getTokensMintFromPoolAddress(this.connection, market.state, {})
            ///dlmmPool
            console.log(pool)


            /*

            const rx =  await this.connection.getAccountInfo(poolAddresses.reserveX);
            const ry =  await this.connection.getAccountInfo(poolAddresses.reserveY);
            const decoded = {
                x: AccountLayout.decode(rx.data),
                y: AccountLayout.decode(ry.data),
            }
            const Info = {
                x: rx,
                y: ry,
                decoded: {
                    decoded,
                    xamount: Number( u64.fromBuffer(decoded.x.amount)),
                    yamount: Number( u64.fromBuffer(decoded.y.amount)),
                }
            } 
            console.log( Info)
            */

        }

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

const investigator = new POOL_INVESTIGATOR(connection, wallet);
investigator.findPool()



module.exports = {
    POOL_INVESTIGATOR,
    pools: []
};
