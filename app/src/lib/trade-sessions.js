class TradingSessions {
    constructor(containerRef, candlestickChart) {
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.sessions = {};
        this.sessionColors = {
            asian: 'rgba(255, 235, 59, 0.15)',    // increased opacity
            london: 'rgba(76, 175, 80, 0.15)',
            newyork: 'rgba(33, 150, 243, 0.15)'
        };
        this.init();
    }

    init() {
        Object.keys(this.sessionColors).forEach(session => {
            this.sessions[session] = this.candlestickChart.addAreaSeries({
                topColor: this.sessionColors[session],
                bottomColor: this.sessionColors[session],
                lineColor: 'transparent',
                priceLineVisible: false,
                lastValueVisible: false,
                crosshairMarkerVisible: false,
                title: `${session.charAt(0).toUpperCase() + session.slice(1)} Session`
            });
        });
    }

    getSessionTimes() {
        const now = new Date();
        const isDST = this.isDaylightSavingTime(now);

        return {
            asian: {
                start: isDST ? 23 : 0,     // 23:00 UTC or 00:00 UTC
                end: isDST ? 8 : 9         // 08:00 UTC or 09:00 UTC
            },
            london: {
                start: isDST ? 7 : 8,      // 07:00 UTC or 08:00 UTC
                end: isDST ? 16 : 17       // 16:00 UTC or 17:00 UTC
            },
            newyork: {
                start: isDST ? 12 : 13,    // 12:00 UTC or 13:00 UTC
                end: isDST ? 21 : 22       // 21:00 UTC or 22:00 UTC
            }
        };
    }

    isDaylightSavingTime(date) {
        const jan = new Date(date.getFullYear(), 0, 1).getTimezoneOffset();
        const jul = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
        return Math.max(jan, jul) !== date.getTimezoneOffset();
    }

    updateSessions(data) {
        if (!data || data.length === 0) return;

        const sessionTimes = this.getSessionTimes();
        const priceRange = this.calculatePriceRange(data);
        
        Object.entries(sessionTimes).forEach(([session, times]) => {
            const sessionData = data.map(candle => {
                const date = new Date(candle.time * 1000);
                const hour = date.getUTCHours();
                const isInSession = times.start <= times.end ?
                    (hour >= times.start && hour < times.end) :
                    (hour >= times.start || hour < times.end);

                return {
                    time: candle.time,
                    // Use full price range when in session, otherwise use lowest price
                    high: isInSession ? priceRange.max : priceRange.min,
                    low: priceRange.min
                };
            });

            this.sessions[session].setData(sessionData);
        });
    }

    calculatePriceRange(data) {
        let max = -Infinity;
        let min = Infinity;
        
        data.forEach(candle => {
            max = Math.max(max, candle.high);
            min = Math.min(min, candle.low);
        });

        // Add some padding to the range
        const padding = (max - min) * 0.1;
        return {
            max: max + padding,
            min: min - padding
        };
    }
}

export default TradingSessions;
