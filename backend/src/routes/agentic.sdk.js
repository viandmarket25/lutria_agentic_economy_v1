import Router from 'koa-router';
import { User, Agent, AgentLog } from '../store/models/index.js';

const router = new Router();

// User Management Endpoints

// Get all users
router.get('/api/agentic-sdk/users', async (ctx) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['created_at', 'updated_at'] }
        });
        
        ctx.body = {
            success: true,
            data: users
        };
    } catch (error) {
        console.error('Error fetching users:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to fetch users', 
            details: error.message 
        };
    }
});

// Get user by ID
router.get('/api/agentic-sdk/users/:userId', async (ctx) => {
    try {
        const { userId } = ctx.params;
        const user = await User.findByPk(userId, {
            attributes: { exclude: ['created_at', 'updated_at'] },
            include: [{
                model: Agent,
                as: 'agents',
                attributes: { exclude: ['created_at', 'updated_at'] }
            }]
        });
        
        if (!user) {
            ctx.status = 404;
            ctx.body = { 
                success: false, 
                error: 'User not found' 
            };
            return;
        }
        
        ctx.body = {
            success: true,
            data: user
        };
    } catch (error) {
        console.error('Error fetching user:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to fetch user', 
            details: error.message 
        };
    }
});

// Create new user
router.post('/api/agentic-sdk/users', async (ctx) => {
    try {
        const { wallet_address, username, email } = ctx.request.body;
        
        if (!wallet_address) {
            ctx.status = 400;
            ctx.body = { 
                success: false, 
                error: 'wallet_address is required' 
            };
            return;
        }
        
        const user = await User.create({
            wallet_address,
            username,
            email,
            is_active: true
        });
        
        ctx.body = {
            success: true,
            data: {
                id: user.id,
                wallet_address: user.wallet_address,
                username: user.username,
                email: user.email,
                is_active: user.is_active
            }
        };
    } catch (error) {
        console.error('Error creating user:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to create user', 
            details: error.message 
        };
    }
});

// Agent Management Endpoints

// Get all agents
router.get('/api/agentic-sdk/agents', async (ctx) => {
    try {
        const agents = await Agent.findAll({
            attributes: { exclude: ['created_at', 'updated_at'] },
            include: [{
                model: User,
                as: 'user',
                attributes: ['id', 'username', 'wallet_address']
            }]
        });
        
        ctx.body = {
            success: true,
            data: agents
        };
    } catch (error) {
        console.error('Error fetching agents:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to fetch agents', 
            details: error.message 
        };
    }
});

// Get agent by ID
router.get('/api/agentic-sdk/agents/:agentId', async (ctx) => {
    try {
        const { agentId } = ctx.params;
        const agent = await Agent.findByPk(agentId, {
            attributes: { exclude: ['created_at', 'updated_at'] },
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'username', 'wallet_address']
                },
                {
                    model: AgentLog,
                    as: 'logs',
                    attributes: { exclude: ['created_at', 'updated_at'] },
                    limit: 50,
                    order: [['created_at', 'DESC']]
                }
            ]
        });
        
        if (!agent) {
            ctx.status = 404;
            ctx.body = { 
                success: false, 
                error: 'Agent not found' 
            };
            return;
        }
        
        ctx.body = {
            success: true,
            data: agent
        };
    } catch (error) {
        console.error('Error fetching agent:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to fetch agent', 
            details: error.message 
        };
    }
});

// Create new agent
router.post('/api/agentic-sdk/agents', async (ctx) => {
    try {
        const {
            user_id,
            agent_id,
            name,
            agent_address,
            wallet_public_key,
            wallet_encrypted_data,
            wallet_type = 'KEYPAIR',
            total_assets = 0,
            available_assets = 0,
            allocated_assets = 0,
            strategy_id = 0,
            exchange = 0
        } = ctx.request.body;
        
        // Validate required fields
        if (!user_id || !agent_id || !name || !agent_address || !wallet_public_key) {
            ctx.status = 400;
            ctx.body = { 
                success: false, 
                error: 'user_id, agent_id, name, agent_address, and wallet_public_key are required' 
            };
            return;
        }
        
        // Verify user exists
        const user = await User.findByPk(user_id);
        if (!user) {
            ctx.status = 400;
            ctx.body = { 
                success: false, 
                error: 'User not found' 
            };
            return;
        }
        
        const agent = await Agent.create({
            user_id,
            agent_id,
            name,
            agent_address,
            wallet_public_key,
            wallet_encrypted_data: wallet_encrypted_data || {},
            wallet_type,
            wallet_is_active: true,
            total_assets,
            available_assets,
            allocated_assets,
            is_active: true,
            strategy_id,
            exchange,
            bump: 255,
            total_performance_fees: 0,
            total_management_fees: 0
        });
        
        ctx.body = {
            success: true,
            data: {
                id: agent.id,
                agent_id: agent.agent_id,
                name: agent.name,
                agent_address: agent.agent_address,
                wallet_public_key: agent.wallet_public_key,
                wallet_type: agent.wallet_type,
                total_assets: agent.total_assets,
                is_active: agent.is_active
            }
        };
    } catch (error) {
        console.error('Error creating agent:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to create agent', 
            details: error.message 
        };
    }
});

// Update agent assets
router.patch('/api/agentic-sdk/agents/:agentId/assets', async (ctx) => {
    try {
        const { agentId } = ctx.params;
        const { total_assets, available_assets, allocated_assets } = ctx.request.body;
        
        const agent = await Agent.findByPk(agentId);
        if (!agent) {
            ctx.status = 404;
            ctx.body = { 
                success: false, 
                error: 'Agent not found' 
            };
            return;
        }
        
        // Update only provided fields
        if (total_assets !== undefined) agent.total_assets = total_assets;
        if (available_assets !== undefined) agent.available_assets = available_assets;
        if (allocated_assets !== undefined) agent.allocated_assets = allocated_assets;
        
        agent.last_activity = new Date();
        await agent.save();
        
        ctx.body = {
            success: true,
            data: {
                id: agent.id,
                total_assets: agent.total_assets,
                available_assets: agent.available_assets,
                allocated_assets: agent.allocated_assets,
                last_activity: agent.last_activity
            }
        };
    } catch (error) {
        console.error('Error updating agent assets:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to update agent assets', 
            details: error.message 
        };
    }
});

// Agent Logs Endpoints

// Get agent logs
router.get('/api/agentic-sdk/agents/:agentId/logs', async (ctx) => {
    try {
        const { agentId } = ctx.params;
        const { limit = 100, offset = 0, log_type } = ctx.query;
        
        const whereClause = { agent_id: agentId };
        if (log_type) {
            whereClause.log_type = log_type;
        }
        
        const logs = await AgentLog.findAll({
            where: whereClause,
            attributes: { exclude: ['updated_at'] },
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['created_at', 'DESC']]
        });
        
        ctx.body = {
            success: true,
            data: logs
        };
    } catch (error) {
        console.error('Error fetching agent logs:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to fetch agent logs', 
            details: error.message 
        };
    }
});

// Create agent log
router.post('/api/agentic-sdk/agents/:agentId/logs', async (ctx) => {
    try {
        const { agentId } = ctx.params;
        const { log_type, message, data, severity = 'LOW' } = ctx.request.body;
        
        if (!log_type || !message) {
            ctx.status = 400;
            ctx.body = { 
                success: false, 
                error: 'log_type and message are required' 
            };
            return;
        }
        
        // Verify agent exists
        const agent = await Agent.findByPk(agentId);
        if (!agent) {
            ctx.status = 400;
            ctx.body = { 
                success: false, 
                error: 'Agent not found' 
            };
            return;
        }
        
        const log = await AgentLog.create({
            agent_id: agentId,
            log_type,
            message,
            data,
            severity
        });
        
        // Update agent's last activity
        agent.last_activity = new Date();
        await agent.save();
        
        ctx.body = {
            success: true,
            data: {
                id: log.id,
                log_type: log.log_type,
                message: log.message,
                severity: log.severity,
                created_at: log.created_at
            }
        };
    } catch (error) {
        console.error('Error creating agent log:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to create agent log', 
            details: error.message 
        };
    }
});

// System Status Endpoint
router.get('/api/agentic-sdk/status', async (ctx) => {
    try {
        const userCount = await User.count();
        const agentCount = await Agent.count();
        const activeAgentCount = await Agent.count({ where: { is_active: true } });
        const logCount = await AgentLog.count();
        
        ctx.body = {
            success: true,
            data: {
                users: userCount,
                agents: agentCount,
                active_agents: activeAgentCount,
                logs: logCount,
                timestamp: new Date().toISOString()
            }
        };
    } catch (error) {
        console.error('Error fetching system status:', error);
        ctx.status = 500;
        ctx.body = { 
            success: false, 
            error: 'Failed to fetch system status', 
            details: error.message 
        };
    }
});

export default router;