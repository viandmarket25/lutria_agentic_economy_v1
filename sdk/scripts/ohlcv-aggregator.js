import chalk from "chalk";
import { Connection, PublicKey } from '@solana/web3.js';
import CONSTANTS from '../constants.js';

class OHLCVAggregator {
    constructor(connection, intervalMs = 60000) { // Default 1 minute intervals
        this.connection = connection;
        this.intervalMs = intervalMs;
        this.ohlcvData = new Map(); // Map<marketId, OHLCV[]>
        this.priceAlerts = new Map(); // Map<marketId, Alert[]>
        this.isRunning = false;
        this.intervalId = null;
        
        // Initialize for SOL/USDC market (marketId: 1)
        this.initializeMarket(1);
    }

    initializeMarket(marketId) {
        this.ohlcvData.set(marketId, []);
        this.priceAlerts.set(marketId, []);
    }

    // Add trade data to OHLCV aggregation
    addTrade(marketId, price, volume, timestamp) {
        if (!this.ohlcvData.has(marketId)) {
            this.initializeMarket(marketId);
        }

        const currentTime = timestamp || Date.now();
        const intervalStart = Math.floor(currentTime / this.intervalMs) * this.intervalMs;
        
        let marketData = this.ohlcvData.get(marketId);
        let currentCandle = marketData[marketData.length - 1];
        
        // Create new candle if needed
        if (!currentCandle || currentCandle.timestamp !== intervalStart) {
            currentCandle = {
                timestamp: intervalStart,
                open: price,
                high: price,
                low: price,
                close: price,
                volume: volume,
                tradeCount: 1
            };
            marketData.push(currentCandle);
            
            // Keep only last 1000 candles to prevent memory issues
            if (marketData.length > 1000) {
                marketData.shift();
            }
            
            console.log(chalk.cyan(`📊 New OHLCV candle for market ${marketId}: ${new Date(intervalStart).toISOString()}`));
            
            // Check price alerts on new candle close
            this.checkPriceAlerts(marketId, currentCandle);
        } else {
            // Update existing candle
            currentCandle.high = Math.max(currentCandle.high, price);
            currentCandle.low = Math.min(currentCandle.low, price);
            currentCandle.close = price;
            currentCandle.volume += volume;
            currentCandle.tradeCount++;
        }
        
        this.ohlcvData.set(marketId, marketData);
        
        return currentCandle;
    }

    // Add price alert for agent
    addPriceAlert(marketId, price, condition, agentId, action, amount) {
        if (!this.priceAlerts.has(marketId)) {
            this.initializeMarket(marketId);
        }
        
        const alert = {
            id: Date.now(),
            marketId,
            price,
            condition, // 'above', 'below', 'equals'
            agentId,
            action, // 'buy', 'sell', 'buyClose'
            amount,
            triggered: false,
            createdAt: Date.now()
        };
        
        const alerts = this.priceAlerts.get(marketId);
        alerts.push(alert);
        
        console.log(chalk.yellow(`🔔 Price alert set for agent ${agentId}: ${action} when SOL ${condition} $${price}`));
        
        return alert.id;
    }

    // Remove price alert
    removePriceAlert(marketId, alertId) {
        if (!this.priceAlerts.has(marketId)) return false;
        
        const alerts = this.priceAlerts.get(marketId);
        const index = alerts.findIndex(alert => alert.id === alertId);
        
        if (index !== -1) {
            alerts.splice(index, 1);
            console.log(chalk.yellow(`🔕 Price alert ${alertId} removed`));
            return true;
        }
        
        return false;
    }

    // Check if price triggers any alerts
    checkPriceAlerts(marketId, candle) {
        if (!this.priceAlerts.has(marketId)) return;
        
        const alerts = this.priceAlerts.get(marketId);
        const currentPrice = candle.close;
        
        for (const alert of alerts) {
            if (alert.triggered) continue;
            
            let shouldTrigger = false;
            
            switch (alert.condition) {
                case 'above':
                    shouldTrigger = currentPrice > alert.price;
                    break;
                case 'below':
                    shouldTrigger = currentPrice < alert.price;
                    break;
                case 'equals':
                    shouldTrigger = Math.abs(currentPrice - alert.price) < 0.01; // Small tolerance
                    break;
            }
            
            if (shouldTrigger) {
                alert.triggered = true;
                alert.triggeredAt = Date.now();
                alert.triggerPrice = currentPrice;
                
                console.log(chalk.green.bold(`🚨 PRICE ALERT TRIGGERED! Agent ${alert.agentId}: ${alert.action} at $${currentPrice}`));
                
                // Emit event for agent to handle
                this.emit('priceAlertTriggered', alert);
            }
        }
    }

    // Get latest OHLCV data
    getLatestOHLCV(marketId, count = 100) {
        if (!this.ohlcvData.has(marketId)) return [];
        
        const marketData = this.ohlcvData.get(marketId);
        return marketData.slice(-count);
    }

    // Get current price
    getCurrentPrice(marketId) {
        const marketData = this.ohlcvData.get(marketId);
        if (!marketData || marketData.length === 0) return null;
        
        return marketData[marketData.length - 1].close;
    }

    // Get price history for a period
    getPriceHistory(marketId, periodMs) {
        const cutoffTime = Date.now() - periodMs;
        const marketData = this.ohlcvData.get(marketId);
        
        if (!marketData) return [];
        
        return marketData.filter(candle => candle.timestamp >= cutoffTime);
    }

    // Start OHLCV aggregation
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        console.log(chalk.green(`📈 OHLCV Aggregator started with ${this.intervalMs}ms intervals`));
        
        // You can integrate this with state.pools.js trade data
        // For now, we'll simulate or wait for integration
    }

    // Stop OHLCV aggregation
    stop() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        
        console.log(chalk.yellow(`📉 OHLCV Aggregator stopped`));
    }

    // Event emitter placeholder
    on(event, callback) {
        if (!this.listeners) this.listeners = {};
        if (!this.listeners[event]) this.listeners[event] = [];
        this.listeners[event].push(callback);
    }

    emit(event, data) {
        if (!this.listeners || !this.listeners[event]) return;
        
        for (const callback of this.listeners[event]) {
            try {
                callback(data);
            } catch (error) {
                console.error(`Error in event listener for ${event}:`, error);
            }
        }
    }
}

export default OHLCVAggregator;