import baseUrl from '../../base-url.js';
import dotenv from 'dotenv';
import { mode, env } from '../../mode.js';
let envProcess = dotenv.config({ path: baseUrl + env })
import userController from '../store/controllers/controllers.user.js';
// import OhlcvController from '../store/controllers/controllers.ohlcv.js';
// import SymbolController from '../store/controllers/controllers.symbol.js';
import strategyController from '../store/controllers/controllers.strategy.js';
// import backtestController from '../store/controllers/controllers.strategy_backtest.js';
// import tradeController from '../store/controllers/controllers.strategy_trade.js';
// import positionController from '../store/controllers/controllers.strategy_position.js';
// import strategyCodeController from '../store/controllers/controllers.strategy_code.js';
// import strategyLogController from '../store/controllers/controllers.strategy_log.js';
//import subscriptionController from '../store/controllers/controllers.subscription.js';
//import broadcastController from '../store/controllers/controllers.broadcast.js';

import BotSymbols from './data/symbols.js';
import chalk from 'chalk';

class AccountStore {
    constructor() {

    }
    getUser() {
        return new Promise(async(resolve) => {
            let user = await userController.getUserById(1);
            resolve(user);
        });
    }

    getUserByUsername(username) {
        return new Promise(async(resolve) => {
            let user = await userController.getUserByUsername(username);
            resolve(user);
        });
    }

    getStrategies() {

    }

    getUserStrategies() {
        return new Promise(async(resolve) => {
            console.time('xxx')
            let strategies = await strategyController.getUserStrategies(1);
            console.timeEnd('xxx')
            resolve(strategies);
        });
    }

    async createStrategy(strategyData) {
        return new Promise(async(resolve) => {
            let result = await strategyController.createStrategy(strategyData);
            resolve(result);
        });
    }
}

// Export a singleton instance
const accountStore = new AccountStore();
export default accountStore;