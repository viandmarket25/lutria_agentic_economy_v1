import baseUrl from '../../../base-url.js';
import chalk from "chalk";
import { StrategyCode } from '../models/index.js';

class StrategyCodeController {
    async addVersion(codeData) {
        try {
            const latestVersion = await StrategyCode.findOne({
                where: { strategy_id: codeData.strategy_id },
                order: [['version_number', 'DESC']]
            });
            const versionNumber = latestVersion ? latestVersion.version_number + 1 : 1;
            return await StrategyCode.create({
                ...codeData,
                version_number: versionNumber
            });
        } catch (error) {
            console.error(chalk.red('Error adding code version:'), error);
            throw error;
        }
    }

    async getVersionHistory(strategyId) {
        try {
            return await StrategyCode.findAll({
                where: { strategy_id: strategyId },
                order: [['version_number', 'DESC']],
                raw: true,
            });
        } catch (error) {
            console.error(chalk.red('Error fetching code history:'), error);
            throw error;
        }
    }

    async getVersion(strategyId, versionNumber) {
        try {
            return await StrategyCode.findOne({
                where: { 
                    strategy_id: strategyId,
                    version_number: versionNumber
                }
            });
        } catch (error) {
            console.error(chalk.red('Error fetching version:'), error);
            throw error;
        }
    }

     async deleteVersion(id) {
        try {
            //const strategy = await StrategyCode.findByPk(id);
            // if (!strategy) {
            //     throw new Error('Strategy not found');
            // }
            // Delete associated code history first
            await StrategyCode.destroy({
                where: { id: id }
            });
            // Delete the strategy
            //await strategy.destroy();
            return true;
        } catch (error) {
            console.error(chalk.red('Error deleting strategy:'), error);
            throw error;
        }
    }


}

export default new StrategyCodeController();
