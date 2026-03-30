import { sequelize } from '../../database/config.js';
import { agentSchema } from '../schemas/schemas.agent.js';

const Agent = sequelize.define('Agent', agentSchema, {
    tableName: 'agents',
    timestamps: true,
    underscored: true,
});

export default Agent;