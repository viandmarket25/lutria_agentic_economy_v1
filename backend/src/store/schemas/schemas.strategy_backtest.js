import { DataTypes } from 'sequelize';

const strategyBacktestsSchema = {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    strategy_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'strategies',
            key: 'id'
        }
    },
    statement: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    candles: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    history: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    logs: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    config: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    start_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    end_date: {
        type: DataTypes.DATE,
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

export default strategyBacktestsSchema;
