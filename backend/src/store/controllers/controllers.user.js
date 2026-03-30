import baseUrl from '../../../base-url.js';
import chalk from "chalk";
import { User } from '../models/index.js';
import { Op } from 'sequelize';

class UserController {
    async createUser(userData) {
        try {
            // Check if user already exists
            const existingUser = await User.findOne({
                where: { telegram_id: userData.telegram_id },
                raw: true,
            });

            if (existingUser) {
                return existingUser;
            }

            return await User.create({
                telegram_id: userData.telegram_id,
                username: userData.username || null,
                firstname: userData.firstname || null,
                lastname: userData.lastname || null,
                status: 'active',
                joined_at: new Date(),
                last_payment_at: null,
                subscription_ends_at: null
            });
        } catch (error) {
            console.error(chalk.red('Error creating user:'), error);
            throw error;
        }
    }

    async getAllActiveUsers(type = 'all') {
        try {
            const whereClause = {
                status: 'active'
            };

            // Add subscription filter if needed
            if (type === 'paid') {
                whereClause.subscription_ends_at = {
                    [Op.gt]: new Date() // subscription not expired
                };
            } else if (type === 'free') {
                whereClause.subscription_ends_at = {
                    [Op.or]: [
                        null,
                        {
                            [Op.lt]: new Date()
                        } // expired or never subscribed
                    ]
                };
            }

            return await User.findAll({ where: whereClause });
        } catch (error) {
            console.error(chalk.red('Error fetching active users:'), error);
            throw error;
        }
    }

    async upgradeUser(userId, paymentData) {
        try {
            const user = await User.findOne({
                where: { telegram_id: userId }
            });

            if (!user) {
                throw new Error('User not found');
            }

            await user.update({
                last_payment_at: new Date(),
                subscription_ends_at: paymentData.expires_at
            });

            return user;
        } catch (error) {
            console.error(chalk.red('Error upgrading user:'), error);
            throw error;
        }
    }

    async checkAndUpdateExpiredSubscriptions() {
        try {
            const now = new Date();
            const expiredUsers = await User.findAll({
                where: {
                    subscription_ends_at: {
                        [Op.lt]: now,
                        [Op.ne]: null
                    }
                }
            });

            for (const user of expiredUsers) {
                await user.update({
                    subscription_ends_at: null
                });
                console.log(chalk.yellow(`User ${user.telegram_id} subscription expired`));
            }

            return expiredUsers.length;
        } catch (error) {
            console.error(chalk.red('Error checking expired subscriptions:'), error);
            throw error;
        }
    }

    async getUser(telegramId) {
        try {
            return await User.findOne({
                where: { telegram_id: telegramId }
            });
        } catch (error) {
            console.error(chalk.red('Error fetching user:'), error);
            throw error;
        }
    }

    async getUserByUsername(username) {
        try {
            return await User.findOne({
                where: { username: username }
            });
        } catch (error) {
            console.error(chalk.red('Error fetching user:'), error);
            throw error;
        }
    }
}

const userController = new UserController();
export default userController;