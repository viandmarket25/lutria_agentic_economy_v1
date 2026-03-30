import { PublicKey, SystemProgram } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from '@solana/spl-token';

/**
 * DLMM Utility functions for perpetual trading operations
 */
class DLMMUtils {
    constructor(config) {
        this.programId = new PublicKey(config.programId);
        this.connection = config.connection;
        this.wallet = config.wallet || null; // Store wallet for PDA derivation
        this.dlmmProgramId = new PublicKey("LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo");
    }


    // Get bin arrays for a DLMM pool
    async getBinArrays(lbPair) {
        // This should fetch the actual bin arrays from the DLMM pool
        // For now, return an empty array as placeholder
        return [];
    }

    // Calculate price in X64 format from decimal price
    calculatePriceX64(price) {
        // Convert decimal price to X64 format (64.64 fixed point)
        return Math.floor(price * Math.pow(2, 64));
    }

    // Calculate slippage-adjusted min amount out
    calculateMinAmountOut(amountOut, slippageBps) {
        const slippageFactor = (10000 - slippageBps) / 10000;
        return Math.floor(amountOut * slippageFactor);
    }

    // Validate DLMM pool accounts
    validateDLMMAccounts(poolConfig) {
        const requiredAccounts = [
            'lbPair', 'reserveX', 'reserveY', 'tokenXMint', 'tokenYMint',
            'oracle', 'eventAuthority', 'dlmmProgram'
        ];

        for (const account of requiredAccounts) {
            if (!poolConfig[account]) {
                throw new Error(`Missing required DLMM account: ${account}`);
            }
        }

        return true;
    }

    // Get market data from vault
    async getMarket(vaultId, marketId) {
        // Convert market name to numeric ID if needed
        let numericMarketId = marketId;
        if (typeof marketId === 'string') {
            // Map market names to numeric IDs (based on markets.js order)
            const marketMapping = {
                'GGG-dUSDC': 1,
                'SOL-TK1': 2,
                'SOL-TK2': 3,
                'SOL-TK3': 4,
                'SOL-TUSDC': 5
            };
            numericMarketId = marketMapping[marketId];
            if (!numericMarketId) {
                throw new Error(`Unknown market name: ${marketId}`);
            }
        }

        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [marketPDA] = this.findMarketPDA(vaultPDA, numericMarketId);

        try {
            // For native web3.js, we need to fetch account data and parse it manually
            const accountInfo = await this.connection.getAccountInfo(marketPDA);
            if (!accountInfo) {
                throw new Error(`Market account ${marketPDA.toString()} not found`);
            }

            // Placeholder - you'll need to implement proper market data parsing
            // based on your Rust struct layout
            return {
                marketId: marketId,
                baseTokenMint: new PublicKey("11111111111111111111111111111111"), // Placeholder
                quoteTokenMint: new PublicKey("11111111111111111111111111111111"), // Placeholder
                decimals: 6
            };
        } catch (error) {
            throw new Error(`Market ${marketId} not found for vault ${vaultId}: ${error.message}`);
        }
    }





    // Prepare execute long transaction
    async prepareExecuteLong({
        vaultId,
        amountIn,
        minAmountOut,
        entryPriceX64,
        trader,
        market,
        swapYtoX = true,
        poolConfig = null
    }) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultPerpPDA] = this.findVaultPerpPDA(vaultPDA);

        // Get vault perp data to determine next position ID
        // Note: This requires proper vault perp account fetching implementation
        // For now, use a placeholder position ID
        const positionId = 1; // Placeholder - need actual vault perp data fetching
        const [positionPDA] = this.findPositionPDA(vaultPDA, positionId);

        // Resolve market configuration
        let marketConfig;
        if (typeof market === 'string') {
            marketConfig = await this.getMarket(vaultId, market);
        } else {
            marketConfig = market;
        }
        // Use provided pool config or get default
        const finalPoolConfig = poolConfig || await this.getDLMMPoolConfig(marketConfig.marketId);
        // Get vault token accounts
        const [vaultMainUsdcAccount] = this.findVaultUsdcAccountPDA(vaultPDA);
        const [vaultTokenX] = this.findVaultTokenAccountPDA(vaultPDA, finalPoolConfig.tokenXMint);
        let vaultTokenIn, vaultTokenOut;
        if (swapYtoX) {
            vaultTokenIn = vaultMainUsdcAccount;
            vaultTokenOut = vaultTokenX;
        } else {
            vaultTokenIn = vaultTokenX;
            vaultTokenOut = vaultMainUsdcAccount;
        }

        const traderPublicKey = trader.publicKey || (trader.payer ? trader.payer.publicKey : undefined);
        const signers = trader.payer ? [] : [trader];

        // Return transaction instruction data for web3.js
        return {
            instructionData: {
                programId: this.programId,
                keys: [
                    { pubkey: vaultPDA, isWritable: true, isSigner: false },
                    { pubkey: vaultPerpPDA, isWritable: true, isSigner: false },
                    { pubkey: vaultTokenIn, isWritable: true, isSigner: false },
                    { pubkey: vaultTokenOut, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.lbPair, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.reserveX, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.reserveY, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.tokenXMint, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.tokenYMint, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.oracle, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.eventAuthority, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.dlmmProgram, isWritable: false, isSigner: false },
                    { pubkey: positionPDA, isWritable: true, isSigner: false },
                    { pubkey: traderPublicKey, isWritable: false, isSigner: true },
                    { pubkey: SystemProgram.programId, isWritable: false, isSigner: false }
                ],
                data: Buffer.concat([
                    Buffer.from([0]), // Instruction discriminator for executeLong
                    Buffer.from(amountIn.toString().padStart(16, '0'), 'hex'),
                    Buffer.from(minAmountOut.toString().padStart(16, '0'), 'hex'),
                    Buffer.from(entryPriceX64.toString().padStart(16, '0'), 'hex')
                ])
            },
            positionId: positionId,
            positionPDA: positionPDA,
            signers: signers
        };
    }

    // Prepare close position transaction
    async prepareClosePosition({
        vaultId,
        positionId,
        minAmountOut,
        currentPriceX64,
        trader,
        poolConfig
    }) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultPerpPDA] = this.findVaultPerpPDA(vaultPDA);
        const [positionPDA] = this.findPositionPDA(vaultPDA, positionId);

        // Get position data to determine token mints
        // Note: This requires proper position account fetching implementation
        // For now, use a placeholder market ID
        const marketId = "SOL_USDC"; // Placeholder - need actual position data fetching
        // Use provided pool config or get default
        const finalPoolConfig = poolConfig || await this.getDLMMPoolConfig(marketId);
        // Get vault token accounts
        const [vaultTokenIn] = this.findVaultTokenAccountPDA(vaultPDA, finalPoolConfig.tokenXMint);
        const [vaultTokenOut] = this.findVaultTokenAccountPDA(vaultPDA, finalPoolConfig.tokenYMint);
        const traderPublicKey = trader.publicKey || (trader.payer ? trader.payer.publicKey : undefined);
        const signers = trader.payer ? [] : [trader];

        // Return transaction instruction data for web3.js
        return {
            instructionData: {
                programId: this.programId,
                keys: [
                    { pubkey: vaultPDA, isWritable: true, isSigner: false },
                    { pubkey: vaultPerpPDA, isWritable: true, isSigner: false },
                    { pubkey: vaultTokenIn, isWritable: true, isSigner: false },
                    { pubkey: vaultTokenOut, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.lbPair, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.reserveX, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.reserveY, isWritable: true, isSigner: false },
                    { pubkey: finalPoolConfig.tokenXMint, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.tokenYMint, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.oracle, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.eventAuthority, isWritable: false, isSigner: false },
                    { pubkey: finalPoolConfig.dlmmProgram, isWritable: false, isSigner: false },
                    { pubkey: positionPDA, isWritable: true, isSigner: false },
                    { pubkey: traderPublicKey, isWritable: false, isSigner: true }
                ],
                data: Buffer.concat([
                    Buffer.from([1]), // Instruction discriminator for closePosition
                    Buffer.from(positionId.toString().padStart(16, '0'), 'hex'),
                    Buffer.from(minAmountOut.toString().padStart(16, '0'), 'hex'),
                    Buffer.from(currentPriceX64.toString().padStart(16, '0'), 'hex')
                ])
            },
            signers: signers
        };
    }
}

export default DLMMUtils;