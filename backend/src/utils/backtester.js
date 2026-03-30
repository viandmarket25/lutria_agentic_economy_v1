import fs from "fs";
import store from "./store.js";
import { publish } from "./bull.producer.js";
import BacktestingStore from '../stores/stores.backtesting.js';
import { _applyFees, _applySlippage, _pnl } from './utils.perps.js'

class Backtester {
    constructor(strategy, historicalData, config = {}) {
        this.strategy = strategy;
        this.historicalData = historicalData;
        this.config = {
            initialBalance: config.initialBalance || 100000,
            commission: config.commission || 0.0,
            spread: config.spread || 0.02,
            lots: config.lots || 0.01,
            maxOpenTrades: config.maxOpenTrades || 5,
            maxDrawdown: config.maxDrawdown || 3, // Default max drawdown is 30%
            maxLosingStreak: config.maxLosingStreak || 3, // Default max losing streak is 5
            pauseTime: config.pauseTime || 180,
            // 4 days 5,760 1,440 1 day, 2,880 2 days
            maxTimeWinning: 5400, // || config.maxTimeWinning || 6880, // 300 [5hrs (300/60 mins)]   Default max time for winning positions in minutes (24 hours)
            maxTimeLosing: 5400, // || config.maxTimeLosing || 9900, // 600 Default max time for losing positions in minutes (48 hours)
            ...config,
        };

        this.provider = {
            exchange: 'Raydium dex',
            fees: {
                perps: {
                    // drift main 0.0350, ✅ 0.03610
                    // drift ( btc, eth ) promotion
                    // 0.001 aden 0.009 raydium 0.025,  woofi pro 0.061, dydx 0.05
                    taker: 0.03511,
                    maker: 0.010
                },
                spot: {
                    // drift main 0.0350
                    // drift ( btc, eth ) promotion
                    // 0.001 aden 0.009 raydium 0.025,  woofi pro 0.061, dydx 0.05
                    taker: 0.01110,
                    maker: 0.010
                },
            },
            slippage: {
                value: 0.008,
                max: 0.008,
                min: 0.0005,
                // orderly stops at 0.003, hyperliquid gets to 0.007, bybit 0.004

            }
        }

        // Core tracking variables
        this.balance = this.config.initialBalance;
        this.equity = this.config.initialBalance;
        this.openPositions = [];
        this.closedTrades = [];
        this.maxBalance = this.balance;
        this.currentDrawdown = 0;
        this.maxDrawdown = 0;
        this.losingStreak = 0;
        this.pauseUntil = null;

        // Statistics
        this.stats = {
            totalTrades: 0,
            winningTrades: 0,
            losingTrades: 0,
            totalProfit: 0,
            totalLoss: 0,
            largestWin: 0,
            largestLoss: 0,
            consecutiveWins: 0,
            consecutiveLosses: 0,
            maxConsecutiveWins: 0,
            maxConsecutiveLosses: 0,
        };
        this.tradeLog = [];
        this.store = store;
        this.pendingOrders = []; // Add pending orders array
        this.totalFees = 0;
        this.totalSlippage = 0;
        this.highestSlippage = 0;
    }

    async run(topic, SYSTEM_TOPIC) {
        try {
            console.log('‼️????????', this.balance)
                // Publish backtest start event
            console.log("run", topic);
            //console.time("tx");
            publish(
                JSON.stringify({
                    signalType: "backtest_status",
                    topic: topic,
                    data: {
                        status: "started",
                        initialBalance: this.balance,
                        candleCount: this.historicalData.length,
                    },
                }),
                SYSTEM_TOPIC
            );
            // :::::::::::::::::::::::::::::::::::::::
            this.currentCandle = 0;
            let signalsGenerated = 0;
            const updateInterval = 100;
            let lastPrice = null;
            const prices = [];
            console.log("backtest config: ", this.config);
            // ::::::::::::::::::::::::::::::::::::::::
            //console.log(this.historicalData)
            /*
                const jsonString = JSON.stringify(this.historicalData, null, 2);
                // Save to a file
                fs.writeFileSync('backtest-btc-data.json', jsonString, 'utf8');
                this.historicalData = JSON.parse(fs.readFileSync('backtest-btc-data(bots).json','utf8'))
                */
            // && i<500
            for (let i = 0; i < this.historicalData.length; i++) {
                // console.log( '????????',this.balance )
                const candle = this.historicalData[i];
                // Create current price object
                const currentPrice = {
                    time: parseInt(candle.time),
                    open: parseFloat(candle.open),
                    high: parseFloat(candle.high),
                    low: parseFloat(candle.low),
                    close: parseFloat(candle.close),
                    bid: parseFloat(candle.close - this.config.spread / 2),
                    ask: parseFloat(candle.close + this.config.spread / 2),
                    volume: parseFloat(candle.volume),
                };
                lastPrice = currentPrice;
                prices.push(currentPrice);

                // Check pending orders first
                this.checkPendingOrders(currentPrice);

                // Then check and close positions if necessary
                this.checkPositions(currentPrice);

                // Get new signals from strategy
                // ::::::::::::: publish price ticks
                //publish( JSON.stringify( { topic:topic, signalType:'price-ticks', data:currentPrice }), 'price-ticks' );

                let signal = null;
                try {
                    signal = await this.strategy.OnTick(currentPrice);
                } catch (error) {
                    console.log('error \n', error)
                };
                // pass account ... 
                this.strategy.setAccount({
                    balance: this.balance,
                    initialBalance: this.initialBalance,
                });
                //console.log('are we pausing signals ', this.shouldPause(currentPrice.time) )
                // && this.shouldPause(currentPrice.time) == false
                if (signal) {
                    // Open new position
                    //this.openPosition(signal, currentPrice);
                    // Check and close positions based on time limits
                    if (this.balance < signal.volume) return null;
                    //console.log( '===>',this.balance < signal.volume , this.balance, signal  )

                    this.checkPositionTimes(currentPrice);
                    if (this.shouldPause(currentPrice.time) !== true) {
                        //console.log('🔻 order', ' loosing:', this.shouldPause(currentPrice.time) )
                        if (this.isLastOpenPositionInProfit(currentPrice)) {
                            // console.log(' we can open a new trade [ +, #no position] ')
                            if (this.openPositions.length < this.config.maxOpenTrades) {
                                signalsGenerated++;
                                // save to backtest logs
                                //console?.log(`\nSignal #${signalsGenerated} generated at ${new Date(currentPrice.time).toLocaleString()}`, 'info');
                                this.openPosition(signal, currentPrice);
                            } else {
                                console.log(
                                    `Max open trades limit reached (${this.config.maxOpenTrades}). No new trades opened.`
                                );
                            }
                        } else {
                            // console.log('😡 paused, loosing position')
                        }
                    } else {
                        //console.log('🤯 paused')
                    }

                    // ?:::::::::::::publish signal
                    //setTimeout( async()=>{
                    //await publish( JSON.stringify( { topic:topic, signalType:'ea-signals', data: { signal:signal , price:currentPrice }}), 'ea-signals' );
                    //},1000)
                }
                if (this.shouldPause(currentPrice.time)) {
                    //console.log("loosing streak damn 😡 ",)
                }

                this.updatePositions(lastPrice);
                //if (i % 100 == 0) {
                if (this.onProgress) {
                    const progress = {
                        balance: this.balance,
                        netProfit: this.stats.totalProfit - this.stats.totalLoss,
                        winRate:
                            ((this.stats.winningTrades / this.stats.totalTrades) * 100).toFixed(
                                2
                            ) + "%",
                        totalTrades: this.stats.totalTrades,
                        winningTrades: this.stats.winningTrades,
                        losingTrades: this.stats.losingTrades,
                        percentComplete: (
                            (this.currentCandle / this.historicalData.length) *
                            100
                        ).toFixed(1),
                    };
                    this.onProgress(progress);
                }
                // }
                // ::::::::::::::::::::::::::::::::
                // Update equity and drawdown
                this.updateEquity(currentPrice);
                if (this.currentDrawdown * 100 > this.config.maxDrawdown) {
                    //console.log(`Max drawdown exceeded (${this.config.maxDrawdown}%). Stopping backtest.`);
                    this.closeAllPositions(currentPrice.time);
                    break; // Stop the backtest
                }
                // Log progress every 10%
                if (i % Math.floor(this.historicalData.length / 10) === 0) {
                    console.log(
                        `Progress: ${Math.round((i / this.historicalData.length) * 100)}%`
                    );
                }
            }
            // ::::::::: publish final results
            // this.printResults();
            // this.saveTradeLog();

            // Publish final backtest results
            const results = this.getResults();

            for (let i = 0; i < this.strategy.logs.length; i++) {
                this.tradeLog.push(this.strategy.logs[i]);
            }

            //console.log( 'tradelog:>>', this.tradeLog )

            // console.timeEnd("tx");
            // save backtest
            const backtestData = {
                strategy_id: Number(this.strategy.id),
                start_date: this.config.startDate,
                end_date: this.config.endDate,
                logs: JSON.stringify(this.tradeLog),
                candles: JSON.stringify(this.historicalData),
                history: JSON.stringify(this.closedTrades),
                config: JSON.stringify(this.config),
                statement: JSON.stringify(results),
            };
            console.log(backtestData.statement)
            BacktestingStore.saveBacktest(backtestData);
            // console.log(this.tradeLog)
            console.log(`points: ${this.strategy.drawings.points.length}  zones: ${this.strategy.drawings.zones.length}`)
            publish(
                JSON.stringify({
                    signalType: "data:backtest/run",
                    topic: topic,
                    data: {
                        //logs: JSON.stringify( this.tradeLog ),
                        symbol: this.strategy.config.symbol,
                        timeframe: this.strategy.config.timeframe,
                        candles: this.historicalData,
                        finalBalance: this.balance,
                        history: this.closedTrades,
                        statement: this.getResults(),
                        logs: this.tradeLog,
                        config: this.config,
                        drawings: this.strategy.drawings,
                        signalsGenerated,
                    },
                }),
                SYSTEM_TOPIC
            );
            return results;
        } catch (error) {
            console.log('error \n', error)
        }
    }

    shouldPause(currentTime) {
        if (this.pauseUntil && currentTime < this.pauseUntil) {
            return true;
        }
        return false;
    }

    async openPosition(signal, price) {
        if (signal.type.includes("LIMIT") || signal.type.includes("STOP")) {
            return this.createPendingOrder(signal, price);
        }

        //console.log(signal)
        // Log trade entry

        //console.log(price)
        // Publish trade open event
        /*
            publish(JSON.stringify({
                signalType: 'trade_opened',
                topic: 'messageQueue',
                data: {
                    type: signal.type,
                    price: price.close,
                    stopLoss: signal.sl,
                    takeProfit: signal.tp,
                    volume: signal.volume,
                    time: price.time
                }
            }), 'messageQueue');
            */
        const riskPercent = 100; // 2% risk per trade
        const riskAmount = this.balance * riskPercent;
        const pipValue = 1; // 0.0001;
        const pipRisk = Math.abs(
            signal.type === "ORDER_TYPE_BUY" ?
            (price.ask - signal.sl) / pipValue :
            (signal.sl - price.bid) / pipValue
        );

        // Calculate position size based on risk
        const calculatedVolume = riskAmount / (pipRisk * 10); // 10 USD per pip for 1.0 lot
        //signal.volume = Math.min(calculatedVolume, this.config.maximumVolume || 1.0);

        // Validate the risk
        const riskValidation = await this.validateRisk(signal, price);
        // :::::::: this part checks the risk and returns if it's not valid, it tries to use appropriate volume
        if (!riskValidation.valid) {
            //return;
        }
        // ::::::::::: get price from price ticks
        const position = {
            uiType: signal.type === "ORDER_TYPE_BUY" ? price.ask : price.bid,
            type: signal.type,
            openPrice: signal.type === "ORDER_TYPE_BUY" ? price.ask : price.bid,
            stopLoss: signal.sl,
            takeProfit: signal.tp,
            volume: signal.volume,
            openTime: price.time,
            marketSession: signal.marketSession || "default",
        };
        this.openPositions.push(position);
        this.updatePositions(price);
        // Log the trade
        this.logTrade({
            type: "OPEN",
            position: position,
        });
    }


    async closePosition(position, closePrice, closeTime) {
        const { pairGroup, contractSize } = this.getContractSize(
            this.config.symbol
        );
        let profit;
        //console.log(pairGroup);
        //console.log(this.config.spread, position.volume, contractSize);
        // Calculate hold time using candle timestamps
        const holdTimeMinutes = Math.round(
            (closeTime - position.openTime) / (60 * 1000)
        );
        const holdTimeStr =
            holdTimeMinutes < 60 ?
            `${holdTimeMinutes} minutes` :
            `${Math.floor(holdTimeMinutes / 60)}h ${holdTimeMinutes % 60}m`;
        // apply fee to profit
        // eth 0.017, sol 0.011, 0.003
        // if(!this.balance){
        //   console.log('>>>> ',this.balance, Number(this.balance))
        //   return
        // }

        // apply any fees
        // const feeApplied = _applyFees(
        //   position.volume,
        //   this.provider.fees.perps.taker,
        //   position.openPrice,
        //   closePrice,
        //   profit,
        //   20
        // );



        const feeApplied = _pnl({
            balance: 100, // usdc
            exchange: 'Drift',
            entry: position.openPrice,
            exit: closePrice,
            size: position.volume, // usdc
            leverage: 1.0,
            coin: 'SOL',
            fee: this.provider.fees.perps.taker,
        })

        console.log('feeApplied ==>', feeApplied)
        this.totalFees += feeApplied.actualFee;
        const slippageApplied = {
            profitWithSlippage: feeApplied.netPnl,
            actualSlippage: 0
        }
        console.log('slippageApplied ==>', slippageApplied)
            // _applySlippage(feeApplied.netPnl, this.highestSlippage);
        this.totalSlippage += slippageApplied.actualSlippage;

        profit = slippageApplied.profitWithSlippage;
        // Update balance and statistics

        console.log(`>> this.balance ${this.balance} - ${feeApplied.netPnl} `)
        this.balance += profit;
        console.log(` this.balance ${this.balance} - ${feeApplied.netPnl} <<`)
        this.updateStats(profit);
        // Store closed trade information
        const trade = {
            duration: holdTimeStr,
            type: position.type,
            openPrice: position.openPrice,
            closePrice: closePrice,
            stopLoss: position.stopLoss,
            takeProfit: position.takeProfit,
            volume: position.volume,
            openTime: position.openTime,
            closeTime: closeTime,
            marketSession: position.marketSession,
            profit: profit,
            exitReason: closePrice === position.takeProfit ?
                "TP" : closePrice === position.stopLoss ?
                "SL" : "TIME",
        };
        this.closedTrades.push(trade);
        this.updatePositions({ close: closePrice });
        this.manageLoosingStreak(profit, closeTime);
        /*
            // Log the trade
            this.logTrade({
                type: 'CLOSE',
                trade: trade
            });
            */
        // ::::::::::::::::::::::::::::::::::::::::::::::
        await this.store.addTrade({
            position,
            closePrice,
            closeTime,
            profit,
        });

        await this.store.updateStatement({
            totalTrades: this.stats.totalTrades,
            winningTrades: this.stats.winningTrades,
            losingTrades: this.stats.losingTrades,
            winRate: (this.stats.winningTrades / this.stats.totalTrades) * 100,
            profitFactor: this.stats.totalProfit / (this.stats.totalLoss || 1),
        });
    }

    createPendingOrder(signal, price) {
        const pendingOrder = {
            type: signal.type,
            openPrice: signal.price, // The price at which the order should be triggered
            stopLoss: signal.sl,
            takeProfit: signal.tp,
            volume: signal.volume,
            createdTime: price.time,
            marketSession: signal.marketSession || "default",
            expiryTime: signal.expiryTime || price.time + 24 * 60 * 60 * 1000, // Default 24h expiry
        };
        this.pendingOrders.push(pendingOrder);
        this.logTrade({
            type: "PENDING",
            order: pendingOrder,
        });
    }

    checkPendingOrders(price) {
        for (let i = this.pendingOrders.length - 1; i >= 0; i--) {
            const order = this.pendingOrders[i];

            // Check if order has expired
            if (price.time > order.expiryTime) {
                this.pendingOrders.splice(i, 1);
                continue;
            }

            let shouldTrigger = false;

            switch (order.type) {
                case "ORDER_TYPE_BUY_LIMIT":
                    shouldTrigger = price.low <= order.openPrice;
                    break;
                case "ORDER_TYPE_SELL_LIMIT":
                    shouldTrigger = price.high >= order.openPrice;
                    break;
                case "ORDER_TYPE_BUY_STOP":
                    shouldTrigger = price.high >= order.openPrice;
                    break;
                case "ORDER_TYPE_SELL_STOP":
                    shouldTrigger = price.low <= order.openPrice;
                    break;
            }

            if (shouldTrigger) {
                // Convert to market order
                const marketOrder = {
                    type: order.type.includes("BUY") ?
                        "ORDER_TYPE_BUY" : "ORDER_TYPE_SELL",
                    sl: order.stopLoss,
                    tp: order.takeProfit,
                    volume: order.volume,
                    marketSession: order.marketSession || "default",
                };

                // Remove pending order and execute market order
                this.pendingOrders.splice(i, 1);
                this.openPosition(marketOrder, price);
            }
        }
    }

    async validateRisk(signal, price) {
        const positionValue = signal.volume * price.close * 100000;
        const potentialLoss =
            Math.abs(price.close - signal.sl) * signal.volume * 100000;
        return {
            valid: potentialLoss <= this.balance * 0.02, // 2% risk per trade
            strength: 1 - potentialLoss / (this.balance * 0.02),
            reason: potentialLoss > this.balance * 0.02 ? "Risk too high" : null,
        };
    }

    checkPositions(price) {
        for (let i = this.openPositions.length - 1; i >= 0; i--) {
            const position = this.openPositions[i];
            //console.log('position: ',position);
            let closePrice = null;
            let closed = false;

            if (position.type === "ORDER_TYPE_BUY") {
                // First check price movements within the candle
                if (price.high >= position.takeProfit) {
                    closePrice = position.takeProfit;
                    closed = true;
                } else if (price.low <= position.stopLoss) {
                    closePrice = position.stopLoss;
                    closed = true;
                }
                // Only then check current price if no movement triggered
                else if (!closed && price.bid <= position.stopLoss) {
                    closePrice = price.bid;
                    closed = true;
                }
            } else {
                // SELL position
                if (price.low <= position.takeProfit) {
                    closePrice = position.takeProfit;
                    closed = true;
                } else if (price.high >= position.stopLoss) {
                    closePrice = position.stopLoss;
                    closed = true;
                } else if (!closed && price.ask >= position.stopLoss) {
                    closePrice = price.ask;
                    closed = true;
                }
            }

            if (closed) {
                this.closePosition(position, closePrice, price.time);
                this.openPositions.splice(i, 1);
            }
        }
    }

    manageLoosingStreak(profit, closeTime) {
        if (profit < 0) {
            this.losingStreak++;
            if (this.losingStreak >= this.config.maxLosingStreak) {
                // if
                if (!this.pauseUntil) {
                    //console.log( ' first loss ')
                    this.pauseUntil = new Date(closeTime + this.config.pauseTime * 60000);
                    console.log(this.losingStreak, ' ]', profit, ` ] Losing streak reached. Pausing signal generation until ${this.pauseUntil}`);
                }
            }
        } else {
            this.losingStreak = 0;
            this.pauseUntil = null;
            console.log('🔥 trades resume ')
        }
    }

    isLastOpenPositionInProfit(currentPrice) {
        if (this.openPositions.length === 0) {
            return true; // No open positions, so we can open a new one
        }
        const lastPosition = this.openPositions[this.openPositions.length - 1];
        let profit;
        if (lastPosition.type === "ORDER_TYPE_BUY") {
            profit =
                (currentPrice.bid - lastPosition.openPrice) * lastPosition.volume * 10;
        } else {
            profit =
                (lastPosition.openPrice - currentPrice.ask) * lastPosition.volume * 10;
        }

        return profit > 0;
    }

    checkPositionTimes(currentPrice) {
        const currentTime = currentPrice.time;
        for (let i = this.openPositions.length - 1; i >= 0; i--) {
            const position = this.openPositions[i];
            const positionAge = (currentTime - position.openTime) / (60 * 1000); // Age in minutes

            let profit;
            if (position.type === "ORDER_TYPE_BUY") {
                profit = (currentPrice.bid - position.openPrice) * position.volume;
            } else {
                profit = (position.openPrice - currentPrice.ask) * position.volume;
            }

            if (profit > 0 && positionAge >= this.config.maxTimeWinning) {
                this.closePosition(
                    position,
                    position.type === "ORDER_TYPE_BUY" ?
                    currentPrice.bid :
                    currentPrice.ask,
                    currentTime
                );
                this.openPositions.splice(i, 1);
            } else if (profit <= 0 && positionAge >= this.config.maxTimeLosing) {
                this.closePosition(
                    position,
                    position.type === "ORDER_TYPE_BUY" ?
                    currentPrice.bid :
                    currentPrice.ask,
                    currentTime
                );
                this.openPositions.splice(i, 1);
            }
        }
    }

    updateStats(profit) {
        this.stats.totalTrades++;

        if (profit > 0) {
            this.stats.winningTrades++;
            this.stats.totalProfit += profit;
            this.stats.largestWin = Math.max(this.stats.largestWin, profit);
            this.stats.consecutiveWins++;
            this.stats.consecutiveLosses = 0;
        } else {
            this.stats.losingTrades++;
            this.stats.totalLoss += Math.abs(profit);
            this.stats.largestLoss = Math.min(this.stats.largestLoss, profit);
            this.stats.consecutiveLosses++;
            this.stats.consecutiveWins = 0;
        }

        this.stats.maxConsecutiveWins = Math.max(
            this.stats.maxConsecutiveWins,
            this.stats.consecutiveWins
        );
        this.stats.maxConsecutiveLosses = Math.max(
            this.stats.maxConsecutiveLosses,
            this.stats.consecutiveLosses
        );
    }

    async updatePositions(currentPrice) {
        // Update current prices and P/L for open positions
        this.openPositions.forEach((position) => {
            position.currentPrice = currentPrice.close;
        });
        // Send positions update to UI
        if (this.ui) {
            this.ui.updatePositions(this.openPositions);
            this.ui.updateTradeHistory(this.closedTrades);
            this.ui.render();
        }
        // :::::::::::::::::::::::::::::::::::::::::::::::::::
        await this.store.updatePositions(this.openPositions);
        await this.store.updateAccount({
            balance: this.balance,
            equity: this.equity,
            // margin: this.calculateMargin(),
            // freeMargin: this.equity - this.calculateMargin()
        });
    }

    getContractSize(symbol) {
        let pairGroup = null;
        let contractSize = 1; // this.config.symbol.toLowerCase().includes('xau')
        //  || 'paxg'
        if (symbol.toLowerCase().includes("xau")) {
            contractSize = 100; //gold
            pairGroup = "XAUUSD";
        } else if (symbol.toLowerCase().includes("sol")) {
            contractSize = 1; //bitcoin
            pairGroup = "BTCUSD";
        } else if (symbol.toLowerCase().includes("btc")) {
            contractSize = 1; //bitcoin
            pairGroup = "BTCUSD";
        } else if (symbol.toLowerCase().includes("paxg")) {
            contractSize = 1; //bitcoin
            pairGroup = "PAXGUSD";
        } else {
            contractSize = 100000; // forex
            pairGroup = "FOREX";
        }

        return { pairGroup, contractSize };
    }


    updateEquity(price) {
        let unrealizedPnL = 0;
        const { contractSize } = this.getContractSize(this.config.symbol);

        for (const position of this.openPositions) {
            if (position.type === "ORDER_TYPE_BUY") {
                unrealizedPnL += (price.bid - position.openPrice) * position.volume * contractSize;
            } else {
                unrealizedPnL += (position.openPrice - price.ask) * position.volume * contractSize;
            }
        }

        this.equity = this.balance + unrealizedPnL;

        // Initialize variables if needed
        if (this.initialBalance === undefined) this.initialBalance = this.balance;
        if (this.maxDrawdown === undefined) this.maxDrawdown = 0;

        // Drawdown based on realized balance
        const balanceDrawdown = Math.max(0, (this.initialBalance - this.balance) / this.initialBalance);

        // Track max drawdown to show in UI
        this.maxDrawdown = Math.max(this.maxDrawdown, balanceDrawdown);

        // Optional hard stop
        if (this.maxDrawdown >= 0.10) {
            // this.shutdownStrategy?.();
        }

        //console.log('📉 Max Drawdown:', this.maxDrawdown, '🔻 Current:', balanceDrawdown);
    }


    closeAllPositions(closeTime) {
        console.log(`Closing all positions due to max drawdown limit.`);
        for (let i = this.openPositions.length - 1; i >= 0; i--) {
            const position = this.openPositions[i];
            const closePrice =
                position.type === "ORDER_TYPE_BUY" ?
                position.openPrice - this.config.spread // For simplicity, closing at open price minus spread
                :
                position.openPrice + this.config.spread;

            this.closePosition(position, closePrice, closeTime);
        }
        this.openPositions = []; // Clear all positions
    }

    logTrade(trade) {
        if (this.strategy.CAN_LOG_TRADE) {
            this.tradeLog.push({
                ...trade,
                timestamp: new Date().toISOString(),
            });
        }
    }

    saveTradeLog() {
        const filename = `./journals/trade_log_${Date.now()}.json`;
        //fs.writeFileSync(filename, JSON.stringify(this.tradeLog, null, 2));
        console.log(`Trade log saved to ${filename}`);
    }

    getResults() {
        return {
            initialBalance: this.config.initialBalance,
            finalBalance: this.balance,
            netProfit: this.balance - this.config.initialBalance,
            totalTrades: this.stats.totalTrades,
            winningTrades: this.stats.winningTrades,
            losingTrades: this.stats.losingTrades,
            winRate: (this.stats.winningTrades / this.stats.totalTrades) * 100,
            profitFactor: this.stats.totalProfit / (this.stats.totalLoss || 1),
            maxDrawdown: this.maxDrawdown * 100,
            largestWin: this.stats.largestWin,
            largestLoss: this.stats.largestLoss,
            maxConsecutiveWins: `${this.stats.maxConsecutiveWins}`, // / ${this.stats.maxConsecutiveLosses}`,
            maxConsecutiveLosses: this.stats.maxConsecutiveLosses,
            fee: 0.06,
            totalFees: this.totalFees,
            exchange: `Orderly.network via Woofi Pro`,
            totalSlippage: this.totalSlippage,
            slippageMinimum: '0.0005',
            slippageMaximum: '0.01',
            highestSlippage: this.highestSlippage,
            //  drawings: this.drawings, // analysis drawings
        };
    }

    printResults() {
        const results = this.getResults();
        console.log("\n=== Backtest Results ===");
        console.log(`Initial Balance: $${results.initialBalance.toFixed(2)}`);
        console.log(`Final Balance: $${results.finalBalance.toFixed(2)}`);
        console.log(`Net Profit: $${results.netProfit.toFixed(2)}`);
        console.log(`Total Trades: ${results.totalTrades}`);
        console.log(`Winning Trades: ${results.winningTrades}`);
        console.log(`Losing Trades: ${results.losingTrades}`);
        console.log(`Win Rate: ${results.winRate.toFixed(2)}%`);
        console.log(`Profit Factor: ${results.profitFactor.toFixed(2)}`);
        console.log(`Max Drawdown: ${results.maxDrawdown.toFixed(2)}%`);
        console.log(`Largest Win: $${results.largestWin.toFixed(2)}`);
        console.log(`Largest Loss: $${results.largestLoss.toFixed(2)}`);
        console.log(
            `Max Consecutive Wins &  Losses: ${results.maxConsecutiveWins}-${results.maxConsecutiveLosses}`
        );
        console.log(`Max Consecutive Losses: ${results.maxConsecutiveLosses}`);
        console.log("========================\n");
    }
}

export default Backtester;