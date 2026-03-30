import bs58 from 'bs58';
import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from '@solana/spl-token';
import MeteoraClient from '../utils/meteora.js';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
const PROTOCOL_PROGRAM_ID = new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
import PDAS from './z__pdas.js';
import DLMMUtils from './dlmm.js';
import * as marketPools from './z__build.pool.config.js';
import ACCOUNTS from '../getters/accounts.js';

/**
 * DLMM Utility functions for perpetual trading operations
 */

class SWAP_ACCOUNTS {
    constructor(connection, wallet) {
        this.connection = connection;
        // this.wallet = wallet;
        // this.walletKeypair = Keypair.fromSecretKey(bs58.decode(wallet.private));
        // this.meteoraSdk = new MeteoraClient(this.connection, this.wallet, {});
        // this.dlmmUtils = new DLMMUtils({
        //     programId: PROTOCOL_PROGRAM_ID,
        //     connection: connection
        // });
        this.pdas = new PDAS(this.connection, this.wallet);
        this.poolBuilder = new marketPools.POOL_BUILDER(this.connection, this.wallet);
        this.pools = this.poolBuilder.loadMarketPoolData();
        this.meteoraClient = new MeteoraClient(this.connection, this.wallet, {});
        this.accounts = new ACCOUNTS(this.connection, this.wallet);
    }

    async getNextOrderId(agentPerpPDA) {
        return await this.accounts.getNextOrderId(agentPerpPDA);
    }

    async _retrieveRaydiumAccounts(agentId, marketId, swapYtoX, positionId = null) {
        //console.log('...', agentId, marketId, swapYtoX, positionId )
        // ==============================
        await this.poolBuilder.init();
        const [agentPDA, agentBump] = this.pdas.findAgentPDA(agentId);
        const [agentPerpPDA, agentPerpBump] = this.pdas.findAgentPerpPDA(agentPDA);
        // ======= get radium pool info
        const pool = await this.poolBuilder.loadRaydiumPoolByMarketId(marketId);
        //console.log('raydium pool: ==>',pool)
        const [eventAuthority] = await this.pdas._findEventAuthority();
        const [agentUsdcAccount, agentUsdcBump] = this.pdas.findAgentAtaPDA(agentPDA);
        const [agentTokenAccount, agentBaseBump] = this.pdas.findAgentBaseTokenPDA(agentPDA, pool.base);
        const agentPerpInfo = await this.accounts.getAgentPerpInfo(agentPDA);
        if (agentPerpInfo.error) {
            throw new Error(`Failed to get agent perp info: ${agentPerpInfo.error}`);
        }
        let [positionPDA, positionBump] = this.pdas.findPositionPDA(agentPDA, agentPerpInfo.nextPositionId);
        //console.log('base: ',pool.base.toBase58(), );
        let inputVault, outputVault, inputVaultMint, outputVaultMint;
        if (swapYtoX) {
            // ===================== buying ( long ) opening position on SOL
            inputVaultMint = pool.quote;
            outputVaultMint = pool.base;
            inputVault = pool.outputVault;
            outputVault = pool.inputVault;
        } else {
            // ===================== selling ( short ) closing position on SOL
            [positionPDA, positionBump] = this.pdas.findPositionPDA(agentPDA, positionId);
            // =====================
            inputVaultMint = pool.base;
            outputVaultMint = pool.quote;
            inputVault = pool.inputVault;
            outputVault = pool.outputVault;
        }
        //console.log( inputVault, outputVault, inputVaultMint, outputVaultMint )
       
        //return
        // Create pending order accounts for SL/TP orders
        const nextOrderId = await this.getNextOrderId(agentPerpPDA);
        const [slOrderPDA, slOrderBump] = this.pdas.findOrderPDA(agentPDA, nextOrderId);
        const [tpOrderPDA, tpOrderBump] = this.pdas.findOrderPDA(agentPDA, nextOrderId + 1);
        const [marketPDA, marketBump] = this.pdas.findMarketPDA(agentPDA, marketId);
        
        // console.log('SL Order Bump:', slOrderBump);
        // console.log('TP Order Bump:', tpOrderBump);
        // console.log('SL Order PDA:', slOrderPDA.toBase58());
        // console.log('TP Order PDA:', tpOrderPDA.toBase58());
        // console.log('next order id: ', nextOrderId)
        
        //return null;
        const accounts = [
            { pubkey: agentPDA, isSigner: false, isWritable: true }, // 0: agent_account
            { pubkey: agentPerpPDA, isSigner: false, isWritable: true }, // 1: agent_perp_account    
            { pubkey: swapYtoX ? agentUsdcAccount : agentTokenAccount, isSigner: false, isWritable: true }, // 2: agent_token_in_account
            { pubkey: swapYtoX ? agentTokenAccount : agentUsdcAccount, isSigner: false, isWritable: true }, // 3: agent_token_out_account       
            // ======================== DLMM pool accounts
            { pubkey: CONSTANTS.CLMM_PROGRAM_ID_PK, isSigner: false, isWritable: true }, // 4: lb_pair_account
            { pubkey: this.walletKeypair.publicKey, isSigner: true, isWritable: true }, // 5: payer_account
            { pubkey: pool.ammConfig, isSigner: false, isWritable: true }, // 6: amm_config
            { pubkey: pool.state, isSigner: false, isWritable: true }, // 7: pool_state
            { pubkey: swapYtoX ? agentUsdcAccount : agentTokenAccount, isSigner: false, isWritable: true }, // 8: input_token_account
            { pubkey: swapYtoX ? agentTokenAccount : agentUsdcAccount, isSigner: false, isWritable: true }, // 9: output_token_account            
            // ======= input vaults from raydium
            { pubkey: inputVault, isSigner: false, isWritable: true }, // 10: input_vault
            { pubkey: outputVault, isSigner: false, isWritable: true }, // 11: output_vault    
            // ======================================
            { pubkey: pool.observationState, isSigner: false, isWritable: true }, // 12: observation_state
            { pubkey: CONSTANTS.TOKEN_PROGRAM_ID_PK, isSigner: false, isWritable: false }, // 13: token_program
            { pubkey: CONSTANTS.TOKEN_PROGRAM_ID_2022_PK, isSigner: false, isWritable: false }, // 14: token_program_2022
            { pubkey: CONSTANTS.MEMO_PROGRAM_ID_PK, isSigner: false, isWritable: false }, // 15: memo_program
            { pubkey: inputVaultMint, isSigner: false, isWritable: false }, // 16: input_vault_mint
            { pubkey: outputVaultMint, isSigner: false, isWritable: false }, // 17: output_vault_mint
            { pubkey: positionPDA, isSigner: false, isWritable: true }, // 18: position_account
            { pubkey: this.walletKeypair.publicKey, isSigner: false, isWritable: true }, // 19: trader_account
            { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // 20: system_program
            // ======= Pending order accounts for SL/TP (added after main accounts)
            { pubkey: slOrderPDA, isSigner: false, isWritable: true }, // 21: sl_pending_order_account
            { pubkey: tpOrderPDA, isSigner: false, isWritable: true }, // 22: tp_pending_order_account
            { pubkey: marketPDA, isSigner: false, isWritable: true }, // 23: market_account
        ];

        // ============ tick array bitmap extension
        const [tickArrayBitmapExtension, bump] = await this.pdas._findTickArrayBitmapExtension(pool.state, pool.base, pool.quote);
        //console.log('\ntick array extension: ==>', tickArrayBitmapExtension, bump );
        accounts.push({ pubkey: tickArrayBitmapExtension, isSigner: false, isWritable: true });
        //console.log('tick arrays ====> \n', pool.tickArrays)
        //console.log('accounts l bef: ==>',accounts.length)
        try {
            // Add all bin arrays to accounts as remaining accounts (after index 18)
            for (const tickArrayPubkey of pool.tickArrays) {
                accounts.push({ pubkey: tickArrayPubkey, isSigner: false, isWritable: true });
            }
        } catch (error) {
            console.log("⚠️  Could not fetch tick arrays:", error.message);
        }
        //console.log('accounts l aft: ==>',accounts.length);

        return {
            accounts: accounts,
            bumps: {
                slOrderBump,
                tpOrderBump,
                agentBaseBump,
                agentBump,
                agentPerpBump,
                agentUsdcBump,
                positionBump,
            }
        }
    }

}

export default SWAP_ACCOUNTS;