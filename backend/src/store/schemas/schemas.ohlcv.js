import { DataTypes } from 'sequelize';

const historicalDataSchema = {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    symbol_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'symbols',
            key: 'id'
        }
    },
    timeframe: {
        type: DataTypes.STRING(10),
        allowNull: false
    },
    timestamp: {
        type: DataTypes.DATE,
        allowNull: false
    },
    open: {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: false
    },
    high: {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: false
    },
    low: {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: false
    },
    close: {
        type: DataTypes.DECIMAL(20, 8),
        allowNull: false
    },
    volume: {
        type: DataTypes.DECIMAL(20, 2),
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

export default historicalDataSchema;