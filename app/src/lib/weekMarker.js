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
        
        // Take only the last 3 weeks
        const lastThreeWeeks = weekStarts.slice(-3);
        
        lastThreeWeeks.forEach(timestamp => {
            // Find the opening price for this timestamp
            const candle = data.find(d => d.time === timestamp);
            if (!candle) return;

            // Calculate end time (3 days = 259200 seconds)
            const endTimestamp = timestamp + 259200;

            const line = this.mainSeries.createPriceLine({
                price: candle.open,
                color: '#2962FF',
                lineWidth: 1,
                lineStyle: 2, // Dashed
                axisLabelVisible: true,
                title: `Week Start ${new Date(timestamp * 1000).toLocaleDateString()}`,
                time: {
                    from: timestamp,
                    to: endTimestamp
                }
            });
            
            this.weekLines.push(line);
        });
    }

    findWeekStarts(data) {
        if (!data || !data.length) return [];
        
        // Sort data by time first and get unique timestamps
        const sortedData = [...new Map(data.map(item => [item.time, item])).values()]
            .sort((a, b) => a.time - b.time);
        
        const uniqueWeekStarts = new Set(); // Use Set to ensure uniqueness

        return sortedData.reduce((weekStarts, candle) => {
            const date = new Date(candle.time * 1000);
            const weekStart = this.getWeekStart(date);
            
            // Only add if we haven't seen this week start before
            if (date.getDay() === 1 && !uniqueWeekStarts.has(weekStart)) {
                uniqueWeekStarts.add(weekStart);
                weekStarts.push(candle.time);
            }
            return weekStarts;
        }, []);
    }

    getWeekStart(date) {
        // Get Monday 00:00:00 of the week
        return date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
    }

    clearLines() {
        this.weekLines.forEach(line => {
            if (line) line.remove();
        });
        this.weekLines = [];
    }
}
