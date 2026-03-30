import baseUrl from '../../../base-url.js';
import chalk from "chalk";
import { StrategyHistory } from '../models/index.js';

class StrategyHistoryController {
    async addHistory(historyData) {
        try {
            return await StrategyHistory.create(historyData);
        } catch (error) {
            console.error(chalk.red('Error adding history:'), error);
            throw error;
        }
    }

    async getStrategyHistory(strategyId, limit = 100) {
        try {
            return await StrategyHistory.findAll({
                where: { strategy_id: strategyId },
                limit,
                order: [['created_at', 'DESC']],
                raw: true,
            });
        } catch (error) {
            console.error(chalk.red('Error fetching strategy history:'), error);
            throw error;
        }
    }

    async getStrategyPerformance(strategyId) {
        try {
            return await StrategyHistory.findOne({
                where: { strategy_id: strategyId },
                attributes: [
                    [sequelize.fn('SUM', sequelize.col('pnl')), 'total_pnl'],
                    [sequelize.fn('MAX', sequelize.col('drawdown')), 'max_drawdown']
                ]
            });
        } catch (error) {
            console.error(chalk.red('Error fetching strategy performance:'), error);
            throw error;
        }
    }
}

export default new StrategyHistoryController();