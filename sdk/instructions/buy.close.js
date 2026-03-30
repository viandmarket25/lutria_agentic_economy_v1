import web3 from '@solana/web3.js';
import bs58 from 'bs58';
import wallet from '../../wallets/dev.wallet.js';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute,  externInstruction, createExternTransaction, createTransaction } from '../utils/execute.transaction.js';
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
import { _retrieveRaydiumAccounts } from '../utils/raydium.accounts.js';


export const buyClose = (_context, agentId, marketId, positionId, minAmountOut, currentPriceX64, swapYtoX = false, exchange) => {
    return new Promise(async (resolve) => {
        try {
            let EXCHANGE_ACCOUNTS = null;
            console.log(`AGENT: ${agentId} DEX: ${exchange == 1 ? 'Meteora' : 'Raydium'}`)
            if (exchange == 2) {
                EXCHANGE_ACCOUNTS = await _retrieveRaydiumAccounts(_context, agentId, marketId, swapYtoX, positionId);
            }
            let accounts = EXCHANGE_ACCOUNTS.accounts;
            const _w = writer();
            _w.u8(13); // action - perps instruction
            _w.u64(BigInt(positionId)); // position_id
            _w.u64(UTILS.decimal6(minAmountOut)); // min_amount_out for Sol 9 decimals
            _w.u64(BigInt(currentPriceX64)); // upper 64 bits of current_price_x64
            _w.u8(EXCHANGE_ACCOUNTS.bumps.positionBump);
            _w.u8(exchange);
            if (exchange == 2) {
                // =========== swapping on Raydium
                if (swapYtoX) {
                    _w.bool(0);
                } else {
                    _w.bool(1);
                }
            }
            const data = _w.build();
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error("Error closing position:", error);
            throw error;
        }
    });
}
