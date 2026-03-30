import baseUrl from '../../../base-url.js';
import { sequelize } from '../../database/config.js';
import strategyCodeSchema from '../schemas/schemas.strategy_code.js';

const StrategyCode = sequelize.define('StrategyCode', strategyCodeSchema, {
    tableName: 'strategy_code_history',
    timestamps: true,
    underscored: true
});

export default StrategyCode;
