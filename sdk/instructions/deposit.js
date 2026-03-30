import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute, externInstruction, createExternTransaction, createTransaction } from '../utils/execute.transaction.js';
import BN from 'bn.js';
import * as UTILS from '../utils/utils.js';
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new web3.PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
const USDC_MINT = new web3.PublicKey(CONSTANTS.USDC_MINT);

export const deposit = async(_context, agentId, amount) => {
    return new Promise(async(resolve) => {
        try {
            const [agentPda, agentBump] = _context.pdas.findAgentPDA(agentId);
            const [agentAtaPda, agentAtaBump] = _context.pdas.findAgentAtaPDA(agentPda);
            const depositorAta = await _context.pdas.findDepositorUsdcAccountPDA(USDC_MINT, _context.wallet.publicKey);
            const _w = writer();
            _w.u8(1); // action - deposit
            _w.u64(UTILS.decimal6(amount)); // BigInt(amount)
            const data = _w.build();
            const accounts = [
                { pubkey: agentPda, isSigner: false, isWritable: true }, // agent_account
                { pubkey: agentAtaPda, isSigner: false, isWritable: true }, // agent_ata_account
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // depositor_account (signer) 
                { pubkey: USDC_MINT, isSigner: false, isWritable: false }, // mint_account
                { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // system_program
                { pubkey: TOKEN_PUBKEY, isSigner: false, isWritable: false }, // token_program
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // depositor_account (signer)         
                { pubkey: depositorAta, isSigner: false, isWritable: true }, // depositor_ata_account
            ];
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error("Error depositing to agent:", error);
            throw error;
        }
    })
};