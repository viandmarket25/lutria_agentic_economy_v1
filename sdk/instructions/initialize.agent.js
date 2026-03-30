import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute, externInstruction, createExternTransaction, createTransaction } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
import PDAS from '../utils/z__pdas.js';
import ACCOUNTS from '../getters/accounts.js';
const connection = new web3.Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new web3.PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
const USDC_MINT = new web3.PublicKey(CONSTANTS.USDC_MINT);

export const initializeAgent = async (_context, agentId, name, agentWallet = null) => {
    return new Promise(async (resolve) => {
        try {
            // Check if agent already exists
            const agentInfo = await _context._accounts.getAgentInfo(
                agentId,
                _context.wallet.publicKey
            );
            // If no error, agent already exists
            if (!agentInfo.error) {
                throw new Error(`Agent with ID ${agentId} already exists`);
            }
            const marketId = "1";
            const [agentPDA, agentBump] = _context.pdas.findAgentPDA(agentId);
            const [agentPerpPDA, agentPerpBump] = _context.pdas.findAgentPerpPDA(agentPDA);
            const [agentPositionPDA, agentPositionBump] = _context.pdas.findPositionPDA(agentPDA, marketId);
            const [agentOrderPDA, agentOrderBump] = _context.pdas.findOrderPDA(agentPDA, marketId);
            const [agentMarketPDA, agentMarketBump] = _context.pdas.findMarketPDA(agentPDA, marketId);
            const [agentAtaPDA, agentAtaBump] = _context.pdas.findAgentUsdcAccountPDA(agentPDA);
            const [protocolPDA, protocolBump] = _context.pdas.findProtocolPDA(1)
            const _w = writer();
            _w.u8(0); // instruction discriminator - initialize (0)
            _w.u64(agentId); // agent ID (u64)
            _w.stringFixed(name, 32);
            _w.u8(agentBump); // agent bump (u8)
            _w.pubkey(agentWallet); // agent wallet address (ENABLED)
            _w.u8(agentPerpBump); // perp bump (u8)
            _w.u8(agentPositionBump); // position bump (u8)
            _w.u8(agentOrderBump); // order bump (u8)
            _w.u8(agentMarketBump); // market bump (u8)
            _w.u8(agentAtaBump); // agent USDC bump (u8)
            _w.u64(Number(marketId)); // market ID (u64)
            _w.u8(Number(1));
            const data = _w.build();
            const accounts = [
                { pubkey: agentPDA, isSigner: false, isWritable: true }, // agent_account
                { pubkey: agentAtaPDA, isSigner: false, isWritable: true }, // agent_ata_account
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // owner_account
                { pubkey: USDC_MINT, isSigner: false, isWritable: false }, // mint_account
                { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // system_program
                { pubkey: TOKEN_PUBKEY, isSigner: false, isWritable: false }, // token_program
                { pubkey: agentPerpPDA, isSigner: false, isWritable: true }, // 
                { pubkey: agentMarketPDA, isSigner: false, isWritable: true }, // 
                { pubkey: agentOrderPDA, isSigner: false, isWritable: true }, // 
                { pubkey: agentPositionPDA, isSigner: false, isWritable: true }, // 
                { pubkey: protocolPDA, isSigner: false, isWritable: true }, // 
            ];
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error("Error initializing agent:", error);
            throw error;
        }
    })
}
