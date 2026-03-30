'use strict';

import { User } from '../models/index.js';

const up = async(queryInterface, Sequelize) => {
    try {
        console.log('Seeding users table...');

        await User.bulkCreate([{
                // Original important fields
                wallet_address: 'So11111111111111111111111111111111111111112',
                username: 'alice_trader',
                email: 'alice@example.com',
                is_active: true,

                // New fields for Telegram integration
                telegram_id: 123456789,
                password: null,
                auth_type: 'telegram',
                role: 'USER',
                firstname: 'Alice',
                lastname: 'Trader',
                status: 'active',
                joined_at: new Date(),
                last_payment_at: null,
                subscription_ends_at: null
            },
            {
                // Original important fields
                wallet_address: 'So11111111111111111111111111111111111111113',
                username: 'bob_investor',
                email: 'bob@example.com',
                is_active: true,

                // New fields for Telegram integration
                telegram_id: 987654321,
                password: null,
                auth_type: 'telegram',
                role: 'USER',
                firstname: 'Bob',
                lastname: 'Investor',
                status: 'active',
                joined_at: new Date(),
                last_payment_at: null,
                subscription_ends_at: null
            }
        ], { ignoreDuplicates: true });

        console.log('Users seeded successfully!');

    } catch (error) {
        console.error('Error seeding users:', error);
        throw error;
    }
};

const down = async(queryInterface, Sequelize) => {
    try {
        console.log('Clearing users table...');
        await User.destroy({ where: {} });
        console.log('Users cleared successfully!');

    } catch (error) {
        console.error('Error clearing users:', error);
        throw error;
    }
};

export default { up, down };