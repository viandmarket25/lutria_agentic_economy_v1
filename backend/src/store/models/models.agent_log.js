import { sequelize } from '../../database/config.js';
import { agentLogSchema } from '../schemas/schemas.agent_log.js';

const AgentLog = sequelize.define('AgentLog', agentLogSchema, {
    tableName: 'agent_logs',
    timestamps: false, // Disable automatic timestamps since we only need created_at
    underscored: true,
});

export default AgentLog;