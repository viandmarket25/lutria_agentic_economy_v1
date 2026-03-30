export class PriceUtils {
    constructor(chart, candlestickSeries) {
        this.chart = chart;
        this.candlestickSeries = candlestickSeries;
    }

    timeToX(time) {
        const logical = this.chart.timeScale().timeToCoordinate(time);
        return logical;
    }

    priceToY(price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    }

    pixelToPrice(pixelDelta, ohlcv) {
        if (!ohlcv || ohlcv.length === 0) return 0;
        const currentPrice = ohlcv[ohlcv.length - 1].close;
        const y1 = this.priceToY(currentPrice);
        if (y1 === null || y1 === undefined) return 0;  

        const testPrice = currentPrice + 1;
        const y2 = this.priceToY(testPrice);
        if (y2 === null || y2 === undefined) return 0;

        const pricePerPixel = 1 / Math.abs(y2 - y1);
        return -pixelDelta * pricePerPixel;
    }
}