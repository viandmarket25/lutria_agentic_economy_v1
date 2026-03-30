

class EMA {
    constructor(containerRef, candlestickChart, candlestickSeries) {
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.timeScale = this.candlestickChart.timeScale();
        this.updateInterval = 20;
        this.emas = {};
    }

    ema(period, data, action = 'create') {
        try {
            // Initialize this.emas if it doesn't exist
            if (!this.emas) {
                this.emas = {};
            }
            const key = `ema${period}`;
            //console.log(`EMA ${period} action: ${action}`, data);
            if (action === 'create') {
                // Create new EMA series if it doesn't exist
                if (!this.emas[key]) {
                    //console.log(`Creating new EMA series for period ${period}`);
                    this.emas[key] = this.candlestickChart.addLineSeries({

                        color: this.getEMAColor(period),
                        priceLineVisible:true,
                        lineWidth: 1.42,
                        //title: `EMA ${period}`
                    });
                }
                // Calculate initial EMA data
                const emaData = this.calculateEMA(data, period);
                //console.log(`Calculated EMA data for period ${period}:`, emaData);
                if (emaData && emaData.length > 0) {
                    this.emas[key].setData(emaData);
                    //console.log(`Set initial EMA data for period ${period}`);
                }
            } else if (action === 'update' && this.emas[key]) {
                const emaValue = this.calculateEMAPoint(data, period);
                //console.log(`Calculated new EMA point for period ${period}:`, emaValue);
                if (emaValue) {
                    this.emas[key].update(emaValue);
                    //console.log(`Updated EMA ${period} with new value`);
                }
            }
        } catch (error) {
            console.error(`Error in EMA ${period}:`, error);
        }
    }

    calculateEMA(data, period) {
        if (!Array.isArray(data) || data.length < period) {
            console.log(`Insufficient data for EMA ${period}. Need ${period}, got ${data?.length}`);
            return [];
        }
        const multiplier = 2 / (period + 1);
        let ema = data.slice(0, period)
            .reduce((sum, candle) => sum + candle.close, 0) / period;
        return data.slice(period).map(candle => {
            ema = (candle.close - ema) * multiplier + ema;
            return {
                time: typeof candle.time === 'number' ? candle.time : candle.time / 1000,
                value: ema
            };
        });
    }

    calculateEMAPoint(newData, period) {
        const multiplier = 2 / (period + 1);
        const previousEMA = this.getPreviousEMA(period);
        if (previousEMA === null) {
            console.log(`No previous EMA value found for period ${period}`);
            return null;
        }
        return {
            time: typeof newData.time === 'number' ? newData.time : newData.time / 1000,
            value: (newData.close - previousEMA) * multiplier + previousEMA
        };
    }

    getPreviousEMA(period) {
        const key = `ema${period}`;
        if (!this.emas[key]) return null;
        const series = this.emas[key];
        const data = series.data();
        return data.length > 0 ? data[data.length - 1].value : null;
    }

    getEMAColor(period) {
        const colors = {
            5: '#4AD66D',  // pink
            7: '#FAA916',   // blue
            20: '#F27059',  // red
            50: '#FFD93D',  // yellow
            200: '#55DDE0'  // green
        };
        return colors[period] || '#999999';
    }



}

export default EMA;





