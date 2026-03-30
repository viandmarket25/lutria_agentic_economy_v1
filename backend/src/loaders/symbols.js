import chalk from 'chalk';
import SymbolController from '../store/controllers/controllers.symbol.js';
import BotSymbols from '../stores/data/symbols.js';

class SymbolLoader {
    constructor() {
        this.symbols = BotSymbols.symbols;
    }

    async loadSymbols() {
        console.log(chalk.blue('Starting symbol loading process...'));
        console.log(chalk.blue(`Found ${this.symbols.length} symbols to process`));

        let successCount = 0;
        let errorCount = 0;
        let skippedCount = 0;

        for (const symbol of this.symbols) {
            try {
                // Check if symbol already exists
                const existingSymbol = await SymbolController.getSymbolByName(symbol.symbol);
                
                if (existingSymbol) {
                    console.log(chalk.yellow(`Symbol ${symbol.symbol} already exists, skipping...`));
                    skippedCount++;
                    continue;
                }

                console.log(chalk.blue(`Processing symbol: ${symbol.symbol}`));
                
                const symbolData = {
                    name: symbol.symbol,
                    prefix: '',
                    suffix: 'm',  // Default suffix for MetaTrader
                    digits: 5,    // Default digits for forex pairs
                    description: symbol.description || `${symbol.symbol} trading pair`,
                    is_active: true,
                    created_at: new Date(),
                    updated_at: new Date()
                };

                const result = await SymbolController.createSymbol(symbolData);
                
                if (result) {
                    console.log(chalk.green(`✓ Successfully added ${symbol.symbol}`));
                    successCount++;
                } else {
                    console.log(chalk.red(`✗ Failed to add ${symbol.symbol}`));
                    errorCount++;
                }

            } catch (error) {
                console.error(chalk.red(`Error processing ${symbol.symbol}:`), error.message);
                errorCount++;
            }

            // Add a small delay between operations
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        // Print summary
        console.log(chalk.blue('\nSymbol Loading Summary:'));
        console.log(chalk.green(`✓ Successfully added: ${successCount}`));
        console.log(chalk.yellow(`⚠ Skipped (already exist): ${skippedCount}`));
        console.log(chalk.red(`✗ Errors: ${errorCount}`));
    }

    async updateExistingSymbols() {
        console.log(chalk.blue('Starting symbol update process...'));
        
        let updatedCount = 0;
        let errorCount = 0;

        for (const symbol of this.symbols) {
            try {
                const existingSymbol = await SymbolController.getSymbolByName(symbol.symbol);
                
                if (!existingSymbol) {
                    console.log(chalk.yellow(`Symbol ${symbol.symbol} not found, skipping update...`));
                    continue;
                }

                const updateData = {
                    description: symbol.description || `${symbol.symbol} trading pair`,
                    is_active: true,
                    updated_at: new Date()
                };

                const result = await SymbolController.updateSymbol(existingSymbol.id, updateData);
                
                if (result) {
                    console.log(chalk.green(`✓ Successfully updated ${symbol.symbol}`));
                    updatedCount++;
                } else {
                    console.log(chalk.red(`✗ Failed to update ${symbol.symbol}`));
                    errorCount++;
                }

            } catch (error) {
                console.error(chalk.red(`Error updating ${symbol.symbol}:`), error.message);
                errorCount++;
            }

            // Add a small delay between operations
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        // Print summary
        console.log(chalk.blue('\nSymbol Update Summary:'));
        console.log(chalk.green(`✓ Successfully updated: ${updatedCount}`));
        console.log(chalk.red(`✗ Errors: ${errorCount}`));
    }
}

// Create and run the loader
const loader = new SymbolLoader();

// Choose which operation to run
const operation = process.argv[2] || 'load';

if (operation === 'update') {
    loader.updateExistingSymbols().catch(error => {
        console.error(chalk.red('Fatal error:'), error);
        process.exit(1);
    });
} else {
    loader.loadSymbols().catch(error => {
        console.error(chalk.red('Fatal error:'), error);
        process.exit(1);
    });
} 