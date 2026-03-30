'use strict';

import { DataTypes } from 'sequelize';

const up = async(queryInterface, Sequelize) => {
    try {
        console.log('Updating users table structure...');

        // Add new columns to match the updated user schema
        await queryInterface.addColumn('users', 'telegram_id', {
            type: DataTypes.BIGINT,
            allowNull: true,
            unique: true
        });

        await queryInterface.addColumn('users', 'password', {
            type: DataTypes.TEXT,
            allowNull: true
        });

        await queryInterface.addColumn('users', 'auth_type', {
            type: DataTypes.TEXT,
            allowNull: true
        });

        await queryInterface.addColumn('users', 'role', {
            type: DataTypes.TEXT,
            allowNull: true
        });

        await queryInterface.addColumn('users', 'firstname', {
            type: DataTypes.TEXT,
            allowNull: true
        });

        await queryInterface.addColumn('users', 'lastname', {
            type: DataTypes.TEXT,
            allowNull: true
        });

        await queryInterface.addColumn('users', 'status', {
            type: DataTypes.TEXT,
            allowNull: true,
            defaultValue: 'active'
        });

        await queryInterface.addColumn('users', 'joined_at', {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW
        });

        await queryInterface.addColumn('users', 'last_payment_at', {
            type: DataTypes.DATE,
            allowNull: true
        });

        await queryInterface.addColumn('users', 'subscription_ends_at', {
            type: DataTypes.DATE,
            allowNull: true
        });

        // Keep the important existing fields (wallet_address, email, is_active)
        // These fields are preserved and not removed

        console.log('Users table structure updated successfully!');

    } catch (error) {
        console.error('Error updating users table structure:', error);
        throw error;
    }
};

const down = async(queryInterface, Sequelize) => {
    try {
        console.log('Reverting users table structure changes...');

        // Remove new columns
        await queryInterface.removeColumn('users', 'telegram_id');
        await queryInterface.removeColumn('users', 'password');
        await queryInterface.removeColumn('users', 'auth_type');
        await queryInterface.removeColumn('users', 'role');
        await queryInterface.removeColumn('users', 'firstname');
        await queryInterface.removeColumn('users', 'lastname');
        await queryInterface.removeColumn('users', 'status');
        await queryInterface.removeColumn('users', 'joined_at');
        await queryInterface.removeColumn('users', 'last_payment_at');
        await queryInterface.removeColumn('users', 'subscription_ends_at');

        console.log('Users table structure reverted successfully!');

    } catch (error) {
        console.error('Error reverting users table structure:', error);
        throw error;
    }
};

export default { up, down };