import { sequelize } from '../../database/config.js';

// Agentic Models
import User from './models.user.js';
import Agent from './models.agent.js';
import AgentLog from './models.agent_log.js';

// Trading Models
import Ohlcv from './models.ohlcv.js';
import Symbol from './models.symbol.js';

// Strategy Models
import Strategy from './models.strategy.js';
import StrategyCode from './models.strategy_code.js';
import StrategyBacktest from './models.strategy_backtest.js';

const InitializedDatabase = async() => {
    await sequelize.authenticate();
    console.log('Agentic Database authenticated');
    await sequelize.sync({ force: false });
    console.log('Agentic Database synced');
    return sequelize;
}

// Define associations for Agentic System
User.hasMany(Agent, {
    foreignKey: 'user_id',
    as: 'agents',
    onDelete: 'CASCADE'
});

Agent.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user',
    onDelete: 'CASCADE'
});

Agent.hasMany(AgentLog, {
    foreignKey: 'agent_id',
    as: 'logs',
    onDelete: 'CASCADE'
});

AgentLog.belongsTo(Agent, {
    foreignKey: 'agent_id',
    as: 'agent',
    onDelete: 'CASCADE'
});

// Define associations for Trading System
Symbol.hasMany(Ohlcv, {
    foreignKey: 'symbol_id',
    as: 'ohlcvData',
    onDelete: 'CASCADE'
});

Ohlcv.belongsTo(Symbol, {
    foreignKey: 'symbol_id',
    as: 'symbol',
    onDelete: 'CASCADE'
});

// Define associations for Strategy System
User.hasMany(Strategy, {
    foreignKey: 'user_id',
    as: 'strategies',
    onDelete: 'CASCADE'
});

Strategy.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user',
    onDelete: 'CASCADE'
});

Strategy.hasMany(StrategyCode, {
    foreignKey: 'strategy_id',
    as: 'codeVersions',
    onDelete: 'CASCADE'
});

StrategyCode.belongsTo(Strategy, {
    foreignKey: 'strategy_id',
    as: 'strategy',
    onDelete: 'CASCADE'
});

Strategy.hasMany(StrategyBacktest, {
    foreignKey: 'strategy_id',
    as: 'backtests',
    onDelete: 'CASCADE'
});

StrategyBacktest.belongsTo(Strategy, {
    foreignKey: 'strategy_id',
    as: 'strategy',
    onDelete: 'CASCADE'
});

export { User, Agent, AgentLog, Ohlcv, Symbol, Strategy, StrategyCode, StrategyBacktest };
export default InitializedDatabase;