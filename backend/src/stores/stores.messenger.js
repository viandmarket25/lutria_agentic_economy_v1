import baseUrl from '../../base-url.js';
import userController from '../store/controllers/controllers.user.js';
import subscriptionController from '../store/controllers/controllers.subscription.js';
import broadcastController from '../store/controllers/controllers.broadcast.js';
import chalk from 'chalk';

class MessengerStore {
    constructor() {
        // Initialize controllers
        this.userController = userController;
        this.subscriptionController = subscriptionController;
        this.broadcastController = broadcastController;
    }

    // User methods
    async createUser(userData) {
        try {
            return await this.userController.createUser(userData);
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error creating user:'), error);
            throw error;
        }
    }

    async getActiveUsers() {
        try {
            return await this.userController.getAllActiveUsers();
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error getting active users:'), error);
            throw error;
        }
    }

    // Subscription methods
    async upgradeUser(userId, paymentData) {
        try {
            await this.userController.upgradeUser(userId, paymentData);
            await this.subscriptionController.createSubscription({
                user_id: userId,
                ...paymentData
            });
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error upgrading user:'), error);
            throw error;
        }
    }

    async checkExpiredSubscriptions() {
        try {
            await this.userController.checkAndUpdateExpiredSubscriptions();
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error checking expired subscriptions:'), error);
            throw error;
        }
    }

    // Broadcast methods
    async createBroadcast(broadcastData) {
        try {
            return await this.broadcastController.createBroadcast(broadcastData);
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error creating broadcast:'), error);
            throw error;
        }
    }

    async updateBroadcastStatus(broadcastId, status, stats) {
        try {
            await this.broadcastController.updateBroadcastStatus(broadcastId, status, stats);
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error updating broadcast status:'), error);
            throw error;
        }
    }

    async getUserSubscriptions(userId) {
        try {
            return await this.subscriptionController.getUserSubscriptions(userId);
        } catch (error) {
            console.error(chalk.red('MessengerStore - Error getting user subscriptions:'), error);
            throw error;
        }
    }
}

// Export a singleton instance
const messengerStore = new MessengerStore();
export default messengerStore;