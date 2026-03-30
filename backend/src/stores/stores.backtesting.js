import baseUrl from '../../base-url.js';
import dotenv from 'dotenv';
import { mode, env } from '../../mode.js';
let envProcess = dotenv.config({ path: baseUrl + env });

import OhlcvController from '../store/controllers/controllers.ohlcv.js';
import SymbolController from '../store/controllers/controllers.symbol.js';
import StrategyCodeController from '../store/controllers/controllers.strategy_code.js';
import StrategyController from '../store/controllers/controllers.strategy.js';
import StrategyBacktestController from '../store/controllers/controllers.strategy_backtest.js';
import BotSymbols from './data/symbols.js';
import chalk from 'chalk';

/**
    IF THERE IS CONNECTION PROBLEM, THEN I CHECK NETWORK


 **/

class BacktestingStore {
    constructor() {

        this.LOAD_BACKTEST_DATA = false;
        this.metatraderUtils = null;
        this.OHLCV_TIMEFRAMES = [
            //"M15", "M5", "M1", "M30", "H4", "H1"
            "M1", "M5", "M15", "M30", "H1", "H4", "D1"
        ]
        this.OHLCV_SYMBOLS = [
                "BTCUSD", "XAUUSD", "USDJPY", "GBPUSD", "ETHUSD", "EURUSD", "GBPJPY"
            ]
            // Initialize controllers

        if (this.LOAD_BACKTEST_DATA) {
            (async() => {
                // this.metatraderUtils = new MetatraderTerminalUtils();
                // this.metatraderUtils.connect()
                this.loadSymbols()
                setTimeout(async() => {
                    // delay is needed for connection
                    backtestingStore.loadAllHistoricalData()
                }, 3000)
            })()
        }

    }

    async xloadAllHistoricalData() {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setFullYear(endDate.getFullYear() - 2);
        // Ensure we're not getting future data
        if (endDate > new Date()) {
            endDate = new Date();
        }
        for (const symbol of this.OHLCV_SYMBOLS) {
            for (const timeframe of this.OHLCV_TIMEFRAMES) {
                console.log(chalk.blue(`Loading ${symbol} ${timeframe} data...`));
                await this.loadOhlcv(symbol, timeframe, startDate, endDate);
            }
        }
    }

    async loadAllHistoricalData() {
        const now = new Date();
        const endDate = new Date();
        const startDate = new Date();
        startDate.setFullYear(endDate.getFullYear() - 5);

        if (endDate > now) {
            endDate.setTime(now.getTime());
        }

        for (const symbol of this.OHLCV_SYMBOLS) {
            for (const timeframe of this.OHLCV_TIMEFRAMES) {
                console.log(chalk.blue(`Loading ${symbol} ${timeframe} data year-by-year...`));

                let currentStart = new Date(startDate);

                while (currentStart < endDate) {
                    let currentEnd = new Date(currentStart);
                    currentEnd.setFullYear(currentEnd.getFullYear() + 1);

                    if (currentEnd > endDate) {
                        currentEnd = new Date(endDate);
                    }

                    console.log(chalk.green(`Fetching ${symbol} ${timeframe} from ${currentStart.toISOString()} to ${currentEnd.toISOString()}`));
                    await this.loadOhlcv(symbol, timeframe, currentStart, currentEnd);

                    // Move to next chunk
                    currentStart = new Date(currentEnd);
                    currentStart.setSeconds(currentStart.getSeconds() + 1);
                }
            }
        }
    }

    async loadOhlcv(symbol, timeframe, startDate, endDate) {
        try {
            // Format dates for MT5
            const mt5StartDate = this.formatDateForMT5(startDate);
            const mt5EndDate = this.formatDateForMT5(endDate);

            const symbolData = await SymbolController.getSymbolByName(symbol);
            const mt5historical = await this.metatraderUtils.fetchHistoricalData({
                    symbol: `${symbolData.name}${symbolData.suffix}`,
                    timeframe: timeframe,
                },
                mt5StartDate,
                mt5EndDate
            );

            if (mt5historical && mt5historical.length > 0) {
                //const symbolData = await SymbolController.getSymbolByName(symbol);
                console.log('Symbol data:', symbolData); // Debug log

                if (!symbolData) {
                    console.error(chalk.red(`Symbol ${symbol} not found in database`));
                    return;
                }

                // Transform and validate the data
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
                    updated_at: new Date() // Add this field
                }));

                console.log('First candle sample:', transformedData[0]); // Debug log

                await OhlcvController.addCandles(symbolData.id, timeframe, transformedData);
                console.log(chalk.green(`Successfully loaded ${transformedData.length} candles for ${symbol} ${timeframe}`));
            }
        } catch (error) {
            console.error(chalk.red(`Error loading data for ${symbol} ${timeframe}:`), error.message);
            console.error(error.stack); // Print full stack trace
        }
    }

    formatDateForMT5(date) {
        const d = new Date(date);
        return d.toISOString().slice(0, 19).replace('T', ' ');
    }

    async loadSymbols() {
        for (const symbol of BotSymbols.symbols) {
            console.log(chalk.red(`${ symbol.symbol }\n`))
            const result = await SymbolController.createSymbol({
                name: symbol.symbol,
                prefix: '',
                suffix: 'm',
                digits: 5,
                description: symbol.description,
                is_active: true,
                created_at: new Date(),
                updated_at: new Date()
            })
        }
    }

    async getHistoricalData(symbol, timeframe, startDate, endDate, limit = 1000) {
        try {
            const symbolData = await SymbolController.getSymbolByName(symbol);
            if (!symbolData) {
                throw new Error(`Symbol ${symbol} not found`);
            }

            console.log('<< >>>', symbol, timeframe)
                // solves for different exchanges providers [  crypto, mt5 ]
            const timeframeMaps = {
                'M1': '1m',
                'M5': '5m',
                'M15': '15m',
                'H1': '1h',
                'H4': '4h',

            }
            if (typeof timeframeMaps[timeframe] !== 'undefined') {
                timeframe = timeframeMaps[timeframe];
            }
            const candles = await OhlcvController.getCandles(
                symbolData.id,
                timeframe,
                startDate,
                endDate,
                limit
            );

            console.log(chalk.green(`Retrieved ${candles.length} candles for ${symbol} ${timeframe}`));
            return candles;
        } catch (error) {
            console.error(chalk.red(`Error getting historical data for ${symbol} ${timeframe}:`), error);
            throw error;
        }
    }

    async getLatestData(symbol, timeframe) {
        try {
            const symbolData = await SymbolController.getSymbolByName(symbol);
            if (!symbolData) {
                throw new Error(`Symbol ${symbol} not found`);
            }

            const candle = await OhlcvController.getLatestCandle(symbolData.id, timeframe);
            return candle;
        } catch (error) {
            console.error(chalk.red(`Error getting latest data for ${symbol} ${timeframe}:`), error);
            throw error;
        }
    }

    async commitCode(data) {
        console.log(chalk.red('Commit code:', JSON.stringify(data)))
        const version = await StrategyCodeController.addVersion(data);
        return version;
    }

    async saveCode(id, code) {
        // update code 
        console.log(chalk.red('save code:', code))
        const saved = await StrategyController.saveCode(id, code);
        return saved;
    }


    async deleteStrategy(id) {
        console.log(chalk.red('Delete strategy:', JSON.stringify(id)))
        const deleted = await StrategyController.deleteStrategy(id);
        return deleted;
    }

    async deleteCodeVersion(id) {
        console.log(chalk.red('Delete code version:', JSON.stringify(id)))
        const deleted = StrategyCodeController.deleteVersion(id);
        return deleted;
    }

    async saveBacktest(data) {
        console.log(chalk.red('Save backtest:', JSON.stringify(data).substring(0, 50)))
        const saved = StrategyBacktestController.createBacktest(data);
        return saved;
    }


}

// Export a singleton instance
const backtestingStore = new BacktestingStore();

export default backtestingStore;