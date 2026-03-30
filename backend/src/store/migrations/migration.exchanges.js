'use strict';
import chalk from 'chalk';

/** @type {import('sequelize-cli').Migration} */
export default {
  up: async (queryInterface, Sequelize) => {
    console.log(chalk.blue('Creating exchanges table...'));
    await queryInterface.createTable('exchanges', {
      id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      api_url: {
        type: Sequelize.STRING,
        allowNull: false
      },
      api_key: {
        type: Sequelize.STRING,
        allowNull: true
      },
      api_secret: {
        type: Sequelize.STRING,
        allowNull: true
      },
      active: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 1
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });
    console.log(chalk.green('✓ Exchanges table created successfully'));

    try {
      console.log(chalk.blue('Adding index on name...'));
      await queryInterface.addIndex('exchanges', ['name'], { unique: true });
      console.log(chalk.green('✓ Index on name added'));
    } catch (error) {
      console.log(chalk.yellow('⚠ Index on name might already exist:'), chalk.dim(error.message));
    }
  },

  down: async (queryInterface, Sequelize) => {
    console.log(chalk.red('Dropping exchanges table...'));
    await queryInterface.dropTable('exchanges');
    console.log(chalk.green('✓ Exchanges table dropped'));
  }
};