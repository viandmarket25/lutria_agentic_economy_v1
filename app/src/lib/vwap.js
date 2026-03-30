class VWAP {
    constructor(containerRef, candlestickChart, candlestickSeries) {
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.timeScale = this.candlestickChart.timeScale();
        this.vwapSeries = null;
    }

    vwap(data, action = 'create') {
        try {
            if (action === 'create') {
                if (!this.vwapSeries) {
                    this.vwapSeries = this.candlestickChart.addLineSeries({
                        color: this.getVWAPColor(),
                        priceLineVisible: true,
                        lineWidth: 1.7,
                        title: 'vwap'
                    });
                }
                const vwapData = VWAP.calculateVWAP(data);
                if (vwapData && vwapData.length > 0) {
                    this.vwapSeries.setData(vwapData);
                }
            } else if (action === 'update' && this.vwapSeries) {
                const vwapValue = VWAP.calculateVWAPPoint(data, this.vwapSeries.data());
                if (vwapValue) {
                    this.vwapSeries.update(vwapValue);
                }
            }
        } catch (error) {
            console.error('Error in VWAP:', error);
        }
    }

    static calculateVWAP(data) {
        if (!Array.isArray(data) || data.length === 0) return [];
        let cumulativeVolume = 0;
        let cumulativePV = 0;
        return data.map(candle => {
            const typicalPrice = (candle.high + candle.low + candle.close) / 3;
            cumulativePV += typicalPrice * candle.volume;
            cumulativeVolume += candle.volume;
            return {
                time: typeof candle.time === 'number' ? candle.time : candle.time / 1000,
                value: cumulativeVolume ? cumulativePV / cumulativeVolume : typicalPrice
            };
        });
    }

    static calculateVWAPPoint(newCandle, prevVWAPData) {
        if (!newCandle || !prevVWAPData || prevVWAPData.length === 0) return null;
        let cumulativeVolume = 0;
        let cumulativePV = 0;
        for (const v of prevVWAPData) {
            cumulativeVolume += v.volume || 0;
            cumulativePV += (v.value || 0) * (v.volume || 0);
        }
        const typicalPrice = (newCandle.high + newCandle.low + newCandle.close) / 3;
        cumulativePV += typicalPrice * newCandle.volume;
        cumulativeVolume += newCandle.volume;
        return {
            time: typeof newCandle.time === 'number' ? newCandle.time : newCandle.time / 1000,
            value: cumulativeVolume ? cumulativePV / cumulativeVolume : typicalPrice
        };
    }

    getVWAPColor() {
        return '#57CC99'; // Dodger Blue
    }
}

export default VWAP; 