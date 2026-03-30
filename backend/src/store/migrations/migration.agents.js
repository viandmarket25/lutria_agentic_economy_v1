'use strict';

import { DataTypes } from 'sequelize';

const up = async (queryInterface, Sequelize) => {
    await queryInterface.createTable('agents', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        agent_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            unique: true
        },
        name: {
            type: DataTypes.STRING(32),
            allowNull: false
        },
        agent_address: {
            type: DataTypes.STRING(44),
            allowNull: false
        },
        total_assets: {
            type: DataTypes.BIGINT,
            defaultValue: 0
        },
        available_assets: {
            type: DataTypes.BIGINT,
            defaultValue: 0
        },
        allocated_assets: {
            type: DataTypes.BIGINT,
            defaultValue: 0
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        strategy_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            defaultValue: 0
        },
        exchange: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        bump: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        total_performance_fees: {
            type: DataTypes.BIGINT,
            defaultValue: 0
        },
        total_management_fees: {
            type: DataTypes.BIGINT,
            defaultValue: 0
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        last_activity: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    });

    // Add indexes for better performance
    await queryInterface.addIndex('agents', ['user_id']);
    await queryInterface.addIndex('agents', ['agent_id']);
    await queryInterface.addIndex('agents', ['agent_address']);
    await queryInterface.addIndex('agents', ['is_active']);
};

const down = async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('agents');
};

export default { up, down };