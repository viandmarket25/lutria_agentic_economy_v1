const StrategyCode = {
    code: `
        class TStrategy extends DefaultTStrategy {
            constructor(Client, config) {
                super(Client, config);
                // You can add custom config parameters specific to this strategy
                this.fastMA = config.fastMA || 5;
                this.slowMA = config.slowMA || 15;
            }

            async runCondition(price) {
                if (!this.initialized) return null;

                // Add current price to historical data
                this.historicalData.push({
                    time: price.time,
                    open: price.ask,
                    high: price.ask,
                    low: price.bid,
                    close: price.bid
                });

                // Keep only last 100 candles
                if (this.historicalData.length > 100) {
                    this.historicalData = this.historicalData.slice(-100);
                }

                // Calculate Simple Moving Averages (SMA)
                const fastSMA = this.calculateSMA(this.fastMA);
                const slowSMA = this.calculateSMA(this.slowMA);

                let signal = null;

                // Example condition for a Moving Average Crossover
                if (fastSMA > slowSMA) {
                    signal = {
                        type: 'ORDER_TYPE_BUY',
                        volume: this.config.minimumVolume,
                        sl: price.bid - (price.bid * 0.001), // Stop Loss
                        tp: price.bid + (price.bid * 0.002)  // Take Profit
                    };
                } else if (fastSMA < slowSMA) {
                    signal = {
                        type: 'ORDER_TYPE_SELL',
                        volume: this.config.minimumVolume,
                        sl: price.ask + (price.ask * 0.001), // Stop Loss
                        tp: price.ask - (price.ask * 0.002)  // Take Profit
                    };
                }

                if (signal) {
                    console.log('Signal Generated:', {
                        type: signal.type,
                        price: price.bid,
                        sl: signal.sl,
                        tp: signal.tp
                    });
                }

                return signal;
            }

            // Custom function to calculate SMA
            calculateSMA(period) {
                const closes = this.historicalData.slice(-period).map(data => data.close);
                const sum = closes.reduce((acc, close) => acc + close, 0);
                return sum / closes.length;
            }
        }

`
}

export default StrategyCode;