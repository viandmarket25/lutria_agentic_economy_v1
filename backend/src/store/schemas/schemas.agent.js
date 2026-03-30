import { DataTypes } from 'sequelize';

/**
 * Agent Schema - stores agent information based on Rust struct
 */
export const agentSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    agent_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        unique: true
    },
    name: {
        type: DataTypes.STRING(32),
        allowNull: false
    },
    agent_address: {
        type: DataTypes.STRING(44),
        allowNull: false,
        validate: {
            len: [32, 44]
        }
    },
    // Wallet fields
    wallet_public_key: {
        type: DataTypes.STRING(44),
        allowNull: false,
        validate: {
            len: [32, 44]
        }
    },
    wallet_encrypted_data: {
        type: DataTypes.JSONB,
        allowNull: false,
        comment: 'Encrypted wallet data (version, salt, iv, tag, data)'
    },
    wallet_type: {
        type: DataTypes.ENUM('KEYPAIR', 'HARDWARE', 'CUSTODIAL'),
        defaultValue: 'KEYPAIR'
    },
    wallet_is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    // Asset management
    total_assets: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        comment: 'Total USDC managed by agent (in lamports)'
    },
    available_assets: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        comment: 'USDC available for trading (in lamports)'
    },
    allocated_assets: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        comment: 'USDC currently allocated to positions (in lamports)'
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    strategy_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        defaultValue: 0
    },
    exchange: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        comment: 'Exchange identifier (0=Drift, 1=Other)'
    },
    bump: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    total_performance_fees: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        comment: 'Accumulated performance fees (in lamports)'
    },
    total_management_fees: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
        comment: 'Accumulated management fees (in lamports)'
    },
    created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    last_activity: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
};

export default agentSchema;