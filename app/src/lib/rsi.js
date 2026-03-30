class RSI {
    constructor(chart, pane) {
        this.chart = chart;
        this.pane = pane || 1;
        this.rsiSeries = null;
    }

    initialize() {
        // Add RSI as a line series to the specified pane
        this.rsiSeries = this.chart.addLineSeries({
            color: '#fca311',
            lineWidth: 1.6,
            title: 'RSI (14)',
            priceFormat: {
                type: 'custom',
                minMove: 0.01,
                formatter: (price) => `${price.toFixed(2)}`,
            },
            pane: this.pane
        });

        // Add reference levels
        this.addReferenceLevels();
    }

    addReferenceLevels() {
        // Overbought (70)
        const overbought = this.chart.addLineSeries({
            color: 'rgba(255, 82, 82, 0.5)',
            lineWidth: 1,
            lineStyle: 2,
            lastValueVisible: false,
            pane: this.pane
        });
        // Oversold (30)
        const oversold = this.chart.addLineSeries({
            color: 'rgba(76, 175, 80, 0.5)',
            lineWidth: 1,
            lineStyle: 2,
            lastValueVisible: false,
            pane: this.pane
        });
        const dataPoints = [
            { time: 0, value: 70 },
            { time: 999999999999, value: 70 }
        ];
        const dataPoints2 = [
            { time: 0, value: 30 },
            { time: 999999999999, value: 30 }
        ];
        overbought.setData(dataPoints);
        oversold.setData(dataPoints2);
    }

    calculateRSI(data, period = 14) {
        let gains = [];
        let losses = [];
        let rsiData = [];

        // Calculate price changes and separate gains and losses
        for (let i = 1; i < data.length; i++) {
            const change = data[i].close - data[i - 1].close;
            gains.push(change > 0 ? change : 0);
            losses.push(change < 0 ? -change : 0);
        }

        // Calculate initial average gain and loss
        let avgGain = gains.slice(0, period).reduce((a, b) => a + b) / period;
        let avgLoss = losses.slice(0, period).reduce((a, b) => a + b) / period;

        // Calculate RSI for each point
        for (let i = period; i < data.length; i++) {
            avgGain = (avgGain * (period - 1) + (gains[i - 1] || 0)) / period;
            avgLoss = (avgLoss * (period - 1) + (losses[i - 1] || 0)) / period;

            const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
            const rsi = 100 - (100 / (1 + rs));

            rsiData.push({
                time: typeof data[i].time === 'number' ? data[i].time : data[i].time / 1000,
                value: rsi
            });
        }

        return rsiData;
    }

    rsi(period, data, action = 'create') {
        try {
            if (action === 'create') {
                if (!this.rsiSeries) {
                    this.initialize();
                }
                const rsiData = this.calculateRSI(data, period);
                this.rsiSeries.setData(rsiData);
            } else if (action === 'update') {
                const rsiValue = this.calculateRSI(data.slice(-period-1), period).pop();
                if (rsiValue) {
                    this.rsiSeries.update(rsiValue);
                }
            }
        } catch (error) {
            console.error('Error in RSI calculation:', error);
        }
    }
}

export default RSI;
