export default class WeekMarker {
    constructor(container, chart, mainSeries) {
        this.container = container;
        this.chart = chart;
        this.mainSeries = mainSeries;
        this.weekLines = [];
    }

    addWeekLines(data) {
        this.clearLines();
        const weekStarts = this.findWeekStarts(data);
        
        weekStarts.forEach(timestamp => {
            // Find the opening price for this timestamp
            const candle = data.find(d => d.time === timestamp);
            if (!candle) return;

            const line = this.mainSeries.createPriceLine({
                price: candle.open,
                color: '#2962FF',
                lineWidth: 1,
                lineStyle: 2, // Dashed
                axisLabelVisible: true,
                title: `Week Start ${new Date(timestamp * 1000).toLocaleDateString()}`,
            });
            
            this.weekLines.push(line);
        });
    }

    findWeekStarts(data) {
        if (!data || !data.length) return [];
        
        // Sort data by time first
        const sortedData = [...data].sort((a, b) => a.time - b.time);
        
        return sortedData.reduce((weekStarts, candle) => {
            const date = new Date(candle.time * 1000);
            if (date.getDay() === 1) { // Monday
                weekStarts.push(candle.time);
            }
            return weekStarts;
        }, []);
    }

    clearLines() {
        this.weekLines.forEach(line => {
            if (line) line.remove();
        });
        this.weekLines = [];
    }
}
