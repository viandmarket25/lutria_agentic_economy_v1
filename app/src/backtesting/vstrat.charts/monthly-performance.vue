<template>
  <div class="bg-theme-card/60 rounded-lg p-4">
    <!-- Header with Combined Stats -->
    <div class="flex justify-between items-center pb-2 border-b border-theme-lux ">
      <div class="flex items-center gap-2">
        <calendar-clock class="w-4 h-4 text-theme-secondary opacity-60" />
        <div class="flex items-center gap-3">
          <span class="text-[12px] font-medium text-theme-primary">Monthly Performance</span>
          <div class="flex items-center gap-2 text-[10px] text-theme-secondary">
            <span>{{ sortedMonths.length }}m</span>
            <span>•</span>
            <span>{{ totalTrades }}t</span>
            <span>•</span>
            <span :class="totalProfit >= 0 ? 'text-emerald-500' : 'text-rose-500'">
              {{ totalProfit > 0 ? '+' : '' }}${{ totalProfit.toFixed(0) }}
            </span>
          </div>
        </div>
      </div>
      <div class="flex items-center gap-3 text-[11px]">
        <div class="flex items-center gap-2">
          <span class="text-theme-secondary">WR:</span>
          <span :class="overallWinRate >= 50 ? 'text-emerald-500' : 'text-rose-500'">
            {{ (overallWinRate).toFixed(1) }}%
          </span>
        </div>
        <div class="h-3 w-[1px] bg-theme-lux/5"></div>
        <div class="flex items-center gap-2">
          <span class="text-theme-secondary">PF:</span>
          <span :class="profitFactor >= 1 ? 'text-emerald-500' : 'text-rose-500'">
            {{ profitFactor.toFixed(2) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Yearly Groups -->
    <div class="space-y-6 mt-4">
      <div v-for="(yearGroup, year) in groupedByYear" :key="year" class="space-y-1">
        <!-- Year Header -->
        <div class="flex items-center justify-between px-2 mb-2">
          <div class="flex items-center gap-2">
            <calendar-clock class="w-3.5 h-3.5 text-theme-secondary opacity-60" />
            <span class="text-[13px] font-medium text-theme-primary">{{ formatYearHeader(year) }}</span>
          </div>
          <div class="flex items-center gap-3 text-[11px]">
            <span :class="yearGroup.profit >= 0 ? 'text-emerald-500' : 'text-rose-500'">
              {{ yearGroup.profit > 0 ? '+' : '' }}${{ yearGroup.profit.toFixed(0) }}
            </span>
            <span class="text-theme-secondary">{{ yearGroup.trades }} trades</span>
          </div>
        </div>

        <!-- Monthly Timeline -->
        <div class="pl-[4px]">
          <div v-for="[month, data] in yearGroup.months" :key="month" 
               class="flex gap-x-3">
            <!-- Timeline Connector -->
            <div v-if="false" class="relative last:after:hidden after:absolute after:top-5 after:bottom-0 after:start-[7px] after:w-[1px] after:-translate-x-[0.5px] after:bg-theme-lux/10">
              <div :class="[
                'w-3.5 h-3.5 rounded-full mt-1',
                data.profit >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
              ]">
                <div :class="[
                  'w-2 h-2 rounded-full m-0.75 mt-0.75 ml-0.75',
                  data.profit >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
                ]"></div>
              </div>
            </div>

            <!-- Content -->
            <div class="grow pb-2">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="text-[12px] font-medium text-theme-primary">{{ formatMonthName(month) }}</span>
                  <span :class="[
                    'text-[11px] font-medium',
                    data.profit >= 0 ? 'text-emerald-500' : 'text-rose-700'
                  ]">
                    {{ data.profit > 0 ? '+' : '' }}${{ data.profit.toFixed(0) }}
                  </span>
                </div>
                <div class="flex items-center gap-3 text-[10px]">
                  <span :class="data.winRate >= 50 ? 'text-emerald-500' : 'text-rose-500'">
                    {{ data.winRate.toFixed(1) }}%
                  </span>
                  <span class="text-theme-secondary">{{ data.trades }} trades</span>
                </div>
              </div>

              <!-- Performance Bar -->
              <div class="mt-2 flex items-center gap-2">
                <div class="flex-1 h-[12px] bg-theme-lux/5 rounded-[4px] relative overflow-hidden">
                  <div :style="`width: ${getPerformanceWidth(data)}%`"
                       :class="[
                         'absolute inset-y-0 left-0 transition-all',
                         data.profit >= 0 ? 'bg-emerald-500/20' : 'bg-rose-500/20'
                       ]">
                  </div>
                </div>
                <!-- Quick Stats -->
                <div class="flex items-center gap-3 text-[10px]">
                  <span class="text-theme-secondary">${{ data.volume.toFixed(0) }}v</span>
                  <span :class="data.buyRatio > 50 ? 'text-emerald-500' : 'text-rose-500'">
                    {{ data.buyRatio.toFixed(0) }}%b
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { CalendarClock, Briefcase, BarChart2 } from 'lucide-vue-next';

const TRADING_SESSIONS = {
  ASIAN: { start: 0, end: 9, label: 'Asian' },
  LONDON: { start: 7, end: 16, label: 'London' },
  NEW_YORK: { start: 12, end: 21, label: 'New York' }
};

export default {
  name: 'MonthlyPerformance',
  components: { CalendarClock, Briefcase, Chart: BarChart2 },
  
  props: {
    trades: {
      type: Array,
      required: true,
      validator: (trades) => trades.every(trade => (
        'openTime' in trade &&
        'closeTime' in trade &&
        'profit' in trade &&
        'volume' in trade &&
        'type' in trade
      ))
    },
    initialBalance: {
      type: Number,
      required: true
    }
  },

  data() {
    return {
      monthlyStats: {},
      bestMonth: { month: '', profit: 0, winRate: 0, volume: 0 }
    }
  },

  computed: {
    groupedByYear() {
      const years = {};
      
      Object.entries(this.monthlyStats).forEach(([key, data]) => {
        const year = key.split('-')[0];
        if (!years[year]) {
          years[year] = {
            profit: 0,
            trades: 0,
            months: []
          };
        }
        years[year].profit += data.profit;
        years[year].trades += data.trades;
        years[year].months.push([data.displayMonth, data]);
      });

      // Sort months within each year (latest first)
      Object.values(years).forEach(year => {
        year.months.sort((a, b) => {
          const monthA = new Date(a[1].sortKey);
          const monthB = new Date(b[1].sortKey);
          return monthB - monthA;
        });
      });

      // Sort years in descending order
      return Object.fromEntries(
        Object.entries(years).sort((a, b) => Number(b[0]) - Number(a[0]))
      );
    },

    sortedMonths() {
      return Object.entries(this.monthlyStats)
        .sort(([keyA], [keyB]) => keyB.localeCompare(keyA))
        .map(([key, data]) => [data.displayMonth, data]);
    },
    
    totalProfit() {
      return Object.values(this.monthlyStats)
        .reduce((sum, data) => sum + data.profit, 0);
    },
    
    avgMonthlyProfit() {
      const months = Object.keys(this.monthlyStats).length;
      return months > 0 ? this.totalProfit / months : 0;
    },

    totalTrades() {
      return Object.values(this.monthlyStats)
        .reduce((sum, data) => sum + data.trades, 0);
    },

    overallWinRate() {
      const totalWins = Object.values(this.monthlyStats)
        .reduce((sum, data) => sum + data.wins, 0);
      return (totalWins / this.totalTrades) * 100;
    },

    profitFactor() {
      let grossProfit = 0;
      let grossLoss = 0;
      Object.values(this.monthlyStats).forEach(data => {
        if (data.profit > 0) grossProfit += data.profit;
        else grossLoss += Math.abs(data.profit);
      });
      return grossLoss === 0 ? grossProfit : grossProfit / grossLoss;
    },

    performanceMetrics() {
      return [
        { label: 'Total Profit', value: this.totalProfit, type: 'profit' },
        { label: 'Best Month', value: this.bestMonth.profit, type: 'profit' },
        { label: 'Average Month', value: this.avgMonthlyProfit, type: 'profit' },
        { label: 'Consistent Months', value: this.getConsistentMonths(), type: 'percentage' }
      ];
    }
  },

  mounted() {
    this.initialize();
  },

  methods: {
    initialize() {
      this.calculateMonthlyStats();
    },

    getMonthKey(timestamp) {
      const date = new Date(timestamp);
      return {
        sortKey: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
        displayKey: this.formatFriendlyMonth(date),
        sortDate: date // Add this for easier sorting
      };
    },

    formatFriendlyMonth(date) {
      const now = new Date();
      const month = date.toLocaleString('en-US', { month: 'long' });
      const year = date.getFullYear();

      if (year === now.getFullYear()) {
        const thisMonth = now.getMonth();
        const targetMonth = date.getMonth();
        
        if (targetMonth === thisMonth) return 'This Month';
        if (targetMonth === thisMonth - 1) return 'Last Month';
        return month;
      }
      
      return `${month} ${year}`;
    },

    formatMonthName(monthStr) {
      // Remove year but keep the full month name
      return monthStr.split("'")[0].trim();
    },

    formatYearHeader(year) {
      const currentYear = new Date().getFullYear();
      if (year === String(currentYear)) {
        return 'This Year';
      } else if (year === String(currentYear - 1)) {
        return 'Last Year';
      } else if (year === String(currentYear - 2)) {
        return '2 Years Ago';
      }
      return year;
    },

    calculateMonthlyStats() {
      const stats = this.trades.reduce((acc, trade) => {
        const { sortKey, displayKey, sortDate } = this.getMonthKey(trade.openTime);
        
        if (!acc[sortKey]) {
          acc[sortKey] = {
            ...this.initializeMonthStats(),
            displayMonth: displayKey,
            sortKey // Store sortKey for sorting
          };
        }
        
        this.updateMonthStats(acc[sortKey], trade);
        return acc;
      }, {});

      // Post-process calculations
      Object.values(stats).forEach(this.finalizeMonthStats);
      
      this.monthlyStats = stats;
      this.bestMonth = this.calculateBestMonth(stats);
    },

    initializeMonthStats() {
      return {
        profit: 0,
        trades: 0,
        wins: 0,
        volume: 0,
        buyTrades: 0,
        sellTrades: 0,
        maxProfit: -Infinity,
        maxLoss: Infinity,
        totalDuration: 0
      };
    },

    updateMonthStats(stats, trade) {
      stats.profit += trade.profit;
      stats.trades++;
      stats.volume += trade.volume;
      
      if (trade.profit > 0) stats.wins++;
      if (trade.type === 'buy') stats.buyTrades++;
      if (trade.type === 'sell') stats.sellTrades++;
      
      stats.maxProfit = Math.max(stats.maxProfit, trade.profit);
      stats.maxLoss = Math.min(stats.maxLoss, trade.profit);
      stats.totalDuration += new Date(trade.closeTime) - new Date(trade.openTime);
    },

    finalizeMonthStats(stats) {
      stats.winRate = (stats.wins / stats.trades) * 100;
      stats.avgProfit = stats.profit / stats.trades;
      stats.avgDuration = stats.totalDuration / stats.trades;
      stats.buyRatio = (stats.buyTrades / stats.trades) * 100;
    },

    calculateBestMonth(stats) {
      return Object.entries(stats).reduce((best, [month, data]) => 
        data.profit > best.profit ? {
          month,
          profit: data.profit,
          winRate: data.winRate,
          volume: data.volume
        } : best,
        { month: '', profit: -Infinity, winRate: 0, volume: 0 }
      );
    },

    formatMetricValue(metric) {
      if (metric.type === 'profit') {
        return `${metric.value > 0 ? '+' : ''}$${metric.value.toFixed(2)}`;
      }
      return `${metric.value}%`;
    },

    getPerformanceWidth(data) {
      const maxProfit = Math.max(...Object.values(this.monthlyStats).map(m => Math.abs(m.profit)));
      return (Math.abs(data.profit) / maxProfit) * 100;
    },

    getConsistentMonths() {
      const profitableMonths = Object.values(this.monthlyStats)
        .filter(data => data.profit > 0).length;
      return ((profitableMonths / Object.keys(this.monthlyStats).length) * 100).toFixed(1);
    }
  }
};
</script>

<style scoped>
.bg-theme-card {
  background-color: rgba(26, 27, 38, 0.6);
}
.bg-theme-card-dark {
  background-color: rgba(26, 27, 38, 0.8);
}
.m-0.75 {
  margin: 0.1875rem;
}
</style>
