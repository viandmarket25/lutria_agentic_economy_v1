
import chalk from "chalk";
import web3js from '@solana/web3.js';
const { PublicKey, Connection, getParsedTransaction, Keypair } = web3js
import bs58 from 'bs58';
import wallet from '../../wallets/dev.wallet.js';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
const connection = new Connection(CONSTANTS.MAINNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
const USDC_MINT = new PublicKey(CONSTANTS.USDC_MINT);
import MarketInitializer from '../scripts/initialize.markets.js';
import PDAS from '../utils/z__pdas.js';
import ACCOUNTS from '../getters/accounts.js';
import BufferedProcessor from '../utils/stream.buffer.js'
//  '../../oracle.v1/src/libs/stream.markets/scripts/utils/stream.buffer.js';
import fs from 'fs';
import { WebSocket } from "ws";
const ws = new WebSocket(CONSTANTS.DRIFT_WSS_MAINNET);
import readline from 'readline';
import Table from 'cli-table3';
import OHLCVAggregator from './ohlcv-aggregator.js';


class StatePools {
    constructor(connection, wallet) {
        this.connection = connection;
        this.wallet = wallet;
        this.walletKeypair = Keypair.fromSecretKey(bs58.decode(wallet.private));
        this.pdas = new PDAS(this.connection, this.wallet);
        this.accounts = new ACCOUNTS(this.connection, this.wallet);
        this.watchListPrograms = [CONSTANTS.CLMM_PROGRAM_ID_MAINNET_PK, CONSTANTS.DLMM_PROGRAM_ID_PK]; // CONSTANTS.DLMM_PROGRAM_ID_PK
        this.raydiumPools = [
            { name: '0.04%', id: new PublicKey("3ucNos4NbumPLZNWztqGHNFFgkHeRMBQAVemeeomsUxv") },
            { name: '0.01%', id: new PublicKey("8sLbNZoA1cfnvMJLPfp98ZLAnFSYCFApfJKMbiXNLwxj"), },
            { name: '0.02%', id: new PublicKey("CYbD9RaToYMtWKA7QZyoLahnHdWq553Vm62Lh6qWtuxq"), },
        ]; // usdc pools
        this.meteoraPools = [

        ];
        this.t = null;
        this.trades = [];
        this.swaps = [];
        
        // Initialize OHLCV Aggregator
        this.ohlcvAggregator = new OHLCVAggregator(connection);
        this.ohlcvAggregator.start();
        
        this.run();
        this.buffers = {
            swaps: new BufferedProcessor({
                maxBufferSize: 1000,
                baseBatchSize: 5,
                maxBatchSize: 50,
                processIntervalMs: 100,
                processMessage: (msg) => this.processSwapMessage(msg),
                onHighPressure: (pressure) => console.warn(`🔥 Swap buffer pressure: ${(pressure * 100).toFixed(1)}%`)
            }),
        };
        //this.startBufferProcessors();
    }

    /**
     * Start buffer processors
     */
    startBufferProcessors() {
        Object.values(this.buffers).forEach(buffer => buffer.start());
        console.log(chalk.cyan.bold.dim(`\n#########################  BUFFERED LOGS ##########################\n`));
    }

    async processSwapMessage(message) {

    }

    // ==== add swap
    addSwap(message) {
        // ===========
        this.buffers.swaps.add(message);
    }

    async getPool(id) {

        /*
            curl -X 'GET' \
        'https://api-v3.raydium.io/pools/info/ids?ids=3ucNos4NbumPLZNWztqGHNFFgkHeRMBQAVemeeomsUxv' \
        -H 'accept: application/json'
        */
        const BASE_URL = "https://api-v3.raydium.io/pools/info/ids";
        const params = new URLSearchParams({
            ids: '3ucNos4NbumPLZNWztqGHNFFgkHeRMBQAVemeeomsUxv',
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
        console.log(pool)

    }

    formatVolume(vol) {
        //return 'm'
        if (vol >= 1e9) {
            return `${(vol / 1e9).toFixed(1)}B`;
        } else if (vol >= 1e6) {
            return `${(vol / 1e6).toFixed(1)}M`;
        } else if (vol >= 1e3) {
            return `${(vol / 1e3).toFixed(1)}K`;
        }
        if (vol <= 0) {
            return vol.toFixed();
        }

        return (vol = 0 ? 0 : vol.toFixed(3));
    }

    async readRaydiumPrice(buffer, name) {
        const r = reader(buffer);
        r.anchor_discriminator(); // anchor bytes
        const bump = r.u8();
        const amm_config = r.pubkey();
        const owner = r.pubkey();
        const mint0 = r.pubkey();
        const mint1 = r.pubkey();
        const vault0 = r.pubkey();
        const vault1 = r.pubkey();
        const observation = r.pubkey();
        const decimals0 = r.u8();
        const decimals1 = r.u8();
        const tick_spacing = r.u16();

        // --- CORE POOL STATE ---
        const liquidity = r.u128();
        const sqrt_price_x64 = r.u128();
        const tick_current = r.i32(); // signed 32-bit
        const padding3 = r.u16();
        const padding4 = r.u16();

        const fee_growth_global_0_x64 = r.u128();
        const fee_growth_global_1_x64 = r.u128();
        const protocol_fees_token_0 = r.u64();
        const protocol_fees_token_1 = r.u64();

        // --- SWAP AMOUNTS ---
        const swap_in_amount_token_0 = r.u128(); // SOL → USDC (SOL spent)
        const swap_out_amount_token_1 = r.u128(); // SOL → USDC (USDC received)
        const swap_in_amount_token_1 = r.u128(); // USDC → SOL (USDC spent)
        const swap_out_amount_token_0 = r.u128(); // USDC → SOL (SOL received)

        // --- COMPUTE CURRENT PRICE ---
        const price = this.getPriceFromSqrtPriceX64(sqrt_price_x64, decimals0, decimals1);

        // --- INIT DELTAS ---
        let solBought = 0, solSold = 0, usdcSpent = 0, usdcGained = 0;
        let feeSOL = 0, feeUSDC = 0;
        let tradeType = null;

        const prev = this.swaps[this.swaps.length - 1];

        if (prev) {
            const dIn0 = swap_in_amount_token_0 - prev.swap_in_amount_token_0;
            const dOut1 = swap_out_amount_token_1 - prev.swap_out_amount_token_1;
            const dIn1 = swap_in_amount_token_1 - prev.swap_in_amount_token_1;
            const dOut0 = swap_out_amount_token_0 - prev.swap_out_amount_token_0;
            solSold = Number(dIn0) / 1e9;
            solBought = Number(dOut0) / 1e9;
            usdcSpent = Number(dIn1) / 1e6;
            usdcGained = Number(dOut1) / 1e6;
            tradeType = solBought > 0 ? 'buy' : (solSold > 0 ? 'sell' : null);
            // --- Fees calculation ---
            const deltaFee0 = fee_growth_global_0_x64 - prev.fee_growth_global_0_x64;
            const deltaFee1 = fee_growth_global_1_x64 - prev.fee_growth_global_1_x64;
            const Q64 = BigInt("18446744073709551616"); // 2^64
            const feeSOL_BN = deltaFee0 * liquidity / Q64;
            const feeUSDC_BN = deltaFee1 * liquidity / Q64;
            feeSOL = Number(feeSOL_BN) / 1e9;
            feeUSDC = Number(feeUSDC_BN) / 1e6;
        }

        let size, side;
        size = 0;
        if (solBought > 0) {
            size = solBought * price;
            side = 'buy';
        } else if (solSold > 0) {
            size = solSold * price;
            side = 'sell';
        }

        const swap = {
            trade: {
                dex: `PF:${name}`, // RAYDIUM
                coin: 'SOL',
                side: side,
                size: size, //tradeType == 'buy' ? (solBought*price) : (solSold*price),
                timestamp: Date.now(),
                price,
                feeSOL,
                feeUSDC
            },
            solBought,
            solSold,
            usdcSpent,
            usdcGained,
            pair: 'SOL.USDC',
            price,
            liquidity,
            tick: tick_current,
            sqrt_price_x64,
            decimals0,
            decimals1,
            solBought,
            solSold,
            usdcSpent,
            usdcGained,
            swap_in_amount_token_0,
            swap_out_amount_token_1,
            swap_in_amount_token_1,
            swap_out_amount_token_0,
            fee_growth_global_0_x64,
            fee_growth_global_1_x64,
            timestamp: Date.now()
        };

        // ========== add initial swap
        if (this.swaps.length == 0) {
            this.swaps.push(swap);
        } else {
            // Save current snapshot for next delta computation
            if (solSold > 0 || solBought > 0 || usdcSpent > 0 || usdcGained > 0) {
                this.swaps.push(swap);
                this.trades.push(swap.trade)
                
                // Send trade data to OHLCV Aggregator
                const volume = swap.trade.size; // Trade volume in USDC
                const price = swap.trade.price; // Current price
                const marketId = 1; // SOL/USDC market
                
                this.ohlcvAggregator.addTrade(marketId, price, volume, swap.timestamp);
                
                //console.log(swap)
                return swap;
            }
        }

        // console.log(    solBought,
        //     solSold,
        //     usdcSpent,
        //     usdcGained,)
        return false;
    }

    getPriceFromSqrtPriceX64(sqrtPriceX64, decimals0, decimals1) {
        const Q64 = BigInt("0x10000000000000000"); // 2^64
        const sqrtPrice = Number(sqrtPriceX64) / Number(Q64);
        const price = sqrtPrice * sqrtPrice;
        const decimalAdj = 10 ** (decimals0 - decimals1);
        return price * decimalAdj;
    }

    printTrade(decoded) {
        const processedOrder = decoded.trade;
        const isBuy = processedOrder.side === 'buy';
        // --- Prepare raw values with padding for alignment ---
        const dexRaw = processedOrder.dex.padEnd(10);               // DEX name, left-aligned
        const coinRaw = processedOrder.coin.toUpperCase().padEnd(6); // Coin, left-aligned
        const sideRaw = isBuy ? 'BUY' : 'SELL';
        const sidePadded = sideRaw.padEnd(5);                       // Side, left-aligned (BUY_ _ or SELL_)
        const sizeRaw = this.formatVolume(processedOrder.size).padStart(12); // Size, right-aligned
        const priceRaw = processedOrder.price.toFixed(4).padStart(12);       // Price, right-aligned
        const timeRaw = new Date(processedOrder.timestamp).toLocaleTimeString().padStart(10);
        // --- Apply colors and backgrounds ---
        const dexColored = chalk.dim(dexRaw);
        const coinColored = chalk.gray(coinRaw);
        // Buy: green background with black text; Sell: red background with black text
        const sideColored = isBuy
            ? chalk.bgGreen.black(sidePadded)
            : chalk.bgRed.black(sidePadded);
        const sizeColored = chalk.magenta.bold(sizeRaw);
        const priceColored = chalk.cyan.bold(priceRaw);
        const timeColored = chalk.dim(timeRaw);
        // --- Print the formatted line --- 
        console.log(
            `${dexColored} ${coinColored} ${sideColored} ${sizeColored} ${priceColored} ${timeColored}`
        );
    }

    watchRaydium() {
        /**** 
        console.log(chalk.cyan.bold.dim(`\n#########################  PROGRAM LOGS ##########################\n`));
        console.log(chalk.cyan.bold.dim(`\n#########################  END LOGS ##########################\n`));
        ****/
        // ============ ============== ====== Raydium
        for (const pool of this.raydiumPools) {
            this.connection.onAccountChange(pool.id, async (accountInfo) => {
                const data = accountInfo.data;
                // ===============================
                //console.log(data);
                const decoded = await this.readRaydiumPrice(data, pool.name);
                //console.log(decoded);
                // ========================= print trade
                // ========================= print trade
                if (decoded) {
                    // ======== if an actual trade
                    this.printTrade(decoded);
                }
            });
        }
    }

    async run() {
        this.watchRaydium();
    }

    // OHLCV Aggregator methods
    addPriceAlert(marketId, price, condition, agentId, action, amount) {
        return this.ohlcvAggregator.addPriceAlert(marketId, price, condition, agentId, action, amount);
    }

    removePriceAlert(marketId, alertId) {
        return this.ohlcvAggregator.removePriceAlert(marketId, alertId);
    }

    getLatestOHLCV(marketId, count) {
        return this.ohlcvAggregator.getLatestOHLCV(marketId, count);
    }

    getCurrentPrice(marketId) {
        return this.ohlcvAggregator.getCurrentPrice(marketId);
    }

    getPriceHistory(marketId, periodMs) {
        return this.ohlcvAggregator.getPriceHistory(marketId, periodMs);
    }

    onPriceAlert(callback) {
        this.ohlcvAggregator.on('priceAlertTriggered', callback);
    }
}

const statePools = new StatePools(connection, wallet)
