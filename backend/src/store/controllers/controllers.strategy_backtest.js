import baseUrl from '../../../base-url.js';
import chalk from "chalk";
import { StrategyBacktest } from '../models/index.js';

class StrategyBacktestController {
    async createBacktest(backtestData) {
        try {
            return await StrategyBacktest.create(backtestData);
        } catch (error) {
            console.error(chalk.red('Error creating backtest:'), error);
            throw error;
        }
    }

    async getStrategyBacktests(strategyId) {
        try {
            const r = await StrategyBacktest.findAll({
                where: { strategy_id: strategyId },
                order: [['created_at', 'DESC']],
                raw: true,
            });
            //console.log(r)
            return r;
        } catch (error) {
            console.error(chalk.red('Error fetching backtests:'), error);
            throw error;
        }
    }

    async getBacktest(id) {
        try {
            return await StrategyBacktest.findByPk(id);
        } catch (error) {
            console.error(chalk.red('Error fetching backtest:'), error);
            throw error;
        }
    }
}

export default new StrategyBacktestController();
