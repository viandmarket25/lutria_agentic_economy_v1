import { sequelize } from '../../database/config.js';
import symbolSchema from '../schemas/schemas.symbol.js';

const Symbol = sequelize.define('Symbol', symbolSchema, {
    tableName: 'symbols',
    timestamps: true,
    underscored: true
});

export default Symbol;