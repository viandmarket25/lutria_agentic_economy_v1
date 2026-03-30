<template>
    <div class=" px-3 py-2 w-full h-[140px]">
        
        <!-- Main Grid Layout -->
        <div class=" gap-x-2 divide-x grid grid-cols-6 gap-4 h-full">
            
            <!-- Key Metrics Section -->
            <div class=" px-2 border-theme-lux col-span-2 space-y-1.5">
                <div class="text-xs font-medium text-theme-primary mb-2">Key Metrics</div>
                <div class="space-y-1.5 text-[11px]">
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Total P&L</span>
                        <span class="font-medium" :class="totalPnL >= 0 ? 'text-green-500' : 'text-red-500'">
                            {{ formatCurrency(totalPnL) }}
                        </span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Daily P&L</span>
                        <span class="font-medium" :class="dailyPnL >= 0 ? 'text-green-500' : 'text-red-500'">
                            {{ formatCurrency(dailyPnL) }}
                        </span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Win Rate</span>
                        <span class="text-theme-primary">{{ winRate }}%</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Total Trades</span>
                        <span class="text-theme-primary">{{ totalTrades }}</span>
                    </div>
                </div>
            </div>

            <!-- Status & Risk Section -->
            <div class=" px-2 border-theme-lux col-span-2 space-y-1.5">
                <div class="text-xs font-medium text-theme-primary mb-2">Status & Risk</div>
                <div class="space-y-1.5 text-[11px]">
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Active Algos</span>
                        <span class="text-theme-primary flex items-center">
                            <span>{{ activeAlgos }}</span>
                            <div class="ml-1 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                        </span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Max Drawdown</span>
                        <span class="text-red-400">{{ maxDrawdown }}%</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Avg Trade</span>
                        <span class="text-theme-primary">{{ formatCurrency(avgTrade) }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-theme-tertiary">Sharpe Ratio</span>
                        <span class="text-theme-primary">{{ sharpeRatio }}</span>
                    </div>
                </div>
            </div>

            <!-- Top Performing Algorithms Section -->
            <div class=" px-2 border-theme-lux col-span-2 space-y-1.5">
                <div class="text-xs font-medium text-theme-primary mb-2">Top Performing Algorithms</div>
                
                <!-- Algorithm Performance List -->
                <div class="space-y-2">
                    <div v-for="(algo, index) in sortedTopPerformers.slice(0, 4)" :key="index" class="flex items-center justify-between">
                        <div class="flex items-center space-x-2">
                            <div :class="[
                                'w-1.5 h-1.5 rounded-full',
                                algo.status === 'running' ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
                            ]"></div>
                            <span class="text-[10px] text-theme-primary truncate max-w-[80px]">{{ algo.name }}</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-16 bg-theme-primary/10 rounded-full h-1 flex">
                                <div :class="getPerformanceBarClass(algo.performance, index)" 
                                     class="h-1 rounded-full"
                                     :style="`width: ${Math.min(Math.abs(algo.performance) * 4, 100)}%`"></div>
                            </div>
                            <span :class="[
                                'text-[10px] font-medium min-w-[30px] text-right',
                                algo.performance >= 0 ? 'text-green-400' : 'text-red-400'
                            ]">{{ formatPercentage(algo.performance) }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "AlgoPerformance",
    props: {
        algorithms: {
            type: Array,
            default: () => []
        }
    },
    data() {
        return {
            // Mock data - replace with real algorithm data
            totalPnL: 2847.65,
            dailyPnL: 156.23,
            winRate: 68.5,
            totalTrades: 342,
            activeAlgos: 4,
            maxDrawdown: -12.3,
            avgTrade: 8.32,
            sharpeRatio: 1.85,
            totalReturn: 28.4,
            performanceStatus: "Strong uptrend",
            lastUpdated: "2 min ago",
            
            topPerformers: [
                { name: "MA Cross Pro", performance: 15.4, status: "running" },
                { name: "RSI Scalper", performance: 12.7, status: "running" },
                { name: "Momentum", performance: 8.9, status: "running" },
                { name: "Grid Bot Alpha", performance: -3.2, status: "paused" }
            ],
            
            tradeActivity: [
                { pair: "BTCUSD", trades: 89 },
                { pair: "ETHUSD", trades: 67 },
                { pair: "SOLUSD", trades: 45 },
                { pair: "XRPUSD", trades: 23 }
            ],
            
            // Mock chart data points
            performanceData: [30, 32, 28, 35, 40, 38, 42, 45, 43, 48, 52, 50, 55, 58, 60]
        };
    },
    
    computed: {
        maxTrades() {
            return Math.max(...this.tradeActivity.map(item => item.trades));
        },
        
        sortedTopPerformers() {
            return [...this.topPerformers].sort((a, b) => b.performance - a.performance);
        },
        
        chartPoints() {
            const width = 200;
            const height = 60;
            const points = this.performanceData;
            const min = Math.min(...points);
            const max = Math.max(...points);
            const range = max - min || 1;
            
            return points.map((point, index) => {
                const x = (index / (points.length - 1)) * width;
                const y = height - ((point - min) / range) * height;
                return `${x},${y}`;
            }).join(' ');
        }
    },
    
    methods: {
        formatCurrency(amount) {
            const sign = amount >= 0 ? '+' : '';
            return `${sign}$${Math.abs(amount).toFixed(2)}`;
        },
        
        formatPercentage(value) {
            const sign = value >= 0 ? '+' : '';
            return `${sign}${value.toFixed(1)}%`;
        },
        
        getPerformanceBarClass(performance, index) {
            if (performance < 0) {
                return 'bg-gradient-to-r from-red-400 to-red-500';
            }
            
            // Different gradient colors for positive performance based on ranking
            const colors = [
                'bg-gradient-to-r from-emerald-400 to-green-500',    // Best performer - emerald/green
                'bg-gradient-to-r from-blue-400 to-cyan-500',       // Second - blue/cyan
                'bg-gradient-to-r from-purple-400 to-indigo-500',   // Third - purple/indigo
                'bg-gradient-to-r from-orange-400 to-yellow-500'    // Fourth - orange/yellow
            ];
            
            return colors[index] || 'bg-gradient-to-r from-gray-400 to-gray-500';
        }
    },
    
    mounted() {
        // Auto-refresh data every 30 seconds
        this.refreshInterval = setInterval(() => {
            // Update performance data here
            this.lastUpdated = "Just now";
        }, 30000);
    },
    
    beforeUnmount() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }
};
</script>

<style scoped>
/* Custom animations */
@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>