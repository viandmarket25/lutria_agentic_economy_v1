'use strict';

import { DataTypes } from 'sequelize';

const up = async(queryInterface, Sequelize) => {
    await queryInterface.createTable('users', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        // Original important fields (required by database)
        wallet_address: {
            type: DataTypes.STRING(44),
            allowNull: false,
            unique: true,
            validate: {
                len: [32, 44]
            }
        },
        username: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: true,
            validate: {
                isEmail: true
            }
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        
        // New fields for Telegram integration
        telegram_id: {
            type: DataTypes.BIGINT,
            unique: true,
            allowNull: true
        },
        password: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        auth_type: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        role: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        firstname: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        lastname: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        status: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        joined_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        last_payment_at: {
            type: DataTypes.DATE,
            allowNull: true
        },
        subscription_ends_at: {
            type: DataTypes.DATE,
            allowNull: true
        },
        created_at: {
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

    // Add index for wallet address for faster lookups
    try {
        await queryInterface.addIndex('users', ['wallet_address']);
    } catch (error) {
        console.log('Index on wallet_address might already exist:', error.message);
    }

    // Add index for telegram_id for faster lookups
    try {
        await queryInterface.addIndex('users', ['telegram_id']);
    } catch (error) {
        console.log('Index on telegram_id might already exist:', error.message);
    }
};

const down = async(queryInterface, Sequelize) => {
    await queryInterface.dropTable('users');
};

export default { up, down };