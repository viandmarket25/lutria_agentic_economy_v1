import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import fs from 'fs';
import path from 'path';
import { execute, createTransaction } from './execute.transaction.js';

/**
 * Address Lookup Table (ALT) utility class for managing lookup tables
 * and creating versioned transactions with reduced size
 */
class LookupTables {
    constructor(connection, wallet) {
        this.connection = connection;
        this.wallet = wallet;
        this.lookupTables = new Map(); // Runtime cache for lookup tables
        this.storageFile = path.join(process.cwd(), 'lookup-tables.json');
        this.loadPersistentTables();
    }

    /**
     * Load persistent lookup table storage from file
     */
    loadPersistentTables() {
        try {
            if (fs.existsSync(this.storageFile)) {
                const data = fs.readFileSync(this.storageFile, 'utf8');
                const storedTables = JSON.parse(data);
                
                for (const [key, address] of Object.entries(storedTables)) {
                    this.lookupTables.set(key, new web3.PublicKey(address));
                }
                console.log(`Loaded ${this.lookupTables.size} persistent lookup tables`);
            }
        } catch (error) {
            console.warn('Could not load persistent lookup tables:', error.message);
        }
    }

    /**
     * Save persistent lookup table storage to file
     */
    savePersistentTables() {
        try {
            const data = {};
            for (const [key, pubkey] of this.lookupTables.entries()) {
                data[key] = pubkey.toBase58();
            }
            fs.writeFileSync(this.storageFile, JSON.stringify(data, null, 2));
        } catch (error) {
            console.warn('Could not save persistent lookup tables:', error.message);
        }
    }

    /**
     * Find the best matching existing lookup table for a set of accounts
     * @param {Array} accounts - Array of account objects
     * @returns {PublicKey|null} - Best matching lookup table address or null
     */
    findBestMatchingLookupTable(accounts) {
        const targetAccounts = new Set(accounts.map(acc => acc.pubkey.toBase58()));
        let bestMatch = null;
        let bestMatchScore = 0;
        
        for (const [key, lookupTableAddress] of this.lookupTables.entries()) {
            const storedAccounts = new Set(key.split('|'));
            
            // Calculate intersection (common accounts)
            const intersection = new Set([...targetAccounts].filter(x => storedAccounts.has(x)));
            const intersectionSize = intersection.size;
            
            // Calculate score based on coverage and efficiency
            const coverage = intersectionSize / targetAccounts.size;
            const efficiency = intersectionSize / storedAccounts.size;
            const score = coverage * 0.7 + efficiency * 0.3; // Weight coverage more heavily
            
            if (score > bestMatchScore && coverage > 0.8) { // Require at least 80% coverage
                bestMatchScore = score;
                bestMatch = lookupTableAddress;
            }
        }
        
        return bestMatch;
    }

    /**
     * Create or get an Address Lookup Table for a specific set of accounts
     * @param {Array} accounts - Array of account public keys
     * @returns {Promise<PublicKey>} - Lookup table address
     */
    async getOrCreateLookupTable(accounts) {
        // Create a unique key for this set of accounts
        const accountsKey = accounts.map(acc => acc.pubkey.toBase58()).sort().join('|');
        if (this.lookupTables.has(accountsKey)) {
            console.log('Reusing existing lookup table (exact match)');
            return this.lookupTables.get(accountsKey);
        }
        const bestMatch = this.findBestMatchingLookupTable(accounts);
        if (bestMatch) {
            console.log('Reusing existing lookup table (best match)');
            return bestMatch;
        }
        const recentSlot = await this.connection.getSlot();
        const [createIx, lookupTableAddress] = web3.AddressLookupTableProgram.createLookupTable({
            authority: this.wallet.publicKey,
            payer: this.wallet.publicKey,
            recentSlot,
        });
        const createTx = new web3.Transaction().add(createIx);
        const createSignature = await execute(this.connection, createTx, this.wallet, []);
        await this.connection.confirmTransaction(createSignature, 'confirmed');
        const addresses = accounts.map(acc => acc.pubkey);
        const chunkSize = 20; // Maximum addresses per extend instruction
        
        for (let i = 0; i < addresses.length; i += chunkSize) {
            const chunk = addresses.slice(i, i + chunkSize);
            const extendIx = web3.AddressLookupTableProgram.extendLookupTable({
                payer: this.wallet.publicKey,
                authority: this.wallet.publicKey,
                lookupTable: lookupTableAddress,
                addresses: chunk,
            });
            
            const extendTx = new web3.Transaction().add(extendIx);
            const extendSignature = await execute(this.connection, extendTx, this.wallet, []);
            await this.connection.confirmTransaction(extendSignature, 'confirmed');
        }
        console.log('Created new lookup table:', lookupTableAddress.toBase58());
        this.lookupTables.set(accountsKey, lookupTableAddress);
        this.savePersistentTables();
        
        return lookupTableAddress;
    }

    /**
     * Create a transaction using Address Lookup Table
     * @param {PublicKey} programId - Program ID
     * @param {Array} accounts - Array of account objects
     * @param {Buffer} data - Instruction data
     * @param {PublicKey} lookupTableAddress - Lookup table address
     * @returns {Promise<web3.VersionedTransaction>} - Versioned transaction with lookup table
     */
    async createTransactionWithLookupTable(programId, accounts, data, lookupTableAddress) {
        // Get the lookup table account
        const lookupTableAccount = await this.connection.getAddressLookupTable(lookupTableAddress);
        
        if (!lookupTableAccount.value) {
            throw new Error('Lookup table not found');
        }

        // Get latest blockhash
        const { blockhash } = await this.connection.getLatestBlockhash();
        
        // Create instruction directly
        const ix = new web3.TransactionInstruction({
            keys: accounts,
            programId: programId,
            data: data,
        });

        // Create versioned transaction with lookup table
        const messageV0 = new web3.TransactionMessage({
            payerKey: this.wallet.publicKey,
            recentBlockhash: blockhash,
            instructions: [ix],
        }).compileToV0Message([lookupTableAccount.value]);

        return new web3.VersionedTransaction(messageV0);
    }

    /**
     * Execute a transaction using Address Lookup Table if needed
     * @param {PublicKey} programId - Program ID
     * @param {Array} accounts - Array of account objects
     * @param {Buffer} data - Instruction data
     * @param {number} threshold - Account count threshold for using ALT (default: 20)
     * @returns {Promise<string>} - Transaction signature
     */


    async executeTransactionWithALT(programId, accounts, data, threshold = 20) {
        let tx;
        
        if (accounts.length > threshold) {
            console.log('Using Address Lookup Table for', accounts.length, 'accounts');
            const lookupTableAddress = await this.getOrCreateLookupTable(accounts);
            const versionedTx = await this.createTransactionWithLookupTable(programId, accounts, data, lookupTableAddress);
            
            // Sign the versioned transaction
            const signers = [this.wallet];
            versionedTx.sign(signers);
            
            // Send the transaction
            const serializedTx = versionedTx.serialize();
            tx = await this.connection.sendRawTransaction(serializedTx);
        } else {
            // Use regular transaction for smaller account sets
            const transaction = await createTransaction(programId, accounts, data);
            tx = await execute(this.connection, transaction, this.wallet, []);
        }
        
        // Save persistent tables after successful transaction
        this.savePersistentTables();
        
        return tx;
    }

    /**
     * Clear the lookup table cache
     */
    clearCache() {
        this.lookupTables.clear();
    }

    /**
     * Get the number of cached lookup tables
     * @returns {number} - Number of cached lookup tables
     */
    getCacheSize() {
        return this.lookupTables.size;
    }

    /**
     * Get all cached lookup table addresses
     * @returns {Array<string>} - Array of lookup table addresses
     */
    getCachedTables() {
        return Array.from(this.lookupTables.values()).map(pubkey => pubkey.toBase58());
    }
}

export default LookupTables;