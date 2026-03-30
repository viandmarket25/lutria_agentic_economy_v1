import web3 from '@solana/web3.js';
import bs58 from 'bs58';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute, externInstruction, createExternTransaction, createTransaction, serializeExternTx } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);


export const initializeProtocol = async (_context, protocolName = "Raw Vault Protocol", protocolVersion = 1) => {
    return new Promise(async (resolve) => {
        try {
            const [protocolPDA, protocolBump] = _context.pdas.findProtocolPDA(protocolVersion);
            console.log("Protocol PDA:", protocolPDA.toBase58());
            const _w = writer();
            _w.u8(27);
            _w.stringFixed(protocolName, 32);
            _w.u64(UTILS.decimal9(0.05));
            _w.u8(protocolBump);
            _w.u16(protocolVersion);
            _w.pubkey(_context.wallet.publicKey);
            _w.pubkey(_context.wallet.publicKey);
            _w.pubkey(_context.wallet.publicKey);
            const data = _w.build();
            const accounts = [
                { pubkey: protocolPDA, isSigner: false, isWritable: true }, // protocol_account
                { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // owner_account
                { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // system_program
            ];
            const ix = await externInstruction(PROTOCOL_PROGRAM_ID, accounts, data );
            const tx = await createExternTransaction(ix);
            resolve({ data, accounts, ix, tx });
        } catch (error) {
            console.error("Error initializing protocol:", error);
            throw error;
        }
    });
}

