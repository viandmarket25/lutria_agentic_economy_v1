'use strict';

import migrationUsers from './migration.users.js';
import migrationAgents from './migration.agents.js';
import migrationAgentLogs from './migration.agent_logs.js';
import migrationAddWalletFields from './migration.add_wallet_fields.js';
import migrationExchanges from './migration.exchanges.js';
import migrationSymbols from './migration.symbols.js';
import migrationOhlcv from './migration.ohlcv.js';
import migrationStrategy from './migration.strategy.js';
import migrationStrategyCode from './migration.strategy_code.js';
import migrationStrategyBacktest from './migration.strategy_backtest.js';


const migrations = [{
        name: "users",
        data: migrationUsers,
    },
    {
        name: "agents",
        data: migrationAgents,
    },
    {
        name: "agent_logs",
        data: migrationAgentLogs,
    },
    {
        name: "add_wallet_fields",
        data: migrationAddWalletFields,
    },
    {
        name: "exchanges",
        data: migrationExchanges,
    },
    {
        name: "symbols",
        data: migrationSymbols,
    },
    {
        name: "ohlcv",
        data: migrationOhlcv,
    },
    {
        name: "strategy",
        data: migrationStrategy,
    },
    {
        name: "strategy_code",
        data: migrationStrategyCode,
    },
    {
        name: "strategy_backtest",
        data: migrationStrategyBacktest,
    }
];

const up = async(queryInterface, Sequelize) => {
    try {
        console.log('Starting agentic database migration process...\n');
        for (const migration of migrations) {
            await migration.data.up(queryInterface, Sequelize);
            console.log(`- ${migration.name} ...done ✅`);
        }
        console.log('\nAgentic database migration completed successfully!');
    } catch (error) {
        console.error('Error during migration:', error);
        throw error;
    }
}

const down = async(queryInterface, Sequelize) => {
    try {
        console.log('Removing agentic tables...\n');
        const reverseMigrations = migrations.reverse();
        for (const migration of reverseMigrations) {
            await migration.data.down(queryInterface, Sequelize);
            console.log(`- ${migration.name} ...done ✅`);
        }
        console.log('\nAll agentic migrations reversed successfully!');
    } catch (error) {
        console.error('Error during migration reversal:', error);
        throw error;
    }
}

export { up, down };