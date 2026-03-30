import { DataTypes } from 'sequelize';

const strategySchema = {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    exchange_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'exchanges',
            key: 'id'
        }
    },
    auth: {
        type: DataTypes.STRING,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    statement: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    state: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    code: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    active: {
        type: DataTypes.BIGINT,
        allowNull: false
    },
    deployed: {
        type: DataTypes.BIGINT,
        allowNull: false
    },
    config: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    symbol: {
        type: DataTypes.STRING,
        allowNull: false
    },
    timeframe: {
        type: DataTypes.STRING,
        allowNull: false
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
};

export default strategySchema;
