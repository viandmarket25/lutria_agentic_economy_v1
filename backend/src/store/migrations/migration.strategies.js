'use strict';
const strategySchema = require('../schemas/schemas.strategy');
const chalk = require('chalk');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    console.log(chalk.blue('Creating strategies table...'));
    await queryInterface.createTable('strategies', strategySchema);
    console.log(chalk.green('✓ Strategies table created successfully'));

    try {
      console.log(chalk.blue('Adding index on user_id...'));
      await queryInterface.addIndex('strategies', ['user_id']);
      console.log(chalk.green('✓ Index on user_id added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on user_id might already exist:'), chalk.dim(error.message));
    }

    try {
      console.log(chalk.blue('Adding index on is_active...'));
      await queryInterface.addIndex('strategies', ['is_active']);
      console.log(chalk.green('✓ Index on is_active added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on is_active might already exist:'), chalk.dim(error.message));
    }

    try {
      console.log(chalk.blue('Adding index on exchange_id...'));
      await queryInterface.addIndex('strategies', ['exchange_id']);
      console.log(chalk.green('✓ Index on exchange_id added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on exchange_id might already exist:'), chalk.dim(error.message));
    }
  },

  down: async (queryInterface, Sequelize) => {
    console.log(chalk.red('Dropping strategies table...'));
    await queryInterface.dropTable('strategies');
    console.log(chalk.green('✓ Strategies table dropped'));
  }
};
