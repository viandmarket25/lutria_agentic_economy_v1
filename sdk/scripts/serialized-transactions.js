import { PublicKey, Transaction } from '@solana/web3.js'
import { buildExternTransactions, serializeExternTransaction } from '../utils/execute.transaction.js'
import { initializeAgent } from '../instructions/initialize.agent.js'
import { initializeMarket } from '../instructions/initialize.market.js'
import { deposit } from '../instructions/deposit.js'
import { withdraw } from '../instructions/withdraw.js'
import { agentMarketConfig } from '../scripts/market.configs.js'
import * as UTILS from '../utils/utils.js'
import CONSTANTS from '../constants.js'
import PDAS from '../utils/z__pdas.js'
import ACCOUNTS from '../getters/accounts.js'
import RECORDS from '../getters/records.js'

/**
 * Transaction Factory for creating serialized transactions for external signing
 * This module creates properly structured transactions that can be signed by external wallets
 */

class SerializedTransactionFactory {
  constructor(connection) {
    this.connection = connection
    
    // Create placeholder wallet for context
    const placeholderWallet = { 
      publicKey: new PublicKey('2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM') 
    }
    
    this.pdas = new PDAS(connection, placeholderWallet)
    this.accounts = new ACCOUNTS(connection, placeholderWallet)
    this.records = new RECORDS(connection, placeholderWallet)
    
    // Protocol constants
    this.PROTOCOL_PROGRAM_ID = new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID)
    this.TOKEN_PROGRAM_ID = new PublicKey(CONSTANTS.TOKEN_PROGRAM_ID)
    this.SYSTEM_PROGRAM_ID = new PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID)
    this.USDC_MINT = new PublicKey(CONSTANTS.USDC_MINT)
  }

  /**
   * Create a transaction for creating a new agent
   * @param {Object} params
   * @param {number} params.agentId - The agent ID
   * @param {string} params.ownerPubkey - The owner's public key (placeholder)
   * @param {string} params.delegatePubkey - The delegate's public key (placeholder)
   * @returns {Promise<{transaction: Transaction, serializedTransaction: string}>}
   */
  async createAgentTransaction({ agentId, ownerPubkey = '2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM', delegatePubkey = '11111111111111111111111111111111' }) {
    try {
      // Create context for instruction execution
      const ctx = {
        connection: this.connection,
        wallet: { publicKey: new PublicKey(ownerPubkey) }, // Placeholder wallet
        _accounts: this.accounts,
        pdas: this.pdas,
        _records: this.records
      }
      
      // Create agent initialization instruction using the proper instruction function
      const agent = await initializeAgent(
        ctx,
        agentId,
        `Agent ${agentId}`,
        new PublicKey(ownerPubkey)
      )
      
      // Create market configuration and initialization
      const mcfg = await agentMarketConfig(ctx, 1, agentId)
      const market = await initializeMarket(ctx, agentId, 1, mcfg.marketConfig)
      
      // Build transaction with both instructions using buildExternTransactions
      const ixs = [agent.ix, market.ix]
      const tx = await buildExternTransactions(ixs)
      
      // Serialize for external signing using serializeExternTransaction
      const serializedTransaction = await serializeExternTransaction(
        this.connection, 
        tx, 
        { publicKey: new PublicKey(ownerPubkey) }
      )
      
      return {
        transaction: tx,
        serializedTransaction,
        agentPda: agent.agentPda?.toString() || ''
      }
    } catch (error) {
      console.error('Error creating agent transaction:', error)
      throw error
    }
  }

  /**
   * Create a deposit transaction
   * @param {Object} params
   * @param {number} params.agentId - The agent ID
   * @param {number} params.amount - The amount to deposit
   * @param {string} params.userPubkey - The user's public key (placeholder)
   * @returns {Promise<{transaction: Transaction, serializedTransaction: string}>}
   */
  async createDepositTransaction({ agentId, amount, userPubkey = '11111111111111111111111111111111' }) {
    try {
      // Create context for instruction execution
      const ctx = {
        connection: this.connection,
        wallet: { publicKey: new PublicKey(userPubkey) }, // Placeholder wallet
        _accounts: this.accounts,
        pdas: this.pdas,
        _records: this.records
      }
      
      // Create deposit instruction using the proper instruction function
      const depositFund = await deposit(ctx, agentId, amount)
      
      // Build transaction using buildExternTransactions
      const ixs = [depositFund.ix]
      const tx = await buildExternTransactions(ixs)
      
      // Serialize for external signing using serializeExternTransaction
      const serializedTransaction = await serializeExternTransaction(
        this.connection, 
        tx, 
        { publicKey: new PublicKey(userPubkey) }
      )
      
      return {
        transaction: tx,
        serializedTransaction,
        agentPda: depositFund.agentPda?.toString() || '',
        agentAtaPda: depositFund.agentAtaPda?.toString() || ''
      }
    } catch (error) {
      console.error('Error creating deposit transaction:', error)
      throw error
    }
  }

  /**
   * Create a withdrawal transaction
   * @param {Object} params
   * @param {number} params.agentId - The agent ID
   * @param {number} params.amount - The amount to withdraw
   * @param {string} params.userPubkey - The user's public key (placeholder)
   * @returns {Promise<{transaction: Transaction, serializedTransaction: string}>}
   */
  async createWithdrawTransaction({ agentId, amount, userPubkey = '11111111111111111111111111111111' }) {
    try {
      // Create context for instruction execution
      const ctx = {
        connection: this.connection,
        wallet: { publicKey: new PublicKey(userPubkey) }, // Placeholder wallet
        _accounts: this.accounts,
        pdas: this.pdas,
        _records: this.records
      }
      
      // Create withdraw instruction using the proper instruction function
      const withdrawFund = await withdraw(ctx, agentId, amount)
      
      // Build transaction using buildExternTransactions
      const ixs = [withdrawFund.ix]
      const tx = await buildExternTransactions(ixs)
      
      // Serialize for external signing using serializeExternTransaction
      const serializedTransaction = await serializeExternTransaction(
        this.connection, 
        tx, 
        { publicKey: new PublicKey(userPubkey) }
      )
      
      return {
        transaction: tx,
        serializedTransaction,
        agentPda: withdrawFund.agentPda?.toString() || '',
        agentAtaPda: withdrawFund.agentAtaPda?.toString() || ''
      }
    } catch (error) {
      console.error('Error creating withdraw transaction:', error)
      throw error
    }
  }

  /**
   * Get transaction data for external display
   * @param {Transaction} transaction - The transaction object
   * @returns {Object} Transaction details for UI display
   */
  getTransactionData(transaction) {
    return {
      recentBlockhash: transaction.recentBlockhash,
      feePayer: transaction.feePayer?.toString() || '11111111111111111111111111111111',
      instructions: transaction.instructions.map(ix => ({
        programId: ix.programId.toString(),
        keys: ix.keys.map(key => ({
          pubkey: key.pubkey.toString(),
          isSigner: key.isSigner,
          isWritable: key.isWritable
        })),
        data: ix.data.toString('base64')
      }))
    }
  }
}

export default SerializedTransactionFactory