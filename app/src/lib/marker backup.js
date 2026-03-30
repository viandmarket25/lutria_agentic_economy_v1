class Marker {
    constructor(containerRef, candlestickChart, candlestickSeries ) {
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.timeScale = this.candlestickChart.timeScale();
        this.updateInterval = 20;
    }
    addMarkers( data ) {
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
                    size: 2,
                    text: text,
                });
            } else {
                const text = `${markDates[i].id}`;
                markers.push({
                    time: markDates[i].time,
                    position: 'belowBar',
                    color: '#2196F3',
                    shape: 'arrowUp',
                    size: 2,
                    text: '',//text,
                });
            }
        }
        this.candlestickSeries.setMarkers(markers);
    }
}

export default Marker;