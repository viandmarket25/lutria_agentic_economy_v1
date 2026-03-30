import bs58 from 'bs58';
import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import MeteoraClient from '../utils/meteora.js';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
const PROTOCOL_PROGRAM_ID = new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);

/**
 * DLMM Utility functions for perpetual trading operations
 */
class PDAS {
    constructor(connection, wallet) {
        this.connection = connection;
        this.meteoraSdk = new MeteoraClient(this.connection, {}, {});
    }

    findProtocolPDA(protocolVersion) {
        const protocolVersionBuffer = Buffer.alloc(2);
        protocolVersionBuffer.writeUInt16LE(protocolVersion);
        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("protocol"),
                protocolVersionBuffer,
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    // ============ Raydium
    async _findTickArrayBitmapExtension(poolAddress, ma, mb) {
        return PublicKey.findProgramAddressSync(
            [Buffer.from("pool_tick_array_bitmap_extension"), poolAddress.toBuffer()],
            CONSTANTS.CLMM_PROGRAM_ID_PK,
        );
    }

    // ============ bin array accounts
    async _findBinArraysForMarket(state, swapYtoX = false) {
        try {
            try {
                // const DLMMModule = await import('@meteora-ag/dlmm');
                // const DLMM = DLMMModule.default ?? DLMMModule;
                // const dlmmPool = await DLMM.create(this.connection, state);
                // const binArrays = await dlmmPool.getBinArrayForSwap(swapYtoX);
                return [] // binArrays.map(ba => ba.publicKey);
            } catch (error) {
                return [];
            }
        } catch (error) {
            console.warn('Failed to get bin arrays for market:', error.message);
            return [];
        }
    }

    // ================== dlmm
    _findBinArrayBitmapExtension(poolAddress) {
        return PublicKey.findProgramAddressSync(
            [Buffer.from("bin_array_bitmap_extension"), poolAddress.toBuffer()],
            CONSTANTS.DLMM_PROGRAM_ID_PK,
        );
    }

    _findEventAuthority() {
        //const [eventAuthority] = 
        return PublicKey.findProgramAddressSync(
            [Buffer.from("__event_authority")],
            CONSTANTS.DLMM_PROGRAM_ID_PK,
        );
    }

    /**
     * Derive bin array PDA
     */
    _findBinArray(lbPair, index) {
        const indexBuffer = Buffer.alloc(8);
        indexBuffer.writeBigInt64LE(BigInt(index));
        return PublicKey.findProgramAddressSync(
            [Buffer.from("bin_array"), lbPair.toBuffer(), indexBuffer],
            CONSTANTS.DLMM_PROGRAM_ID_PK,
        );
    }

    /**
     * Derive the user account PDA
     * @param {PublicKey|string} vaultPda - The vault PDA
     * @param {PublicKey|string} userWallet - The user's public key
     * @returns {[PublicKey, number]} - The user account PDA and bump seed
     */
    findUserAccountPDA(vaultPda, userWallet) {
        // Convert strings to PublicKey if needed
        const vaultPublicKey = typeof vaultPda === 'string' ? new PublicKey(vaultPda) : vaultPda;
        const userPublicKey = typeof userWallet === 'string' ? new PublicKey(userWallet) : userWallet;

        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("user"),
                vaultPublicKey.toBuffer(),
                userPublicKey.toBuffer()
            ],
            PROTOCOL_PROGRAM_ID
        );
    }


    /**
     * Derive the vault PDA
     * @param {number} vaultId - The vault ID
     * @returns {[PublicKey, number]} - The vault PDA and bump seed
     */
    findVaultPDA(vaultId) {
        const vaultIdBuffer = Buffer.alloc(8);
        vaultIdBuffer.writeBigUInt64LE(BigInt(vaultId));
        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("vault"),
                vaultIdBuffer,
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    /**
     * Derive the vault ATA PDA using "vault_usdc" seeds
     * @param {PublicKey|string} vaultPubkey - The vault public key
     * @returns {[PublicKey, number]} - The vault ATA PDA and bump seed
     */
    findVaultAtaPDA(vaultPubkey) {
        // Convert string to PublicKey if needed
        const publicKey = typeof vaultPubkey === 'string' ? new PublicKey(vaultPubkey) : vaultPubkey;

        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("vault_usdc"),
                publicKey.toBuffer()
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    findVaultBaseTokenPDA(vaultPubkey, baseTokenMint) {
        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("vault_token"),
                vaultPubkey.toBuffer(),
                baseTokenMint.toBuffer(),
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    findAgentBaseTokenPDA(vaultPubkey, baseTokenMint) {
        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("agent_token"),
                vaultPubkey.toBuffer(),
                baseTokenMint.toBuffer(),
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    /**
     * Derive the VaultPerp PDA
     * @param {PublicKey|string} vaultPubkey - The vault public key
     * @returns {[PublicKey, number]} - The VaultPerp PDA and bump seed
     */
    findVaultPerpPDA(vaultPubkey) {
        // Convert string to PublicKey if needed
        const publicKey = typeof vaultPubkey === 'string' ? new PublicKey(vaultPubkey) : vaultPubkey;

        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("vault_perp"),
                publicKey.toBuffer()
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    // Find PDA for vault token account for a specific mint
    findVaultTokenAccountPDA(vaultKey, mintAddress) {
        // Convert strings to PublicKey if needed
        const vaultPublicKey = typeof vaultKey === 'string' ? new PublicKey(vaultKey) : vaultKey;
        const mintPublicKey = typeof mintAddress === 'string' ? new PublicKey(mintAddress) : mintAddress;

        return PublicKey.findProgramAddressSync(
            [Buffer.from('vault_token'), vaultPublicKey.toBuffer(), mintPublicKey.toBuffer()],
            PROTOCOL_PROGRAM_ID
        );
    }

    findDepositorUsdcAccountPDA(mint, userWallet) {
        return getAssociatedTokenAddress(
            mint,
            userWallet
        );
    }

    // Find PDA for vault's main USDC account (where deposits go)
    findVaultUsdcAccountPDA(vaultKey) {
        // Convert string to PublicKey if needed
        const publicKey = typeof vaultKey === 'string' ? new PublicKey(vaultKey) : vaultKey;

        return PublicKey.findProgramAddressSync(
            [Buffer.from('vault_usdc'), publicKey.toBuffer()],
            PROTOCOL_PROGRAM_ID
        );
    }

    // Find PDA for position account
    findPositionPDA(vaultKey, positionId) {
        // Convert string to PublicKey if needed
        const publicKey = typeof vaultKey === 'string' ? new PublicKey(vaultKey) : vaultKey;

        const positionIdBuffer = Buffer.allocUnsafe(8);
        positionIdBuffer.writeBigUInt64LE(BigInt(positionId), 0);
        return PublicKey.findProgramAddressSync(
            [Buffer.from('position'), publicKey.toBuffer(), positionIdBuffer],
            PROTOCOL_PROGRAM_ID
        );
    }

    // Find PDA for market account
    findMarketPDA(vaultKey, marketId) {
        // Convert string to PublicKey if needed
        const publicKey = typeof vaultKey === 'string' ? new PublicKey(vaultKey) : vaultKey;

        const marketIdBuffer = Buffer.alloc(8);
        marketIdBuffer.writeBigUInt64LE(BigInt(marketId));
        return PublicKey.findProgramAddressSync(
            [Buffer.from('market'), publicKey.toBuffer(), marketIdBuffer],
            PROTOCOL_PROGRAM_ID
        );
    }

    findOrderPDA(vaultPubkey, orderId) {
        // Convert string to PublicKey if needed
        const publicKey = typeof vaultPubkey === 'string' ? new PublicKey(vaultPubkey) : vaultPubkey;

        const orderIdBuffer = Buffer.alloc(8);
        orderIdBuffer.writeBigUInt64LE(BigInt(orderId));
        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("pending_order"),
                orderIdBuffer,
                publicKey.toBuffer(),
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    /**
     * Derive the referrer account PDA
     * @param {PublicKey|string} userAccount - The user account public key
     * @returns {[PublicKey, number]} - The referrer account PDA and bump seed
     */
    findReferrerAccountPDA(userAccount) {
        // Convert string to PublicKey if needed
        const publicKey = typeof userAccount === 'string' ? new PublicKey(userAccount) : userAccount;

        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("referrer"),
                publicKey.toBuffer()
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    // ============ AGENT PDA FUNCTIONS ============

    /**
     * Derive the agent PDA
     * @param {number} agentId - The agent ID
     * @returns {[PublicKey, number]} - The agent PDA and bump seed
     */
    findAgentPDA(agentId) {
        const agentIdBuffer = Buffer.alloc(8);
        agentIdBuffer.writeBigUInt64LE(BigInt(agentId));
        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("agent"),
                agentIdBuffer
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    /**
     * Derive the agent ATA PDA using "agent_usdc" seeds
     * @param {PublicKey|string} agentPubkey - The agent public key
     * @returns {[PublicKey, number]} - The agent ATA PDA and bump seed
     */
    findAgentAtaPDA(agentPubkey) {
        // Convert string to PublicKey if needed
        const publicKey = typeof agentPubkey === 'string' ? new PublicKey(agentPubkey) : agentPubkey;

        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("agent_usdc"),
                publicKey.toBuffer()
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    /**
     * Derive the AgentPerp PDA
     * @param {PublicKey|string} agentPubkey - The agent public key
     * @returns {[PublicKey, number]} - The AgentPerp PDA and bump seed
     */
    findAgentPerpPDA(agentPubkey) {
        // Convert string to PublicKey if needed
        const publicKey = typeof agentPubkey === 'string' ? new PublicKey(agentPubkey) : agentPubkey;

        return PublicKey.findProgramAddressSync(
            [
                Buffer.from("agent_perp"),
                publicKey.toBuffer()
            ],
            PROTOCOL_PROGRAM_ID
        );
    }

    // Find PDA for agent's main USDC account (where deposits go)
    findAgentUsdcAccountPDA(agentKey) {
        // Convert string to PublicKey if needed
        const publicKey = typeof agentKey === 'string' ? new PublicKey(agentKey) : agentKey;

        return PublicKey.findProgramAddressSync(
            [Buffer.from('agent_usdc'), publicKey.toBuffer()],
            PROTOCOL_PROGRAM_ID
        );
    }

}

export default PDAS;
