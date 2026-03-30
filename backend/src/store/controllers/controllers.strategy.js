import baseUrl from '../../../base-url.js';
import chalk from "chalk";
import { Strategy, StrategyCode, StrategyBacktest } from '../models/index.js';
import CodeTemplate from './data/code.js';
import { sequelize } from '../../database/config.js';
import { QueryTypes } from 'sequelize';

class StrategyController {
    async createStrategy(strategyData) {
        try {
            // Set default values for required fields if not provided
            const strategy = await Strategy.create({
                ...strategyData,
                exchange_id: 1,
                code: CodeTemplate,
                auth: strategyData.auth || 'default',
                state: strategyData.state || '',
                active: strategyData.active || 0,
                deployed: strategyData.deployed || 0,
                config: JSON.stringify( strategyData.config ) || '{}'
            });
            if (strategyData.code) {
                await StrategyCode.create({
                    strategy_id: strategy.id,
                    version_number: 1,
                    code: strategyData.code,
                    change_description: 'Initial version'
                });
            }
            return strategy;
        } catch (error) {
            console.error(chalk.red('Error creating strategy:'), error);
            throw error;
        }
    }

    async getUserStrategies(userId) {
        try {
            const s = await Strategy.findAll({
                where: { user_id: userId },
                include: [
                    // { model: StrategyCode, as: 'code_history' },
                    // { model: StrategyBacktest, as: 'backtests' },
                    // { model: StrategyTrade, as: 'trades' },
                    // { model: StrategyPosition, as: 'positions' },
                    //{ model: StrategyLog, as: 'logs' }
                ],
                raw: true,
                // nest: true,
            });

            const strategies = await Promise.all(
                s.map(async (str) => {
                    return {
                        ...str,
                        code_history: await StrategyCode.findAll({
                            where: { strategy_id: str.id },
                            raw: true,
                        }),
                        backtests: await (async () => {
                            // exclude - candles, logs, 
                            const ss = await StrategyBacktest.findAll({
                                where: { strategy_id: str.id },
                                attributes: ['id', 'strategy_id', 'statement', 'config', 'start_date', 'end_date', 'updated_at', 'created_at'],
                                raw: true,
                            });
                            return ss.map((b) => ({
                                ...b,
                                logs: [],
                                candles: [],
                                historry: [],
                            })).reverse();
                        })(),

                    };
                })
            );
     
            return strategies;

        } catch (error) {
            console.error(chalk.red('Error fetching strategies:'), error);
            throw error;
        }
    }

    async getStrategy(strategyId) {
        try {
            return await Strategy.findAll({
                where: { id: strategyId },
                include: [
                    StrategyCode,
                    StrategyBacktest
                ],
            });
        } catch (error) {
            console.error(chalk.red('Error fetching strategies:'), error);
            throw error;
        }
    }

    async updateStrategy(id, updateData) {
        try {
            const strategy = await Strategy.findByPk(id);
            if (!strategy) {
                throw new Error('Strategy not found');
            }

            return await strategy.update(updateData);
        } catch (error) {
            console.error(chalk.red('Error updating strategy:'), error);
            throw error;
        }
    }

    async saveCode(id, code) {
        try {
            return await Strategy.update(
                { code: code.toString() },
                {
                    where: {
                        id: id,
                    }
                }
            );
        } catch (error) {
            console.error(chalk.red('Error updating strategy:'), error);
            throw error;
        }
    }

    async deleteStrategy(id) {
        try {
            const strategy = await Strategy.findByPk(id);
            if (!strategy) {
                throw new Error('Strategy not found');
            }
            // Delete associated code history first
            await StrategyCode.destroy({
                where: { strategy_id: id }
            });
            // Delete the strategy
            await strategy.destroy();
            return true;
        } catch (error) {
            console.error(chalk.red('Error deleting strategy:'), error);
            throw error;
        }
    }
}

export default new StrategyController();
