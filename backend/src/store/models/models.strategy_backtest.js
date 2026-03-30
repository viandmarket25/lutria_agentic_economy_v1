import baseUrl from '../../../base-url.js';
import { sequelize } from '../../database/config.js';
import strategyBacktestsSchema from '../schemas/schemas.strategy_backtest.js';

const StrategyBacktest = sequelize.define('StrategyBacktest', strategyBacktestsSchema, {
    tableName: 'strategy_backtests',
    timestamps: true,
    underscored: true,
});

export default StrategyBacktest;
