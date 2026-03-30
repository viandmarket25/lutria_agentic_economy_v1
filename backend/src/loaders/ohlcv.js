import chalk from 'chalk';
import { MetatraderTerminalUtils } from '../utils/forex-runner.js';
import SymbolController from '../store/controllers/controllers.symbol.js';
import OhlcvController from '../store/controllers/controllers.ohlcv.js';
import BotSymbols from '../stores/data/symbols.js';

class OhlcvLoader {
    constructor(options = {}) {
        this.metatraderUtils = null;
        this.timeframes = ["M1", "M5", "M15", "M30", "H1", "H4", "D1"];
        //this.symbols = BotSymbols.symbols.map(s => s.symbol);
        // "ETHUSD", "EURUSD", "GBPJPY"
        this.symbols = ["BTCUSD", "ETHUSD", "SOLUSD", "XAUUSD", "USDJPY", "GBPUSD", ];
        this.chunkSize = 1000;
        // Data availability periods for different timeframes (in years)
        this.dataAvailability = {
            "M1": 1, // 1 year for 1-minute data
            "M5": 1, // 1 year for 5-minute data
            "M15": 3, // 2 years for 15-minute data
            "M30": 3, // 2 years for 30-minute data
            "H1": 4, // 3 years for 1-hour data
            "H4": 6, // 5 years for 4-hour data
            "D1": 10 // 10 years for daily data
        };
        // Default start date is 5 years ago if not specified
        this.defaultStartDate = options.startDate || new Date();
        this.defaultStartDate.setFullYear(this.defaultStartDate.getFullYear() - 5);
        this.forceReload = options.forceReload || false;
    }

    async initialize() {
        console.log(chalk.blue('Initializing OHLCV Loader...'));
        this.metatraderUtils = new MetatraderTerminalUtils();
        await this.metatraderUtils.connect();
        console.log(chalk.green('✓ Connected to MetaTrader'));
    }

    formatDateForMT5(date) {
        return date.toISOString().slice(0, 19).replace('T', ' ');
    }

    getStartDateForTimeframe(timeframe) {
        const now = new Date();
        const availabilityYears = this.dataAvailability[timeframe] || 1;
        const startDate = new Date(now);
        startDate.setFullYear(now.getFullYear() - availabilityYears);
        return startDate;
    }

    async checkDataAvailability(symbol, timeframe, startDate, endDate) {
        try {
            const mt5historical = await this.metatraderUtils.fetchHistoricalData({
                    symbol: symbol,
                    timeframe: timeframe,
                },
                this.formatDateForMT5(startDate),
                this.formatDateForMT5(endDate)
            );

            return mt5historical && mt5historical.length > 0;
        } catch (error) {
            console.error(chalk.red(`Error checking data availability: ${error.message}`));
            return false;
        }
    }

    async findEarliestAvailableDate(symbol, timeframe, startDate, endDate) {
        // Binary search to find the earliest available date
        let left = new Date(startDate);
        let right = new Date(endDate);
        let earliestDate = null;

        while (left <= right) {
            const mid = new Date((left.getTime() + right.getTime()) / 2);
            const hasData = await this.checkDataAvailability(symbol, timeframe, mid, endDate);

            if (hasData) {
                earliestDate = mid;
                right = new Date(mid.getTime() - 86400000); // Move left by one day
            } else {
                left = new Date(mid.getTime() + 86400000); // Move right by one day
            }
        }

        return earliestDate;
    }

    async loadHistoricalData() {
        await this.initialize();

        console.log(chalk.blue('Data Availability Periods:'));
        Object.entries(this.dataAvailability).forEach(([tf, years]) => {
            console.log(chalk.blue(`${tf}: ${years} years`));
        });

        for (const symbol of this.symbols) {
            console.log(chalk.yellow(`\nProcessing ${symbol}...`));
            const symbolData = await SymbolController.getSymbolByName(symbol);

            if (!symbolData) {
                console.log(chalk.red(`Symbol ${symbol} not found in database, skipping...`));
                continue;
            }

            for (const timeframe of this.timeframes) {
                await this.processTimeframe(symbol, symbolData, timeframe);
            }
        }
    }

    async processTimeframe(symbol, symbolData, timeframe) {
        console.log(chalk.blue(`\nProcessing ${symbol} ${timeframe}...`));

        // Get the latest candle in our database
        const latestCandle = await OhlcvController.getLatestCandle(symbolData.id, timeframe);
        let startDate;

        if (this.forceReload) {
            startDate = new Date(this.defaultStartDate);
        } else {
            startDate = latestCandle ? new Date(latestCandle.timestamp) : new Date(this.defaultStartDate);
        }

        // Get the timeframe-specific start date
        const timeframeStartDate = this.getStartDateForTimeframe(timeframe);

        // If our start date is before the timeframe's available period, adjust it
        if (startDate < timeframeStartDate) {
            console.log(chalk.yellow(`Adjusting start date for ${timeframe} to ${timeframeStartDate.toISOString()} (data availability limit)`));
            startDate = new Date(timeframeStartDate);
        }

        const endDate = new Date();
        const fullSymbol = `${symbolData.name}${symbolData.suffix}`;

        // Find the earliest available date for this symbol and timeframe
        console.log(chalk.blue(`Finding earliest available data for ${symbol} ${timeframe}...`));
        const earliestDate = await this.findEarliestAvailableDate(fullSymbol, timeframe, startDate, endDate);

        if (!earliestDate) {
            console.log(chalk.red(`No data available for ${symbol} ${timeframe}`));
            return;
        }

        console.log(chalk.green(`Earliest available data: ${earliestDate.toISOString()}`));
        startDate = earliestDate;

        // Process in chunks
        while (startDate < endDate) {
            const chunkEndDate = new Date(startDate);
            chunkEndDate.setDate(chunkEndDate.getDate() + 30); // Process 30 days at a time

            if (chunkEndDate > endDate) {
                chunkEndDate.setTime(endDate.getTime());
            }

            console.log(chalk.gray(`Fetching ${symbol} ${timeframe} from ${startDate.toISOString()} to ${chunkEndDate.toISOString()}`));

            try {
                const mt5historical = await this.metatraderUtils.fetchHistoricalData({
                        symbol: fullSymbol,
                        timeframe: timeframe,
                    },
                    this.formatDateForMT5(startDate),
                    this.formatDateForMT5(chunkEndDate)
                );

                if (mt5historical && mt5historical.length > 0) {
                    const transformedData = mt5historical.map(candle => ({
                        symbol_id: symbolData.id,
                        timeframe: timeframe,
                        timestamp: new Date(candle.time),
                        open: parseFloat(candle.open),
                        high: parseFloat(candle.high),
                        low: parseFloat(candle.low),
                        close: parseFloat(candle.close),
                        volume: parseFloat(candle.tick_volume),
                        created_at: new Date(),
                        updated_at: new Date()
                    }));

                    await OhlcvController.addCandles(symbolData.id, timeframe, transformedData);
                    console.log(chalk.green(`✓ Loaded ${transformedData.length} candles`));
                } else {
                    console.log(chalk.yellow('No data available for this period'));
                }
            } catch (error) {
                console.error(chalk.red(`Error processing chunk: ${error.message}`));
                // Wait for 5 seconds before retrying
                await new Promise(resolve => setTimeout(resolve, 5000));
                continue;
            }

            // Move to next chunk
            startDate = new Date(chunkEndDate);
            startDate.setSeconds(startDate.getSeconds() + 1);

            // Add a small delay between chunks to avoid overwhelming the API
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}

// Create and run the loader with options
const loader = new OhlcvLoader({
    // Uncomment and modify these options as needed:
    // startDate: new Date('2015-01-01'), // Custom start date
    // forceReload: true, // Force reload all data from start date
});
loader.loadHistoricalData().catch(error => {
    console.error(chalk.red('Fatal error:'), error);
    process.exit(1);
});