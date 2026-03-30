import v8 from 'v8';
import chalk from 'chalk';
class MemoryMonitor {
    constructor() {
        this.lastHeapUsage = 0;
        this.warningThreshold = 0.85;
        this.criticalThreshold = 0.95;
    }

    getHeapStatistics() {
        const stats = v8.getHeapStatistics();
        const heapUsed = process.memoryUsage().heapUsed;
        const heapTotal = process.memoryUsage().heapTotal;
        const usage = {
            heapUsed: this.formatBytes(heapUsed),
            heapTotal: this.formatBytes(heapTotal),
            heapLimit: this.formatBytes(stats.heap_size_limit),
            usagePercentage: ((heapUsed / stats.heap_size_limit) * 100).toFixed(2)
        };
        const usageRatio = heapUsed / stats.heap_size_limit;
        this.lastHeapUsage = heapUsed;
        // Single line warning
        if (usageRatio > this.criticalThreshold) {
            console.warn(chalk.red.bold(`🚨 ${usage.usagePercentage}%`));
        } else if (usageRatio > this.warningThreshold) {
            console.warn(chalk.yellow.bold(`⚠️ ${usage.usagePercentage}%`));
        }

        return usage;
    }

    formatBytes(bytes) {
        return (bytes / 1024 / 1024).toFixed(2) + 'MB';
    }

    startMonitoring(interval = 10000) {
        setInterval(() => {
            const stats = this.getHeapStatistics();
            const bar = this.getUsageIndicator(stats.usagePercentage);
            console.log(
                chalk.blue('') + 
                chalk.cyan(`${stats.heapUsed}/${stats.heapTotal} `) + 
                chalk.gray(`(${stats.heapLimit} max) `) + 
                bar
            );
        }, interval);
    }

    getUsageIndicator(percentage) {
        const usageNum = parseFloat(percentage);
        const barWidth = 20;
        const filledWidth = Math.round((usageNum / 100) * barWidth);
        const emptyWidth = barWidth - filledWidth;
        let color = chalk.green;
        if (usageNum > this.warningThreshold * 100) color = chalk.yellow;
        if (usageNum > this.criticalThreshold * 100) color = chalk.red;
        const bar = color('█'.repeat(filledWidth)) + chalk.gray('░'.repeat(emptyWidth));
        return `${bar} ${color(percentage + '%')}`;
    }
}

export default new MemoryMonitor();
