'use strict';

import { DataTypes } from 'sequelize';

const up = async (queryInterface, Sequelize) => {
    try {
        console.log('Adding wallet fields to agents table...');
        
        // Add wallet fields to agents table
        await queryInterface.addColumn('agents', 'wallet_public_key', {
            type: DataTypes.STRING(44),
            allowNull: false,
            defaultValue: 'So11111111111111111111111111111111111111112'
        });
        
        await queryInterface.addColumn('agents', 'wallet_encrypted_data', {
            type: DataTypes.JSONB,
            allowNull: false,
            defaultValue: {}
        });
        
        await queryInterface.addColumn('agents', 'wallet_type', {
            type: DataTypes.ENUM('KEYPAIR', 'HARDWARE', 'CUSTODIAL'),
            allowNull: false,
            defaultValue: 'KEYPAIR'
        });
        
        await queryInterface.addColumn('agents', 'wallet_is_active', {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        });
        
        console.log('Wallet fields added successfully!');
        
    } catch (error) {
        console.error('Error adding wallet fields:', error);
        throw error;
    }
};

const down = async (queryInterface, Sequelize) => {
    try {
        console.log('Removing wallet fields from agents table...');
        
        try {
            await queryInterface.removeColumn('agents', 'wallet_public_key');
        } catch (error) {
            console.log('Column wallet_public_key might not exist:', error.message);
        }
        
        try {
            await queryInterface.removeColumn('agents', 'wallet_encrypted_data');
        } catch (error) {
            console.log('Column wallet_encrypted_data might not exist:', error.message);
        }
        
        try {
            await queryInterface.removeColumn('agents', 'wallet_type');
        } catch (error) {
            console.log('Column wallet_type might not exist:', error.message);
        }
        
        try {
            await queryInterface.removeColumn('agents', 'wallet_is_active');
        } catch (error) {
            console.log('Column wallet_is_active might not exist:', error.message);
        }
        
        console.log('Wallet fields removed successfully!');
        
    } catch (error) {
        console.error('Error removing wallet fields:', error);
        // Don't throw error to allow migration to continue
    }
};

export default { up, down };