'use strict';

import { DataTypes } from 'sequelize';

const up = async (queryInterface, Sequelize) => {
    await queryInterface.createTable('agent_logs', {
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
            allowNull: true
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
    });

    // Add indexes for better performance
    await queryInterface.addIndex('agent_logs', ['agent_id']);
    await queryInterface.addIndex('agent_logs', ['log_type']);
    await queryInterface.addIndex('agent_logs', ['severity']);
    await queryInterface.addIndex('agent_logs', ['created_at']);
};

const down = async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('agent_logs');
};

export default { up, down };