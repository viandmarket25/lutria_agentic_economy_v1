'use strict';
import strategySchema from '../schemas/schemas.strategy.js';
import chalk from 'chalk';

/** @type {import('sequelize-cli').Migration} */
export default {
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
  },

  down: async (queryInterface, Sequelize) => {
    console.log(chalk.red('Dropping strategies table...'));
    await queryInterface.dropTable('strategies');
    console.log(chalk.green('✓ Strategies table dropped'));
  }
};