'use strict';
import symbolSchema from '../schemas/schemas.symbol.js';
import chalk from 'chalk';

/** @type {import('sequelize-cli').Migration} */
export default {
  up: async (queryInterface, Sequelize) => {
    console.log(chalk.blue('Creating symbols table...'));
    await queryInterface.createTable('symbols', symbolSchema);
    console.log(chalk.green('✓ Symbols table created successfully'));

    try {
      console.log(chalk.blue('Adding index on name...'));
      await queryInterface.addIndex('symbols', ['name'], { unique: true });
      console.log(chalk.green('✓ Index on name added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on name might already exist:'), chalk.dim(error.message));
    }
  },

  down: async (queryInterface, Sequelize) => {
    console.log(chalk.red('Dropping symbols table...'));
    await queryInterface.dropTable('symbols');
    console.log(chalk.green('✓ Symbols table dropped'));
  }
};
