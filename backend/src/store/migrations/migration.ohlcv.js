'use strict';
import historicalDataSchema from '../schemas/schemas.ohlcv.js';
import chalk from 'chalk';
const tableName = 'ohlcv';

/** @type {import('sequelize-cli').Migration} */
export default {
    up: async(queryInterface, Sequelize) => {
        console.log(chalk.blue(`Creating ${tableName} table...`));
        await queryInterface.createTable(tableName, historicalDataSchema);
        console.log(chalk.green('✓ Historical data table created successfully'));

        try {
            console.log(chalk.blue('Adding composite index on symbol_id, timeframe, timestamp...'));
            await queryInterface.addIndex(tableName, ['symbol_id', 'timeframe', 'timestamp'], { unique: true });
            console.log(chalk.green('✓ Composite index added'));
        } catch (error) {
            console.log(chalk.yellow('⚠ Index might already exist:'), chalk.dim(error.message));
        }
    },

    down: async(queryInterface, Sequelize) => {
        console.log(chalk.red('Dropping historical_data table...'));
        await queryInterface.dropTable(tableName);
        console.log(chalk.green('✓ Historical data table dropped'));
    }
};