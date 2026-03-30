import web3 from '@solana/web3.js';
import { SYSVAR_RENT_PUBKEY } from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';

class DriftInitializer {
    constructor(connection, wallet, programId) {
        this.connection = connection;
        this.wallet = wallet;
        this.programId = programId;
    }

    async driftInitialize(vaultId, subAccountId) {
        try {
            // Derive the vault PDA
            const [vaultPDA, vaultBump] = await this.findVaultPDA(vaultId);
            const [vaultAtaPda, vaultAtaBump] = await this.findVaultAtaPDA(vaultPDA);
            const depositorAta = await this.findDepositorUsdcAccountPDA(this.wallet.publicKey);
            const [userAccountPda, userAccountBump] = await this.findUserAccountPDA(vaultPDA, this.wallet.publicKey);
            const [vaultPerpPDA, vaultPerpBump] = await this.findVaultPerpPDA(vaultPDA);
            
            // Drift PDAs
            const [userPDA] = await this.findDriftUserPDA(vaultPDA, subAccountId);
            const [userStatsPDA] = await this.findDriftUserStatsPDA(vaultPDA);
            const [statePDA] = await this.findDriftStatePDA();
            
            console.log('User PDA:', userPDA.toBase58());
            console.log('User Stats PDA:', userStatsPDA.toBase58());

            // Prepare instruction data
            const data = this.buildInitializeData(subAccountId);
            
            // Prepare accounts
            const accounts = [
                { pubkey: vaultPDA, isSigner: false, isWritable: true },
                { pubkey: vaultPerpPDA, isSigner: false, isWritable: true },
                { pubkey: userPDA, isSigner: false, isWritable: true },
                { pubkey: userStatsPDA, isSigner: false, isWritable: true },
                { pubkey: statePDA, isSigner: false, isWritable: true },
                { pubkey: vaultPDA, isSigner: false, isWritable: true },
                { pubkey: this.wallet.publicKey, isSigner: true, isWritable: true },
                { pubkey: SYSVAR_RENT_PUBKEY, isSigner: false, isWritable: true },
                { pubkey: web3.SystemProgram.programId, isSigner: false, isWritable: false },
                { pubkey: new web3.PublicKey('DRIFT_DEVNET_PROGRAM_ID'), isSigner: false, isWritable: false },
            ];

            // Create transaction
            const transaction = new web3.Transaction().add(
                new web3.TransactionInstruction({
                    keys: accounts,
                    programId: this.programId,
                    data: Buffer.from(data),
                })
            );

            // Send transaction
            const signature = await web3.sendAndConfirmTransaction(
                this.connection,
                transaction,
                [this.wallet],
                { commitment: 'confirmed' }
            );

            console.log('Drift initialization successful:', signature);
            return signature;

        } catch (error) {
            console.error('Drift initialization failed:', error);
            throw error;
        }
    }

    buildInitializeData(subAccountId) {
        const buffer = Buffer.alloc(35);
        buffer.writeUInt8(21, 0); // action - initialize
        buffer.writeUInt16LE(subAccountId, 1); // sub account id
        buffer.write('matt' + subAccountId, 3, 32, 'utf8'); // username
        return buffer;
    }

    // PDA derivation methods (placeholder implementations)
    async findVaultPDA(vaultId) {
        const seeds = [Buffer.from('vault'), Buffer.from(vaultId)];
        return await web3.PublicKey.findProgramAddress(seeds, this.programId);
    }

    async findVaultAtaPDA(vaultPDA) {
        const seeds = [Buffer.from('vault_ata'), vaultPDA.toBuffer()];
        return await web3.PublicKey.findProgramAddress(seeds, this.programId);
    }

    async findDepositorUsdcAccountPDA(walletPubkey) {
        return await getAssociatedTokenAddress(
            new web3.PublicKey('USDC_MINT'),
            walletPubkey
        );
    }

    async findUserAccountPDA(vaultPDA, walletPubkey) {
        const seeds = [Buffer.from('user_account'), vaultPDA.toBuffer(), walletPubkey.toBuffer()];
        return await web3.PublicKey.findProgramAddress(seeds, this.programId);
    }

    async findVaultPerpPDA(vaultPDA) {
        const seeds = [Buffer.from('vault_perp'), vaultPDA.toBuffer()];
        return await web3.PublicKey.findProgramAddress(seeds, this.programId);
    }

    async findDriftUserPDA(vaultPDA, subAccountId) {
        const seeds = [Buffer.from('user'), vaultPDA.toBuffer(), Buffer.from([subAccountId & 0xff, (subAccountId >> 8) & 0xff])];
        return await web3.PublicKey.findProgramAddress(seeds, new web3.PublicKey('DRIFT_DEVNET_PROGRAM_ID'));
    }

    async findDriftUserStatsPDA(vaultPDA) {
        const seeds = [Buffer.from('user_stats'), vaultPDA.toBuffer()];
        return await web3.PublicKey.findProgramAddress(seeds, new web3.PublicKey('DRIFT_DEVNET_PROGRAM_ID'));
    }

    async findDriftStatePDA() {
        const seeds = [Buffer.from('state')];
        return await web3.PublicKey.findProgramAddress(seeds, new web3.PublicKey('DRIFT_DEVNET_PROGRAM_ID'));
    }
}

export default DriftInitializer;