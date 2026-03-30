import { DataTypes } from 'sequelize';

/**
 * Agent Log Schema - stores agent activity logs
 */
export const agentLogSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    agent_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'agents',
            key: 'id'
        }
    },
    log_type: {
        type: DataTypes.ENUM(
            'TRADE_EXECUTION',
            'POSITION_UPDATE', 
            'ASSET_ALLOCATION',
            'STRATEGY_CHANGE',
            'ERROR',
            'INFO',
            'WARNING'
        ),
        allowNull: false
    },
    message: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    data: {
        type: DataTypes.JSONB,
        allowNull: true,
        comment: 'Additional structured log data'
    },
    severity: {
        type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL'),
        defaultValue: 'LOW'
    },
    created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
};

export default agentLogSchema;