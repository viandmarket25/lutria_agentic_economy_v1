import chalk from 'chalk';
import baseUrl from '../base-url.js';
import dotenv from 'dotenv';
import { mode, env } from '../mode.js';
let envProcess = dotenv.config({ path: baseUrl + env });
import { Worker } from 'worker_threads';
import { publish } from './utils/bull.producer.js';
import Terminal from './utils/terminal.js';
import Backtester from './utils/backtester.js';
import { DefaultTStrategy, DefaultTStrategyConfig } from './strategies/default.js';
const backtestWorker = new Worker(baseUrl + '/src/utils/worker.backtester.js');
import { subscribe } from './utils/bull.subscriber.js';
import { validateCode } from './utils/validator.js'; // Validation module from earlier

// ========== agent intent backtester
import { StartSocketServer } from '../websocket/index.js'

const strategies = [

]

import backtestingStore from './stores/stores.backtesting.js';
// [backtest, forwardtest, live ]
const stage = 'forwardtest'

const ensureSafeStrategy = (strategyCode) => {
    try {
        const validation = validateCode(strategyCode);
        if (!validation.isValid) {
            console.log(`Invalid strategy, Reason: ${validation.reason}`);
            return null;
        }
        return strategyCode;
    } catch (error) {
        return null;
    }
}

class TradingBot {
    constructor(config = {}) {
        this.metatraderUtils = null // new MetatraderTerminalUtils();
        const apiKey = stage == 'backtest' ? envProcess.parsed.BYBIT_API_KEY : stage == 'forwardtest' ? envProcess.parsed.TEST_BYBIT_API_KEY : envProcess.parsed.BYBIT_API_KEY;
        const apiSecret = stage == 'backtest' ? envProcess.parsed.BYBIT_API_SECRET : stage == 'forwardtest' ? envProcess.parsed.TEST_BYBIT_API_SECRET : envProcess.parsed.BYBIT_API_SECRET;
        this.apiKey = apiKey;
        this.apiSecret = apiSecret;
        this.isTestnet = stage === 'backtest' || stage === 'forwardtest';
        this.utils = new Terminal(apiKey, apiSecret, stage == 'forwardtest' ? true : false);
        this.config = config;
        this.prices = [];
        this.isBacktesting = config.mode === 'backtest';
        this.balance = config.balance || 100;
        this.initialBalance = config.initialBalance || 100;
        this.trades = [];
        this.backtestResults = {
            trades: [],
            totalPnL: 0,
            winningTrades: 0,
            losingTrades: 0,
            totalTrades: 0
        };
        if (typeof this.config.timeframe !== 'undefined' && typeof this.config.symbol !== 'undefined') {
            this.initializeStrategy();
        }
        // listen for backtests

    }

    initializeStrategy(code) {
        console.log('initializeStrategy using \n', code)
        const tStrategy = new Function(
            'DefaultTStrategy', `
                return (${code}); `)(DefaultTStrategy);
        if (typeof tStrategy !== 'function') {
            throw new Error('Strategy code did not return a valid class');
        }
        this.strategy = new tStrategy(this.utils, this.config);
    }

    async startPriceUpdates() {
        setInterval(async() => {
            const price = await this.utils.getPrice(this.config.symbol);
            this.prices.push(price);
            if (this.prices.length > 100) this.prices.shift();
            this.ui.updateChart(this.prices);
            this.ui.render();
        }, 500);
    }

    async run(config = {}) {
        // subscribe to backtest requests
        subscribe(backtestWorker, 'FOREX_BACKTESTER', async(data) => {

                console.log(chalk.red(`FOREX_BACKTESTER\n`), data)
                const config = JSON.parse(data.data.data.config)
                    // set config
                this.config = config;
                console.log('config', config);
                this.initializeStrategy(data.data.data.code);
                //config.startDate = new Date(config.startDate);
                //config.endDate = new Date(config.endDate);
                console.log('\nbacktesting\n')
                const _historical = await backtestingStore.
                getHistoricalData(config.symbol, config.timeframe, config.startDate, config.endDate, 10000)

                let historical = _historical.map(candle => {
                    return {
                        ...candle,
                        time: new Date(candle.time).getTime().toString(), // Convert ISO string to Unix timestamp
                        bid: candle.close, // Add bid price
                        ask: candle.close, // Add ask price
                        volume: candle.tick_volume, // Use tick_volume as volume
                    };
                });
                await this.strategy.initialize();
                this.strategy.id = data.data.data.strategy_id;
                if (!historical || historical.length === 0) {
                    console.log('No historical data available', 'error');
                    return;
                }
                const actualStart = parseInt(historical[0].time); // First candle timestamp
                const actualEnd = parseInt(historical[historical.length - 1].time); // Last candle timestamp
                console.log('DefaultTStrategyConfig', DefaultTStrategyConfig)
                const backtester = new Backtester(
                    this.strategy,
                    historical,
                    this.config
                );
                console.log(`candles length >>> ${historical.length}`)
                backtester.ui = this.ui;
                let lastUpdate = Date.now();
                const updateInterval = 100;
                // this is updating, 
                const results = await backtester.run(data.topic, 'messageQueue');
                console.log('===> results.balance', results)
                    // results.balance = Number(results.balance)
                    // results.netProfit = Number(results.netProfit)
                    // when backtest result is available send to system messagenger
            })
            // subscribe to deployment requests
    }
}

// ========== run websocket server here also
StartSocketServer();

const bot = new TradingBot();
bot.run()


export { bot };