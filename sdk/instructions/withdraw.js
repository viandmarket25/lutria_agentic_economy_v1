import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute, externInstruction, createExternTransaction, createTransaction } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
const connection = new web3.Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new web3.PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
const USDC_MINT = new web3.PublicKey(CONSTANTS.USDC_MINT);

export const withdraw = async(_context, agentId, amount) => {
    return new Promise(async(resolve) => {
        try {
            const [agentPda, agentBump] = _context.pdas.findAgentPDA(agentId);
            console.log("Agent PDA:", agentPda.toBase58());
            const [agentAtaPda, agentAtaBump] = _context.pdas.findAgentAtaPDA(agentPda);
            console.log("Agent ATA PDA:", agentAtaPda.toBase58());
            const withdrawerAta = await getAssociatedTokenAddress(
                USDC_MINT,
                _context.wallet.publicKey
            );
            console.log("Withdrawer ATA:", withdrawerAta.toBase58());
            const _w = writer();
            _w.u8(2); // action - withdraw
            _w.u64(UTILS.decimal6(amount)); // Pass amount directly (no shares)
            console.log("Withdraw amount:", amount)
            const data = _w.build();
            const accounts = [
                { pubkey: agentPda, isSigner: false, isWritable: true }, // agent_account
                { pubkey: agentAtaPda, isSigner: false, isWritable: true }, // agent_ata_account
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // depositor_account (signer) 
                { pubkey: USDC_MINT, isSigner: false, isWritable: false }, // mint_account
                { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // system_program
                { pubkey: TOKEN_PUBKEY, isSigner: false, isWritable: false }, // token_program
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // depositor_account (signer)         
                { pubkey: withdrawerAta, isSigner: false, isWritable: true }, // withdrawer_ata_account
            ];
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error("Error withdrawing from agent:", error);
            throw error;
        }
    })
};