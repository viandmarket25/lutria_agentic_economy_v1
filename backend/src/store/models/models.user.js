import { sequelize } from '../../database/config.js';
import { userSchema } from '../schemas/schemas.user.js';

const User = sequelize.define('User', userSchema, {
    tableName: 'users',
    timestamps: true,
    underscored: true,
});

export default User;