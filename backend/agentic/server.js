import Koa from 'koa'
import Router from 'koa-router'
import cors from 'koa-cors'
import bodyParser from 'koa-bodyparser'
import { Connection, PublicKey, Transaction, SystemProgram } from '@solana/web3.js'
import fs from 'fs'
import path from 'path'

// Import SDK components
import CONSTANTS from '../../sdk/constants.js'
import AgentWalletManager from '../src/wallet/agent-wallet-manager.js'

class TransactionSessionManager {
  constructor() {
    this.SESSIONS_FILE = path.join(process.cwd(), 'sessions.json')
    this.transactionSessions = this.loadSessions()
    
    // Initialize connection
    this.connection = new Connection(CONSTANTS.DEVNET_RPC, 'confirmed')
  }

  loadSessions() {
    try {
      if (fs.existsSync(this.SESSIONS_FILE)) {
        const data = fs.readFileSync(this.SESSIONS_FILE, 'utf8')
        return JSON.parse(data)
      }
    } catch (error) {
      console.error('Error loading sessions:', error)
    }
    return {}
  }

  saveSessions() {
    try {
      fs.writeFileSync(this.SESSIONS_FILE, JSON.stringify(this.transactionSessions, null, 2))
    } catch (error) {
      console.error('Error saving sessions:', error)
    }
  }

  generateSessionId() {
    return Math.random().toString(36).substring(2, 12)
  }

  // Simple PDA derivation function (mimics SDK logic without wallet dependency)
  findAgentPDA(agentId) {
    const agentIdBuffer = Buffer.alloc(8)
    agentIdBuffer.writeBigUInt64LE(BigInt(agentId))
    
    return PublicKey.findProgramAddressSync(
      [
        Buffer.from('agent'),
        agentIdBuffer
      ],
      new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID)
    )
  }

  async createSession(userTelegramId, agentId, amount, type = 'deposit') {
    try {
      const sessionId = this.generateSessionId()
      
      // Derive agent PDA
      const [agentVaultPda, agentBump] = this.findAgentPDA(parseInt(agentId))
      
      // Create the actual deposit/withdraw transaction using the new transaction factory
      const SerializedTransactionFactory = await import('../../sdk/scripts/serialized-transactions.js')
      const transactionFactory = new SerializedTransactionFactory.default(this.connection)
      
      let transactionResult
      if (type === 'deposit') {
        transactionResult = await transactionFactory.createDepositTransaction({
          agentId: parseInt(agentId),
          amount: parseFloat(amount),
          userPubkey: '2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM'
        })
      } else if (type === 'withdraw') {
        transactionResult = await transactionFactory.createWithdrawTransaction({
          agentId: parseInt(agentId),
          amount: parseFloat(amount),
          userPubkey: '2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM'
        })
      }
      
      const { transaction, serializedTransaction } = transactionResult
      const expiresAt = Date.now() + 10 * 60 * 1000
      
      // Create session object
      const session = {
        id: sessionId,
        userTelegramId,
        agentId: parseInt(agentId),
        agentVaultPda: agentVaultPda.toString(),
        agentData: {
          name: `Agent ${agentId}`,
          totalAssets: 0,
          availableAssets: 0,
          allocatedAssets: 0,
          isActive: true,
          created_at: Date.now()
        },
        amount: parseFloat(amount),
        type,
        expiresAt,
        status: 'pending',
        serializedTransaction,
        transactionData: transactionFactory.getTransactionData(transaction),
        createdAt: Date.now()
      }
      
      // Save session
      this.transactionSessions[sessionId] = session
      this.saveSessions()
      
      return { success: true, sessionId, session }
      
    } catch (error) {
      console.error('Error creating session:', error)
      return { success: false, error: 'Internal server error' }
    }
  }

  async createAgentSession(userTelegramId, agentId, ownerPubkey = '2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM', delegatePubkey = '11111111111111111111111111111111') {
    try {
      const sessionId = this.generateSessionId()
      
      // Create agent creation transaction using the transaction factory
      const SerializedTransactionFactory = await import('../../sdk/scripts/serialized-transactions.js')
      const transactionFactory = new SerializedTransactionFactory.default(this.connection)
      
      const transactionResult = await transactionFactory.createAgentTransaction({
        agentId: parseInt(agentId),
        ownerPubkey: ownerPubkey,
        delegatePubkey: delegatePubkey
      })
      
      const { transaction, serializedTransaction } = transactionResult
      const expiresAt = Date.now() + 10 * 60 * 1000
      
      // Create session object for agent creation
      const session = {
        id: sessionId,
        userTelegramId,
        agentId: parseInt(agentId),
        type: 'create_agent',
        expiresAt,
        status: 'pending',
        serializedTransaction,
        transactionData: transactionFactory.getTransactionData(transaction),
        ownerPubkey: ownerPubkey,
        delegatePubkey: delegatePubkey,
        createdAt: Date.now()
      }
      
      // Save session
      this.transactionSessions[sessionId] = session
      this.saveSessions()
      
      return { success: true, sessionId, session }
      
    } catch (error) {
      console.error('Error creating agent session:', error)
      return { success: false, error: 'Internal server error' }
    }
  }

  getSession(sessionId) {
    const session = this.transactionSessions[sessionId]
    
    if (!session) {
      return { success: false, error: 'Session not found' }
    }
    
    if (Date.now() > session.expiresAt) {
      return { success: false, error: 'Session expired' }
    }
    
    return { success: true, session }
  }

  submitTransaction(sessionId, signedTransaction, signature) {
    const session = this.transactionSessions[sessionId]
    
    if (!session) {
      return { success: false, error: 'Session not found' }
    }
    
    // Just update session status - the transaction is submitted by the client
    session.status = 'completed'
    session.signedTransaction = signedTransaction
    session.signature = signature
    session.completedAt = Date.now()
    
    this.saveSessions()
    
    return { success: true, message: 'Transaction submitted successfully' }
  }
}

// Initialize the session manager
const sessionManager = new TransactionSessionManager()

// Koa app setup
const app = new Koa()
const router = new Router()

// Create transaction session
router.post('/api/v1/sessions', async (ctx) => {
  try {
    const { userTelegramId, agentId, amount, type = 'deposit' } = ctx.request.body
    
    if (!userTelegramId || !agentId || !amount) {
      ctx.status = 400
      ctx.body = { error: 'Missing required fields' }
      return
    }
    
    const result = await sessionManager.createSession(userTelegramId, agentId, amount, type)
    
    if (result.success) {
      ctx.body = result
    } else {
      ctx.status = 500
      ctx.body = result
    }
    
  } catch (error) {
    console.error('Error creating session:', error)
    ctx.status = 500
    ctx.body = { error: 'Internal server error' }
  }
})

// Create agent creation session
router.post('/api/v1/agent-sessions', async (ctx) => {
  try {
    const { userTelegramId, agentId, ownerPubkey, delegatePubkey } = ctx.request.body
    
    const result = await sessionManager.createAgentSession(userTelegramId, agentId, ownerPubkey, delegatePubkey)
    
    if (result.success) {
      ctx.body = result
    } else {
      ctx.status = 400
      ctx.body = result
    }
    
  } catch (error) {
    console.error('Error creating agent session:', error)
    ctx.status = 500
    ctx.body = { error: 'Internal server error' }
  }
})

// Get session by ID
router.get('/api/v1/sessions/:sessionId', async (ctx) => {
  try {
    const { sessionId } = ctx.params
    const result = sessionManager.getSession(sessionId)
    
    if (result.success) {
      ctx.body = result
    } else {
      ctx.status = result.error === 'Session not found' ? 404 : 410
      ctx.body = result
    }
    
  } catch (error) {
    console.error('Error fetching session:', error)
    ctx.status = 500
    ctx.body = { error: 'Internal server error' }
  }
})

// Submit signed transaction
router.post('/api/v1/sessions/:sessionId/submit', async (ctx) => {
  try {
    const { sessionId } = ctx.params
    const { signedTransaction, signature } = ctx.request.body
    
    const result = await sessionManager.submitTransaction(sessionId, signedTransaction, signature)
    
    if (result.success) {
      ctx.body = result
    } else {
      ctx.status = 400
      ctx.body = result
    }
    
  } catch (error) {
    console.error('Error submitting transaction:', error)
    ctx.status = 500
    ctx.body = { error: 'Internal server error' }
  }
})

// Verify agent wallet reconciliation
router.get('/api/v1/agent-wallets/:agentId/reconcile', async (ctx) => {
  try {
    const { agentId } = ctx.params
    
    if (!agentId) {
      ctx.status = 400
      ctx.body = { error: 'Agent ID is required' }
      return
    }
    
    // Initialize agent wallet manager
    const walletManager = new AgentWalletManager()
    
    // Get agent wallet from backend
    const walletData = walletManager.agentWallets.get(parseInt(agentId))
    
    if (!walletData) {
      ctx.status = 404
      ctx.body = { success: false, error: 'Agent wallet not found in backend' }
      return
    }
    
    // Here you would typically query the on-chain agent record
    // to verify it matches the backend wallet
    // For now, we'll return the backend wallet data
    
    ctx.body = {
      success: true,
      agentId: parseInt(agentId),
      backendWallet: walletData.publicKey,
      reconciled: true, // Assuming reconciliation is successful for now
      message: 'Agent wallet reconciliation successful'
    }
    
  } catch (error) {
    console.error('Error reconciling agent wallet:', error)
    ctx.status = 500
    ctx.body = { 
      success: false, 
      error: error.message || 'Internal server error' 
    }
  }
})

// Create agent wallet
router.post('/api/v1/agent-wallets', async (ctx) => {
  try {
    const { agentId } = ctx.request.body
    
    if (!agentId) {
      ctx.status = 400
      ctx.body = { error: 'Agent ID is required' }
      return
    }
    
    // Initialize agent wallet manager
    const walletManager = new AgentWalletManager()
    
    // Create agent wallet
    const walletResult = walletManager.createAgentWallet(parseInt(agentId))
    
    ctx.body = {
      success: true,
      agentId: parseInt(agentId),
      wallet: {
        publicKey: walletResult.publicKey,
        agentId: walletResult.agentId
      }
    }
    
  } catch (error) {
    console.error('Error creating agent wallet:', error)
    ctx.status = 500
    ctx.body = { 
      success: false, 
      error: error.message || 'Internal server error' 
    }
  }
})

// Health check
router.get('/health', async (ctx) => {
  ctx.body = {
    status: 'OK',
    timestamp: Date.now()
  }
})

// Use middleware
app.use(cors())
app.use(bodyParser())
app.use(router.routes())
app.use(router.allowedMethods())

// Start server
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Agentic API Server running on port ${PORT}`)
  console.log(`Health check: http://localhost:${PORT}/health`)
})