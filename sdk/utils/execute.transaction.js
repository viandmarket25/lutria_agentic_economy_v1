
import { ComputeBudgetProgram, TransactionInstruction, Transaction, Connection } from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from './__writer.js';
import { reader } from './__reader.js';
import LookupTables from './lookup.tables.js';


export const externInstruction = async (programId, accounts, data) => {
    return new TransactionInstruction({
        programId: programId,
        keys: accounts,
        data
    })
}

export const createExternTransaction = async (ix) => {
    const tx = new Transaction();
    withComputeBudget(tx, {
        units: 1_000_000,
        microLamports: 1,
    });
    tx.add(ix);
    return tx;
};

export const buildExternTransactions = async (ixs) => {
    const tx = new Transaction();
    withComputeBudget(tx, {
        units: 1_000_000,
        microLamports: 1,
    });
    for (const ix of ixs) {
        tx.add(ix);
    }
    return tx;
};

export const serializeExternTransaction = async (connection, tx, payer) => {
    tx.feePayer = payer.publicKey;
    const { blockhash } = await connection.getLatestBlockhash();
    tx.recentBlockhash = blockhash;
    const sztx = tx.serialize({
        requireAllSignatures: false,
        verifySignatures: false
    }).toString('base64')
    return sztx;
}

export const serializeExternTx = async (connection, programId, accounts, data, payer) => {
    const transaction = await createTransaction(programId, accounts, data)
    transaction.feePayer = payer.publicKey // new PublicKey(ownerPubkey)
    const { blockhash } = await connection.getLatestBlockhash()
    transaction.recentBlockhash = blockhash
    const serializedTransaction = transaction.serialize({ requireAllSignatures: false }).toString('base64')
    return {
        transaction,
        serializedTransaction,
        //agentPda: agentPda.toString()
    }
}

export const withComputeBudget = (
    tx, {
        units = 1_000_000,       // request up to 1M CUs
        microLamports = 1,      // priority fee per CU
    } = {}
) => {
    tx.add(
        ComputeBudgetProgram.setComputeUnitLimit({
            units,
        }),
        ComputeBudgetProgram.setComputeUnitPrice({
            microLamports,
        }),
    );
    return tx;
};

export const createTransaction = async (programId, accounts, data) => {
    const ix = new TransactionInstruction({
        keys: accounts,
        programId,
        data,
    });
    const tx = new Transaction();
    withComputeBudget(tx, {
        units: 1_000_000,
        microLamports: 1,
    });
    tx.add(ix);
    return tx;
};

export const execute = async (connection, tx, payer, signers = [], web = null) => {
    // ============== web frontend
    if (web) {
        return new Promise(async (resolve, reject) => {
            tx.feePayer = payer.publicKey;
            const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
            tx.recentBlockhash = blockhash;
            tx.lastValidBlockHeight = lastValidBlockHeight;
            const allSigners = [payer, ...signers];
            try {
                // ======================= frontend signing 
                // ========== sign with wallet -> at index 0
                tx = await signers[0].signTransaction(tx);
                const signature = await connection.sendRawTransaction(tx.serialize(), { skipPreflight: false });
                await connection.confirmTransaction(
                    {
                        signature,
                        blockhash,
                        lastValidBlockHeight: (await connection.getBlockHeight()) + 150,
                    },
                    "confirmed"
                );
                resolve(signature);
            } catch (error) {
                reject(error); // Pass the error up to be handled by the caller
            }
        });
    }
    // =============== on node backend
    return new Promise(async (resolve, reject) => {
        tx.feePayer = payer.publicKey;
        const { blockhash } = await connection.getLatestBlockhash();
        tx.recentBlockhash = blockhash;
        const allSigners = [payer, ...signers];
        try {
            tx.sign(...allSigners);
            const signature = await connection.sendRawTransaction(tx.serialize());
            await connection.confirmTransaction({
                signature,
                blockhash,
                lastValidBlockHeight: (await connection.getBlockHeight()) + 150,
            });
            resolve(signature);
        } catch (error) {
            reject(error); // Pass the error up to be handled by the caller
        }
    });
};
