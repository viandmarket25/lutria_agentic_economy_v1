'use strict';
const strategyCodeSchema = require('../schemas/schemas.strategy_code');
const chalk = require('chalk');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    console.log(chalk.blue('Creating strategy_code_history table...'));
    await queryInterface.createTable('strategy_code_history', strategyCodeSchema);
    console.log(chalk.green('✓ Strategy code history table created successfully'));

    try {
      console.log(chalk.blue('Adding index on strategy_id...'));
      await queryInterface.addIndex('strategy_code_history', ['strategy_id']);
      console.log(chalk.green('✓ Index on strategy_id added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on strategy_id might already exist:'), chalk.dim(error.message));
    }
  },

  down: async (queryInterface, Sequelize) => {
    console.log(chalk.red('Dropping strategy_code_history table...'));
    await queryInterface.dropTable('strategy_code_history');
    console.log(chalk.green('✓ Strategy code history table dropped'));
  }
};
