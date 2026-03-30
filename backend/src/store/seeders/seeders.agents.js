'use strict';

import { Agent, User } from '../models/index.js';

const up = async (queryInterface, Sequelize) => {
    try {
        console.log('Seeding agents table...');
        
        // Get users to associate with agents
        const users = await User.findAll();
        
        if (users.length === 0) {
            throw new Error('No users found. Please seed users first.');
        }
        
        await Agent.bulkCreate([
            {
                user_id: users[0].id,
                agent_id: 1001,
                name: 'Auntie Anna',
                agent_address: 'So11111111111111111111111111111111111111114',
                wallet_public_key: 'So11111111111111111111111111111111111111114',
                wallet_encrypted_data: {
                    version: 1,
                    salt: 'a1b2c3d4e5f67890',
                    iv: '1234567890abcdef',
                    tag: 'fedcba0987654321',
                    data: 'encrypted_wallet_data_for_auntie_anna'
                },
                wallet_type: 'KEYPAIR',
                wallet_is_active: true,
                total_assets: 1000000000,
                available_assets: 500000000,
                allocated_assets: 500000000,
                is_active: true,
                strategy_id: 1,
                exchange: 0,
                bump: 255,
                total_performance_fees: 0,
                total_management_fees: 0
            },
            {
                user_id: users[1].id,
                agent_id: 1002,
                name: 'Risk Manager',
                agent_address: 'So11111111111111111111111111111111111111115',
                wallet_public_key: 'So11111111111111111111111111111111111111115',
                wallet_encrypted_data: {
                    version: 1,
                    salt: 'f5e4d3c2b1a09876',
                    iv: 'abcdef1234567890',
                    tag: '0123456789abcdef',
                    data: 'encrypted_wallet_data_for_risk_manager'
                },
                wallet_type: 'KEYPAIR',
                wallet_is_active: true,
                total_assets: 2000000000,
                available_assets: 1500000000,
                allocated_assets: 500000000,
                is_active: true,
                strategy_id: 2,
                exchange: 0,
                bump: 254,
                total_performance_fees: 0,
                total_management_fees: 0
            }
        ], { ignoreDuplicates: true });
        
        console.log('Agents seeded successfully!');
        
    } catch (error) {
        console.error('Error seeding agents:', error);
        throw error;
    }
};

const down = async (queryInterface, Sequelize) => {
    try {
        console.log('Clearing agents table...');
        await Agent.destroy({ where: {} });
        console.log('Agents cleared successfully!');
        
    } catch (error) {
        console.error('Error clearing agents:', error);
        throw error;
    }
};

export default { up, down };