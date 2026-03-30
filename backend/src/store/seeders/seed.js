'use strict';

import seedersUsers from './seeders.users.js';
import seedersAgents from './seeders.agents.js';
import seedersAgentLogs from './seeders.agent_logs.js';
import seedersExchanges from './seeders.exchanges.js';
import seedersStrategies from './seeders.strategies.js';
import seedersStrategyCodeHistory from './seeders.strategy_code_history.js';
import seedersStrategyBacktests from './seeders.strategy_backtests.js';

const seeders = [{
        name: "users",
        data: seedersUsers,
    },
    {
        name: "agents",
        data: seedersAgents,
    },
    {
        name: "agent_logs",
        data: seedersAgentLogs,
    },
    {
        name: "exchanges",
        data: seedersExchanges,
    },
    {
        name: "strategies",
        data: seedersStrategies,
    },
    {
        name: "strategy_code_history",
        data: seedersStrategyCodeHistory,
    },
    {
        name: "strategy_backtests",
        data: seedersStrategyBacktests,
    }
];

export const up = async(queryInterface, Sequelize) => {
    try {
        console.log('Starting seeding process...\n');
        for (const seeder of seeders) {
            await seeder.data.up(queryInterface, Sequelize);
            console.log(`- ${seeder.name} ...done ✅`);
        }
        console.log('\nSeeding completed successfully!');
    } catch (error) {
        console.error('Error during seeding:', error);
        throw error;
    }
};

export const down = async(queryInterface, Sequelize) => {
    try {
        console.log('Reversing seeding process...\n');
        const reverseSeeders = seeders.reverse();
        for (const seeder of reverseSeeders) {
            await seeder.data.down(queryInterface, Sequelize);
            console.log(`- ${seeder.name} ...done ✅`);
        }
        console.log('\nAll seeds reversed successfully!');
    } catch (error) {
        console.error('Error during seed reversal:', error);
        throw error;
    }
};