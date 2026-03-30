import { sequelize } from '../../database/config.js';
import historicalDataSchema from '../schemas/schemas.ohlcv.js';

const Ohlcv = sequelize.define('Ohlcv', historicalDataSchema, {
    tableName: 'ohlcv',
    timestamps: true,
    underscored: true
});

export default Ohlcv;