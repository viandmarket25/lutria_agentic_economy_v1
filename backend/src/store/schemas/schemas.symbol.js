import { DataTypes } from 'sequelize';

const symbolSchema = {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    prefix: {
        type: DataTypes.STRING(10),
        allowNull: true
    },
    suffix: {
        type: DataTypes.STRING(10),
        allowNull: true
    },
    digits: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5
    },
    description: {
        type: DataTypes.STRING(200),
        allowNull: true
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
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

export default symbolSchema;