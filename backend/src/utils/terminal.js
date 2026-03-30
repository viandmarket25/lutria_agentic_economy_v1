import { RestClientV5 } from 'bybit-api';
import chalk from 'chalk';
/**
 * 
 * when we backtest, we use data from mainnet  for candles, but when we
 * execute orders, in forward testing we first use testnet to test the orders
 * and then we use mainnet to execute the orders.
 * 
 * 
 * 
 */
class Terminal {
    constructor(apiKey, apiSecret, testnet = true) {
        this.client = new RestClientV5({
            key: apiKey,
            secret: apiSecret,
            testnet: testnet,
            recv_window: 5000
        });
        this.positions = new Map();
        this.orders = new Map();
    }

    async getPrice(symbol = 'BTCUSDT') {
        try {
            const response = await this.client.getTickers({
                category: 'linear',
                symbol
            });
            if (response.retCode === 0) {
                return parseFloat(response.result.list[0].lastPrice);
            }
            throw new Error(response.retMsg);
        } catch (e) {
            console.error(chalk.red(`Price Error: ${e.message}`));
            return null;
        }
    }

    async placeOrder(symbol, side, qty, type = 'Limit', price = null) {
        try {
            const order = await this.client.submitOrder({
                category: 'linear',
                symbol,
                side,
                orderType: type,
                qty,
                price: price || await this.getPrice(symbol),
                timeInForce: 'GoodTillCancel'
            });
            if (order.retCode === 0) {
                this.orders.set(order.result.orderId, order.result);
                return order.result;
            }
            throw new Error(order.retMsg);
        } catch (e) {
            console.error(chalk.red(`Order Error: ${e.message}`));
            return null;
        }
    }

    // unified
    async getAccountInfo() {
        try {
            console.log('Fetching account info...');
            const result = await this.client.getWalletBalance({
                accountType: 'UNIFIED',  // Keep this since CONTRACT is not allowed
                coin: 'USD'
            });
            if (result.retCode == 0) {
                const balance = result.result.list[0]
                const info = {
                    balance: balance.totalEquity,
                    equity: balance.totalEquity,
                    coins: {},
                }
                //console.log(balance.totalEquity, balance.coin )
                const coins = []
                for (let i = 0; i < balance.coin.length; i++) {
                    coins.push({
                        coin: balance.coin[i].coin,
                        balance: balance.coin[i].walletBalance,
                    })
                }
                info.coins = coins
                return {
                    info: info,
                    balance: parseFloat(info.balance || 0),
                    equity: parseFloat(info.equity || 0),
                    availableBalance: parseFloat(info.equity || 0),
                    unrealisedPnl: parseFloat(info.equity || 0)
                };
            } else {
                console.log(Object.keys(result))
            }

            console.log(`API Error: ${balance.retMsg || 'No balance data'}`);
        } catch (e) {
            //console.error(chalk.red(`Account Error: ${e.message}`));
            return {
                balance: 0,
                equity: 0,
                availableBalance: 0,
                unrealisedPnl: 0
            };
        }
    }


    async getCandles(symbol, interval, days) {
        let tc = this.tcx(days, interval) // (days * 24) * Number(intToMultiplier[interval]);
        let candleChunksIndex = []
        let fullLimit = (tc) - (tc % 1000)
        let fcount = fullLimit / 1000;
        for (let i = 0; i < fcount; i++) {
            candleChunksIndex.push(1000)
        }
        candleChunksIndex.push(tc % 1000)
        // :::::::::::::::::::::::::: now fetch ochlv data
        // candleChunksIndex.length
        let candlesEnd = Date.now();
        let candlesInline = []
        for (let i = 0; i < candleChunksIndex.length; i++) {
            const params = {
                category: 'inverse',
                symbol: symbol,
                interval: interval,
                limit: candleChunksIndex[i], // limit
                end: candlesEnd,
            };
            const response = await this.client.getKline(params);
            const candles = response.result.list;
            candles.reverse();
            candlesInline.push(candles)
            // change date of the ending
            candlesEnd = Number(candles[0][0])
        }
        // :::::: add candles together now  
        // ::::: candlesInline contains candles from new to old, we need to change to old to new
        const historical = []
        candlesInline.reverse();
        for (let i = 0; i < candlesInline.length; i++) {
            const batch = candlesInline[i];
            for (let j = 0; j < batch.length; j++) {
                historical.push(batch[j])
            }
        }
        const dhistorical = historical.map((candle) => {
            candle = {
                time: candle[0],
                open: parseFloat(candle[1]),
                high: parseFloat(candle[2]),
                low: parseFloat(candle[3]),
                close: parseFloat(candle[4]),
                bid: parseFloat(candle[4]),
                ask: parseFloat(candle[4]),
                volume: parseFloat(candle[5]),
            }
            return candle;
        })
        return dhistorical;
    }


    async getHistoricalData(symbol, interval = '15', limit = 1000, days) {
        try {
            const now = Date.now();
            let end = now; // Start fetching from the present time
            const startLimit = now - days * 24 * 60 * 60 * 1000; // Oldest time needed
            let allCandles = [];

            while (true) {
                const response = await this.client.getKline({
                    category: 'inverse',
                    symbol: symbol,
                    interval: interval,
                    limit: limit,
                    start: startLimit,
                    end: end, // Move backward
                });

                const candles = response.result.list;
                if (candles.length === 0) break; // Stop if no more data is returned

                allCandles.push(...candles);

                // Move `end` to the timestamp of the oldest candle fetched
                end = Number(candles[candles.length - 1][0]) - 1;

                // Stop if end is before the start limit or we've fetched enough data
                if (end < startLimit || allCandles.length >= days * 96) break;
            }

            // Sort candles by timestamp (ascending) to ensure correct order
            allCandles.sort((a, b) => Number(a[0]) - Number(b[0]));

            // Logging
            if (allCandles.length > 0) {
                const firstCandle = allCandles[0]; // Earliest candle (after sorting)
                const lastCandle = allCandles[allCandles.length - 1]; // Most recent candle

                this.ui?.log(`Fetching historical data...`, 'info');
                this.ui?.log(`Start: ${new Date(Number(firstCandle[0])).toLocaleString()}`, 'data');
                this.ui?.log(`End: ${new Date(Number(lastCandle[0])).toLocaleString()}`, 'data');
            }

            this.ui?.log(`Successfully fetched ${allCandles.length} candles`, 'success');

            return allCandles;

        } catch (error) {
            this.ui?.log(`Historical Data Error: ${error.message}`, 'error');
            return [];
        }
    }
    // Add to existing Terminal class
    async closePosition(symbol) {
        try {
            const position = await this.client.getPosition({
                category: 'linear',
                symbol
            });

            if (position.retCode === 0 && position.result.list[0].size !== '0') {
                const pos = position.result.list[0];
                const side = pos.side === 'Buy' ? 'Sell' : 'Buy';
                return await this.placeOrder(symbol, side, pos.size, 'Market');
            }
        } catch (e) {
            console.error(chalk.red(`Close Position Error: ${e.message}`));
            return null;
        }
    }


    tcx(days, interval) {
        if (Number(interval) && (Number(interval) < 721)) { // interval is number
            const exp = days * (60 * 24) / (Number(interval))
            return exp.toFixed();
        }
        if (interval == 'D') {
            const exp = days * (60 * 24) / (24 * 60)
            return exp.toFixed();
        }
        if (interval == 'M') {
            const exp = days * (60 * 24) / (60)
            return exp.toFixed();
        }
        if (interval == 'W') {
            const exp = days * (60 * 24) / ((24 * 7) * 60)
            return exp.toFixed();
        }
    }
}

export default Terminal;