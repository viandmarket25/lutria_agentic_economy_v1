'use strict';
const strategyBacktestsSchema = require('../schemas/schemas.strategy_backtest');
const chalk = require('chalk');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    console.log(chalk.blue('Creating strategy_backtests table...'));
    await queryInterface.createTable('strategy_backtests', strategyBacktestsSchema);
    console.log(chalk.green('✓ Strategy backtests table created successfully'));

    try {
      console.log(chalk.blue('Adding index on strategy_id...'));
      await queryInterface.addIndex('strategy_backtests', ['strategy_id']);
      console.log(chalk.green('✓ Index on strategy_id added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on strategy_id might already exist:'), chalk.dim(error.message));
    }
  },

  down: async (queryInterface, Sequelize) => {
    console.log(chalk.red('Dropping strategy_backtests table...'));
    await queryInterface.dropTable('strategy_backtests');
    console.log(chalk.green('✓ Strategy backtests table dropped'));
  }
};
