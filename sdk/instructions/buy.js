import web3 from '@solana/web3.js';
import bs58 from 'bs58';
import wallet from '../../wallets/dev.wallet.js';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute,  externInstruction, createExternTransaction,  createTransaction } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
const connection = new web3.Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new web3.PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
import MeteoraClient from '../utils/meteora.js';
import * as marketPools from '../utils/z__build.pool.config.js';
import PDAS from '../utils/z__pdas.js';
import ACCOUNTS from '../getters/accounts.js';
import LookupTables from '../utils/lookup.tables.js';
import { _retrieveRaydiumAccounts } from '../utils/raydium.accounts.js';


export const buy = async (_context, agentId, marketId, amountIn, minAmountOut, entryPriceX64, swapYtoX, exchange, stopLossPriceX64 = 0, takeProfitPriceX64 = 0) => {
    return new Promise(async (resolve) => {
        try {
            //const swapAccounts = new SWAP_ACCOUNTS(_context.connection, null);
            const lookupTables = new LookupTables(_context.connection, null);
            let EXCHANGE_ACCOUNTS = null;
            console.log(`AGENT: ${agentId} DEX: ${exchange == 1 ? 'Meteora' : 'Raydium'}`)
            // ========== 1 Meteora
            // ========== 2 Raydium
            if (exchange == 2) {
                EXCHANGE_ACCOUNTS = await _retrieveRaydiumAccounts(_context, agentId, marketId, swapYtoX);
            }
            let accounts = EXCHANGE_ACCOUNTS.accounts;
            const sqrtPriceX64 = 0n;
            console.log('square root price >>>', sqrtPriceX64)
            const _w = writer();
            _w.u8(12);
            _w.u64(UTILS.decimal6(amountIn)); // amount_in
            _w.u64(UTILS.decimal9(minAmountOut)); // min_amount_out
            _w.u64(BigInt(entryPriceX64)); // entry_price_x64
            _w.u128(sqrtPriceX64); // sqrt_price_limit_x64
            _w.u8(EXCHANGE_ACCOUNTS.bumps.positionBump);
            _w.u8(exchange);
            if (exchange == 2) {
                // =========== swapping on Raydium
                if (swapYtoX) {
                    _w.bool(1);
                } else {
                    _w.bool(0);
                }
            }
            _w.u8(marketId);
            _w.u64(UTILS.decimal6(stopLossPriceX64)); // stop_loss_price_x64 (in micro-units)
            _w.u64(UTILS.decimal6(takeProfitPriceX64)); // take_profit_price_x64 (in micro-units)
            _w.u8(EXCHANGE_ACCOUNTS.bumps.slOrderBump); // SL pending order account bump
            _w.u8(EXCHANGE_ACCOUNTS.bumps.tpOrderBump); // TP pending order account bump
            const data = _w.build();
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error("Error executing long position:", error);
            throw error;
        }
    });
}
