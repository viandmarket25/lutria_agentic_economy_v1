import baseUrl from '../../../base-url.js';
import { sequelize } from '../../database/config.js';
import strategySchema from '../schemas/schemas.strategy.js';

const Strategy = sequelize.define('Strategy', strategySchema, {
    tableName: 'strategies',
    timestamps: true,
    underscored: true,

});

export default Strategy;
