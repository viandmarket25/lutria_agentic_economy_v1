// store.js
import Redis from 'ioredis';
import EventEmitter from 'events';

class TradingStore extends EventEmitter {
    constructor() {
        super();
        this.redis = new Redis();
        this.keys = {
            logs: 'trading:logs',
            account: 'trading:account',
            positions: 'trading:positions',
            history: 'trading:history',
            statement: 'trading:statement',
            strategyState: 'trading:strategy:state',
            prices: 'trading:prices',
            signals: 'trading:signals',
            config: 'trading:config'
        };

        // In-memory cache
        this.cache = {
            logs: [],
            account: {},
            positions: [],
            history: [],
            statement: {},
            strategyState: {},
            prices: [],
            signals: [],
            config: {}
        };

        // Initialize store
        this.initialize();
    }

    async initialize() {
        try {
            // Clear existing data
            await this.redis.del(Object.values(this.keys));
            
            // Set initial state with default values
            await this.updateAccount({
                balance: 0,
                equity: 0,
                available: 0,
                usedMargin: 0,
                marginLevel: 0,
                dailyPnL: 0,
                totalPnL: 0,
                openPositions: 0,
                mode: 'Backtest',
                symbol: '-',
                timestamp: new Date().toISOString()
            });
    
            await this.updateStatement({
                totalTrades: 0,
                winningTrades: 0,
                losingTrades: 0,
                winRate: 0,
                profitFactor: 0,
                maxDrawdown: 0,
                sharpeRatio: 0,
                avgWin: 0,
                avgLoss: 0,
                largestWin: 0,
                largestLoss: 0,
                totalPnL: 0,
                buyTrades: 0,
                sellTrades: 0,
                timestamp: new Date().toISOString()
            });
    
            this.emit('initialized');
        } catch (error) {
            console.error('Store initialization error:', error);
            this.emit('error', error);
        }
    }

    // Account methods
    async updateAccount(accountData) {
        try {
            const data = { ...accountData, timestamp: new Date().toISOString() };
            await this.redis.set(this.keys.account, JSON.stringify(data));
            this.cache.account = data;
            this.emit('account:updated', data);
            return data;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getAccount() {
        try {
            const data = await this.redis.get(this.keys.account);
            return data ? JSON.parse(data) : this.cache.account;
        } catch (error) {
            this.emit('error', error);
            return this.cache.account;
        }
    }

    // Statement methods
    async updateStatement(statement) {
        try {
            const data = {
                ...statement,
                timestamp: new Date().toISOString()
            };
            await this.redis.set(this.keys.statement, JSON.stringify(data));
            this.cache.statement = data;
            this.emit('statement:updated', data);
            return data;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getStatement() {
        try {
            const data = await this.redis.get(this.keys.statement);
            return data ? JSON.parse(data) : this.cache.statement;
        } catch (error) {
            this.emit('error', error);
            return this.cache.statement;
        }
    }

    // Positions methods
    async updatePositions(positions) {
        try {
            const data = {
                positions,
                timestamp: new Date().toISOString()
            };
            await this.redis.set(this.keys.positions, JSON.stringify(data));
            this.cache.positions = positions;
            this.emit('positions:updated', positions);
            return positions;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getPositions() {
        try {
            const data = await this.redis.get(this.keys.positions);
            return data ? JSON.parse(data).positions : this.cache.positions;
        } catch (error) {
            this.emit('error', error);
            return this.cache.positions;
        }
    }

    // Trade history methods
    async addTrade(trade) {
        try {
            const history = await this.getHistory();
            history.unshift({
                ...trade,
                timestamp: new Date().toISOString()
            });
            await this.redis.set(this.keys.history, JSON.stringify(history));
            this.cache.history = history;
            this.emit('history:updated', history);
            return history;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getHistory() {
        try {
            const data = await this.redis.get(this.keys.history);
            return data ? JSON.parse(data) : this.cache.history;
        } catch (error) {
            this.emit('error', error);
            return this.cache.history;
        }
    }

    // Logging methods
    async addLog(message, type = 'info') {
        try {
            const log = {
                timestamp: new Date().toISOString(),
                message,
                type
            };
            await this.redis.lpush(this.keys.logs, JSON.stringify(log));
            await this.redis.ltrim(this.keys.logs, 0, 999); // Keep last 1000 logs
            this.cache.logs.unshift(log);
            if (this.cache.logs.length > 1000) this.cache.logs.pop();
            this.emit('log:added', log);
            return log;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getLogs(limit = 100) {
        try {
            const logs = await this.redis.lrange(this.keys.logs, 0, limit - 1);
            return logs.map(log => JSON.parse(log));
        } catch (error) {
            this.emit('error', error);
            return this.cache.logs.slice(0, limit);
        }
    }

    // Price updates
    async updatePrice(price) {
        try {
            this.cache.prices.push(price);
            if (this.cache.prices.length > 1000) this.cache.prices.shift();
            await this.redis.set(this.keys.prices, JSON.stringify(this.cache.prices));
            this.emit('price:updated', price);
            return price;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    // Signal updates
    async addSignal(signal) {
        try {
            const signals = await this.getSignals();
            signals.unshift({
                ...signal,
                timestamp: new Date().toISOString()
            });
            await this.redis.set(this.keys.signals, JSON.stringify(signals));
            this.cache.signals = signals;
            this.emit('signal:added', signal);
            return signals;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getSignals() {
        try {
            const data = await this.redis.get(this.keys.signals);
            return data ? JSON.parse(data) : this.cache.signals;
        } catch (error) {
            this.emit('error', error);
            return this.cache.signals;
        }
    }

    // Config management
    async updateConfig(config) {
        try {
            await this.redis.set(this.keys.config, JSON.stringify(config));
            this.cache.config = config;
            this.emit('config:updated', config);
            return config;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    async getConfig() {
        try {
            const data = await this.redis.get(this.keys.config);
            return data ? JSON.parse(data) : this.cache.config;
        } catch (error) {
            this.emit('error', error);
            return this.cache.config;
        }
    }

    // Cleanup method
    async cleanup() {
        try {
            await this.redis.del(Object.values(this.keys));
            this.cache = {
                logs: [],
                account: {},
                positions: [],
                history: [],
                statement: {},
                strategyState: {},
                prices: [],
                signals: [],
                config: {}
            };
            this.emit('cleanup:completed');
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }
}

// Create singleton instance
const store = new TradingStore();

export default store;