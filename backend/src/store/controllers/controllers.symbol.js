import chalk from "chalk";
import { Symbol } from '../models/index.js';

class SymbolController {
    async createSymbol(symbolData) {
        try {
            const existingSymbol = await Symbol.findOne({
                where: { name: symbolData.name },
                raw: true,
            });

            if (existingSymbol) {
               // throw new Error('Symbol already exists');
            }

            return await Symbol.create(symbolData);
        } catch (error) {
            console.error(chalk.red('Error creating symbol:'), error);
          //  throw error;
        }
    }

    async getAllSymbols(activeOnly = true) {
        try {
            const where = activeOnly ? { is_active: true } : {};
            return await Symbol.findAll({ where });
        } catch (error) {
            console.error(chalk.red('Error fetching symbols:'), error);
            throw error;
        }
    }

    async updateSymbol(id, updateData) {
        try {
            const symbol = await Symbol.findByPk(id);
            if (!symbol) {
                throw new Error('Symbol not found');
            }
            return await symbol.update(updateData);
        } catch (error) {
            console.error(chalk.red('Error updating symbol:'), error);
            throw error;
        }
    }

    async getSymbolByName(name) {
        try {
            return await Symbol.findOne({ where: { name } });
        } catch (error) {
            console.error(chalk.red('Error fetching symbol:'), error);
            throw error;
        }
    }
}

export default new SymbolController();
