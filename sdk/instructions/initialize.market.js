import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute, externInstruction, createExternTransaction, createTransaction } from '../utils/execute.transaction.js';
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

export const initializeMarket = async(_context, agentId, marketId, marketConfig) => {
    return new Promise(async(resolve) => {
        try {
            const [vaultPda, vaultBump] = _context.pdas.findAgentPDA(agentId);
            const [marketPda, marketBump] = _context.pdas.findMarketPDA(vaultPda, marketId);
            const marketAccountInfo = await _context.connection.getAccountInfo(marketPda);
            const [vaultQuoteTokenAccount, vaultUsdcBump] = _context.pdas.findAgentAtaPDA( vaultPda );
            const [vaultBaseTokenAccount, vaultBaseBump] = _context.pdas.findAgentBaseTokenPDA( vaultPda, marketConfig.base );
            const _w = writer();
            _w.u8(17); // instruction discriminator for initialize_market (from lib.rs)
            _w.u8(6); // base decimals (placeholder - adjust as needed)
            _w.u8(6); // quote decimals (placeholder - adjust as needed)
            _w.u64(marketId); // market ID (8 bytes)
            _w.u8(marketBump); // market PDA bump (1 byte)
            _w.u8(vaultBaseBump); // to create ata
            const data = _w.build();
            const accounts = [
                { pubkey: vaultPda, isSigner: false, isWritable: false }, // vault_account
                { pubkey: marketPda, isSigner: false, isWritable: true }, // market_account
                { pubkey: marketConfig.state, isSigner: false, isWritable: false }, // state address, pair 
                { pubkey: marketConfig.base, isSigner: false, isWritable: false }, // base_mint
                { pubkey: marketConfig.quote, isSigner: false, isWritable: false }, // quote_mint
                { pubkey: vaultBaseTokenAccount, isSigner: false, isWritable: true }, // vault_base_token_account
                { pubkey: vaultQuoteTokenAccount, isSigner: false, isWritable: true }, // vault_quote_token_account
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // payer_account
                { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // system_program
                { pubkey: TOKEN_PUBKEY, isSigner: false, isWritable: false }, // token_program
                { pubkey: marketConfig.oracle, isSigner: false, isWritable: false }, // token_program
            ];
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error(`Error initializing Market ${marketId} (${marketConfig.name}):`, error);
            throw error;
        }
    })
};

