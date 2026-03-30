// Updated to use ES6 import syntax
import * as anchor from "@coral-xyz/anchor";
import { PublicKey, Transaction } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID, getAssociatedTokenAddressSync } from '@solana/spl-token';
// import DLMM from '@meteora-ag/dlmm'
// console.log(DLMM)
let DLMM
// Try to import Meteora SDK, fallback if not available
// let DLMM;
// try {
//     DLMM = (await import('@meteora-ag/dlmm'))
// } catch (error) {
//     console.warn('Meteora DLMM SDK not found. Some features may be limited.');
//     DLMM = null;
// }

// Meteora DLMM Program ID
const DLMM_PROGRAM_ID = new PublicKey("LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo");

// Default slippage in basis points (0.5%)
const DEFAULT_SLIPPAGE_BPS = 50;

/**
 * Meteora DLMM client for swap operations
 */
class MeteoraClient {
    constructor(connection, wallet, options = {}) {
        this.connection = connection;
        this.wallet = wallet;
        this.defaultSlippage = options.defaultSlippage || DEFAULT_SLIPPAGE_BPS;
        this.program = options.program; // CLMM Perp Vault program for dlmm_swap calls
        this.DLMM = DLMM;
    }

    /**
     * Derive event authority PDA
     */
    deriveEventAuthority() {
        return PublicKey.findProgramAddressSync(
            [Buffer.from("__event_authority")],
            DLMM_PROGRAM_ID
        );
    }

    /**
     * Derive bin array PDA
     */
    deriveBinArray(lbPair, index) {
        const indexBuffer = Buffer.alloc(8);
        indexBuffer.writeBigInt64LE(BigInt(index));

        return PublicKey.findProgramAddressSync(
            [Buffer.from("bin_array"), lbPair.toBuffer(), indexBuffer],
            DLMM_PROGRAM_ID
        );
    }

    /**
     * Get user's associated token accounts
     */
    getUserTokenAccounts(tokenXMint, tokenYMint) {
        const userPublicKey = this.wallet.publicKey || this.wallet.payer?.publicKey;

        return {
            userTokenX: getAssociatedTokenAddressSync(tokenXMint, userPublicKey),
            userTokenY: getAssociatedTokenAddressSync(tokenYMint, userPublicKey)
        };
    }

    /**
     * Derive common addresses for a pool (following essential-swap.js pattern)
     */
    derivePoolAddresses(lbPair, tokenXMint, tokenYMint) {
        const [eventAuthority] = this.deriveEventAuthority();

        // Reserve addresses are derived from the lb_pair and token mints (correct pattern from essential-swap.js)
        const [reserveX] = PublicKey.findProgramAddressSync(
            [lbPair.toBuffer(), tokenXMint.toBuffer()],
            DLMM_PROGRAM_ID
        );

        const [reserveY] = PublicKey.findProgramAddressSync(
            [lbPair.toBuffer(), tokenYMint.toBuffer()],
            DLMM_PROGRAM_ID
        );

        // Oracle is derived from lb_pair
        const [oracle] = PublicKey.findProgramAddressSync(
            [Buffer.from("oracle"), lbPair.toBuffer()],
            DLMM_PROGRAM_ID
        );

        return {
            eventAuthority,
            reserveX,
            reserveY,
            oracle
        };
    }

    /**
     * Get bin arrays for swap using Meteora SDK
     */
    async getBinArraysForSwap(poolAddress, swapYtoX = false) {
        if (!DLMM) {
            console.warn('Meteora DLMM SDK not available, returning empty bin arrays');
            return [];
        }

        try {
            const dlmmPool = await DLMM.create(this.connection, poolAddress);

            const binArrays = await dlmmPool.getBinArrayForSwap(swapYtoX);
            return binArrays.map(ba => ba.publicKey);
        } catch (error) {
            console.warn('Failed to get bin arrays:', error.message);
            return [];
        }
    }


    /**
     * Get pool information (placeholder)
     */
    async getPoolInfo(poolAddress) {

        if (!DLMM) {
            console.warn('Meteora DLMM SDK not available, returning empty bin arrays');
            return [];
        }

        try {
            const dlmmPool = await DLMM.create(this.connection, poolAddress);

           // const pool = await  dlmmPool.getTokensMintFromPoolAddress(poolAddress);


            return pool;
        } catch (error) {
            console.warn('Failed to get bin arrays:', error, error.message);
            return [];
        }

       
    }




    /**
     * Calculate minimum amount out with slippage
     */
    calculateMinAmountOut(amountOut, slippageBps = DEFAULT_SLIPPAGE_BPS) {
        const slippageMultiplier = (10000 - slippageBps) / 10000;
        return Math.floor(amountOut * slippageMultiplier);
    }




    /**
     * Get all pools (placeholder)
     */
    async getAllPools() {
        // This would fetch from Meteora's API or on-chain data
        return [];
    }

    /**
     * Get token balance
     */
    async getTokenBalance(mint) {
        const userPublicKey = this.wallet.publicKey || this.wallet.payer?.publicKey;
        const tokenAccount = getAssociatedTokenAddressSync(mint, userPublicKey);

        try {
            const balance = await this.connection.getTokenAccountBalance(tokenAccount);
            return balance.value.uiAmount || 0;
        } catch (error) {
            return 0;
        }
    }



}

export default MeteoraClient;