class Marker {
    /*
{
    "duration": "100h 30m",
    "type": "buy",
    "openPrice": 2047.213,
    "closePrice": 2017.213,
    "stopLoss": 2017.213,
    "takeProfit": 2117.213,
    "volume": 0.03,
    "openTime": 1704321900000,
    "closeTime": 1704683700000,
    "profit": -89.94000000000005,
    "exitReason": "SL",
    "symbol": "XAUUSD",
    "signature": "",
    "price": 9,
    "amount": -89.94000000000005
}

*/

    constructor(containerRef, candlestickChart, candlestickSeries ) {
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.timeScale = this.candlestickChart.timeScale();
        this.updateInterval = 20;
    }
    transpileMarks( data ){
      const tradeEntries = [];
      for (let i = 0; i < data.length; i++) {
        const trade = data[i]
        const side = trade.type == 'ORDER_TYPE_BUY' ? 'BUY' : 'SELL'
        const entry = {
          id: `#${i.toLocaleString() + 1}`,
          time: trade.openTime / 1000,
          price: trade.openPrice,
          color: side == 'BUY' ? '#1cb454' : '#e11d48',
          text: side == 'BUY' ? 'BUY' : 'SELL',
          info: trade,
          type: side == 'BUY' ? 'BUY' : 'SELL',
        }
        const exit = {
          id: `#${i.toLocaleString() + 1} ${trade.profit > 0 ? `➡${trade.profit.toLocaleString()}` + '🏆' : `➡${trade.profit.toLocaleString()}` + '🐽'}`,
          time: trade.closeTime / 1000,
          price: trade.closePrice,
          color: side == 'SELL' ? '#1cb454' : '#e11d48',
          text: side == 'SELL' ? 'BUY' : 'SELL',
          info: trade,
          type: side == 'SELL' ? 'BUY' : 'SELL',
        }
        tradeEntries.push(entry)
        tradeEntries.push(exit)
      }
      const markerTrades = tradeEntries // this.BACKTEST_CHART_DATA.trades
        .sort((a, b) => a.time - b.time) // Sort trades by openTime
        .map((trade) => ({
          id: trade.id,
          time: trade.time,
          price: trade.price,
          color: trade.color,
          text: trade.text,
          info: trade,
          type: trade.type,
        }));
        return markerTrades;
    }
    addMarkers( data ) {
        data = this.transpileMarks( data )
        const markers = [
        ];
        const markDates = data;
        for (let i = 0; i < markDates.length; i++) {
            if (markDates[i].type === 'SELL') {
                const text = `${markDates[i].id}`;
                markers.push({
                    time: markDates[i].time,
                    position: 'aboveBar',
                    color: '#e91e63',
                    shape: 'arrowDown',
                    size: 1,
                    text: text,
                });
            } else {
                const text = `${markDates[i].id}`;
                markers.push({
                    time: markDates[i].time,
                    position: 'belowBar',
                    color: '#2196F3',
                    shape: 'arrowUp',
                    size: 1,
                    text: text,
                });
            }
        }
        this.candlestickSeries.setMarkers(markers);
    }
}

export default Marker;