
class TradeFormat {
    constructor(history) {
        this.history = history;
    }

    _getTimeRange(period) {
        /**
         * Helper function to calculate the starting timestamp for a given period.
         */
        const now = new Date();
        switch (period) {
            case "1 Week":
                return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).getTime() / 1000;
            case "1 Month":
                return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).getTime() / 1000;
            case "3 Months":
                return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000).getTime() / 1000;
            case "1 Year":
                return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000).getTime() / 1000;
            case "All Time":
                return 0; // Earliest possible timestamp
            default:
                throw new Error("Invalid period specified.");
        }
    }

    filterByPeriod(period) {
        /**
         * Filters trade history based on the specified time period.
         */
        const startTime = this._getTimeRange(period);
        return this.history.filter(trade => trade.time_close >= startTime);
    }

    sortHistory(period, key, reverse = false) {
        const filteredHistory = this.filterByPeriod(period);
        if (!filteredHistory.length) {
            console.warn(`No trades found for the period: ${period}`);
            return []; // Return an empty array instead of throwing an error
        }
        const invalidEntries = filteredHistory.filter(trade => !(key in trade));
        if (invalidEntries.length > 0) {
            console.error('Invalid trades:', invalidEntries);
            throw new Error(`Invalid sort key: '${key}' - Some trades are missing this key.`);
        }
        return filteredHistory.sort((a, b) => {
            if (reverse) {
                return b[key] - a[key];
            } else {
                return a[key] - b[key];
            }
        });
    }

    calculateWinRate() {
        /**
         * Calculates the win rate of the trades.
         */
        const wins = this.history.filter(trade => trade.profit > 0).length;
        return (wins / this.history.length) * 100;
    }

    calculateAverageWin() {
        /**
         * Calculates the average profit of winning trades.
         */
        const winningTrades = this.history.filter(trade => trade.profit > 0);
        const totalWin = winningTrades.reduce((sum, trade) => sum + trade.profit, 0);
        return winningTrades.length > 0 ? totalWin / winningTrades.length : 0;
    }

    calculateAverageLoss() {
        /**
         * Calculates the average loss of losing trades.
         */
        const losingTrades = this.history.filter(trade => trade.profit < 0);
        const totalLoss = losingTrades.reduce((sum, trade) => sum + trade.profit, 0);
        return losingTrades.length > 0 ? totalLoss / losingTrades.length : 0;
    }

    calculateMaxDrawdown() {
        /**
         * Calculates the maximum drawdown from the trade history.
         */
        let peak = 0;
        let drawdown = 0;
        let maxDrawdown = 0;
        this.history.forEach(trade => {
            peak = Math.max(peak, trade.profit);
            drawdown = peak - trade.profit;
            maxDrawdown = Math.max(maxDrawdown, drawdown);
        });
        return maxDrawdown;
    }
}


export default TradeFormat;