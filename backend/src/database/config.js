import { Sequelize } from 'sequelize';
import pg from 'pg';

// Unified database configuration with environment variables and Sequelize CLI support
const databaseConfig = {
    development: {
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'aaa123',
        database: process.env.DB_NAME || 'lutria_agentic_economy_v1',
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || 5432,
        dialectModule: pg,
        dialect: 'postgres',
        migrationStorage: 'json',
        migrationStoragePath: 'sequelize_meta.json',
        migrationStorageTableName: 'meta:sequelize_meta',
        migrationStorageTableSchema: 'custom_schema',
        // logging: console.log,
        logging: false,
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    },
    test: {
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || '',
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: false
    },
    production: {
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || '',
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: false,
        pool: {
            max: 20,
            min: 5,
            acquire: 60000,
            idle: 20000
        }
    }
};

// Create Sequelize instance for application use
const sequelize = new Sequelize({
    ...databaseConfig[process.env.NODE_ENV || 'development'],
    dialectModule: pg
});

// Export configuration for Sequelize CLI and instance for application use
export default databaseConfig;
export { databaseConfig, sequelize };