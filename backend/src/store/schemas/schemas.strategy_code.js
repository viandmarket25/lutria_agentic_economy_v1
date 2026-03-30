import { DataTypes } from 'sequelize';

const strategyCodeSchema = {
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
    version_number: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    code: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    change_description: {
        type: DataTypes.TEXT,
        allowNull: true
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

export default strategyCodeSchema;
