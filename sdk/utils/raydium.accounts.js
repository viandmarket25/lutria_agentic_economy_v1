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

const getNextOrderId=async(_context, agentPerpPDA)=> {
    return await _context._accounts.getNextOrderId(agentPerpPDA);
}

export const _retrieveRaydiumAccounts = async (_context, agentId, marketId, swapYtoX, positionId = null) => {
    const poolBuilder = new marketPools.POOL_BUILDER(_context.connection, _context.wallet);
    const pools = poolBuilder.loadMarketPoolData();
    await poolBuilder.init();
    const [agentPDA, agentBump] = _context.pdas.findAgentPDA(agentId);
    const [agentPerpPDA, agentPerpBump] = _context.pdas.findAgentPerpPDA(agentPDA);
    const pool = await poolBuilder.loadRaydiumPoolByMarketId(marketId);
    const [eventAuthority] = await _context.pdas._findEventAuthority();
    const [agentUsdcAccount, agentUsdcBump] = _context.pdas.findAgentAtaPDA(agentPDA);
    const [agentTokenAccount, agentBaseBump] = _context.pdas.findAgentBaseTokenPDA(agentPDA, pool.base);
    const agentPerpInfo = await _context._accounts.getAgentPerpInfo(agentPDA);
    if (agentPerpInfo.error) {
        throw new Error(`Failed to get agent perp info: ${agentPerpInfo.error}`);
    }
    let [positionPDA, positionBump] = _context.pdas.findPositionPDA(agentPDA, agentPerpInfo.nextPositionId);
    let inputVault, outputVault, inputVaultMint, outputVaultMint;
    if (swapYtoX) {
        // ===================== buying ( long ) opening position on SOL
        inputVaultMint = pool.quote;
        outputVaultMint = pool.base;
        inputVault = pool.outputVault;
        outputVault = pool.inputVault;
    } else {
        // ===================== selling ( short ) closing position on SOL
        [positionPDA, positionBump] = _context.pdas.findPositionPDA(agentPDA, positionId);
        // =====================
        inputVaultMint = pool.base;
        outputVaultMint = pool.quote;
        inputVault = pool.inputVault;
        outputVault = pool.outputVault;
    }
    const nextOrderId = await getNextOrderId(_context, agentPerpPDA);
    const [slOrderPDA, slOrderBump] = _context.pdas.findOrderPDA(agentPDA, nextOrderId);
    const [tpOrderPDA, tpOrderBump] = _context.pdas.findOrderPDA(agentPDA, nextOrderId + 1);
    const [marketPDA, marketBump] = _context.pdas.findMarketPDA(agentPDA, marketId);
    const accounts = [
        { pubkey: agentPDA, isSigner: false, isWritable: true }, // 0: agent_account
        { pubkey: agentPerpPDA, isSigner: false, isWritable: true }, // 1: agent_perp_account    
        { pubkey: swapYtoX ? agentUsdcAccount : agentTokenAccount, isSigner: false, isWritable: true }, // 2: agent_token_in_account
        { pubkey: swapYtoX ? agentTokenAccount : agentUsdcAccount, isSigner: false, isWritable: true }, // 3: agent_token_out_account       
        // ======================== DLMM pool accounts
        { pubkey: CONSTANTS.CLMM_PROGRAM_ID_PK, isSigner: false, isWritable: true }, // 4: lb_pair_account
        { pubkey: _context.wallet.publicKey, isSigner: true, isWritable: true }, // 5: payer_account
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
        { pubkey: _context.wallet.publicKey, isSigner: false, isWritable: true }, // 19: trader_account
        { pubkey: SYSTEM_PUBKEY, isSigner: false, isWritable: false }, // 20: system_program
        // ======= Pending order accounts for SL/TP (added after main accounts)
        { pubkey: slOrderPDA, isSigner: false, isWritable: true }, // 21: sl_pending_order_account
        { pubkey: tpOrderPDA, isSigner: false, isWritable: true }, // 22: tp_pending_order_account
        { pubkey: marketPDA, isSigner: false, isWritable: true }, // 23: market_account
    ];
    // ============ tick array bitmap extension
    const [tickArrayBitmapExtension, bump] = await _context.pdas._findTickArrayBitmapExtension(pool.state, pool.base, pool.quote);
    accounts.push({ pubkey: tickArrayBitmapExtension, isSigner: false, isWritable: true });
    try {
        // Add all bin arrays to accounts as remaining accounts (after index 18)
        for (const tickArrayPubkey of pool.tickArrays) {
            accounts.push({ pubkey: tickArrayPubkey, isSigner: false, isWritable: true });
        }
    } catch (error) {
        console.log("⚠️  Could not fetch tick arrays:", error.message);
    }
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

