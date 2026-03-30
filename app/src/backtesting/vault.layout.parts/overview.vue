<template>


<div class=" border-t-[5px] border-theme-layout  overflow-y-scroll h-screen">
  <div style="font-family: Nunito-Medium;" class="  rounded  gap-x-3 divide-x flex justify-between w-full h-[530px]">

    <!-- Performance Overview Section -->
    <div class="w-1/2 my-1 p-1 mb-2 border-theme-lux">
    
      <div class="py-0.5 mb-1.5 border-b border-theme-lux grid grid-cols-2 gap-1 text-[11.6px]">
        <div class="text-theme-tertiary">Current Balance</div>
        <div  :class="getValueColor('profit', performance.balance)" class="relative -top-[4px] text-[18px] text-right ">
          {{ performance.balance.toLocaleString() }} <span class=" text-[11px] text-theme-tertiary">.USDC</span>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-1 text-[11.6px]">
        <div class="text-theme-tertiary">Net P&L</div>
        <div class="text-right" :class="profitLoss >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]'">
          {{ profitLoss >= 0 ? '+' : '' }}${{ profitLoss.toLocaleString() }}
        </div>

        <div class="text-theme-tertiary">ROI</div>
        <div class="text-right" :class="calculateROI() >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]'">
          {{ calculateROI() }}%
        </div>

        <div class="text-theme-tertiary">Win Rate</div>
        <div class="text-right text-theme-primary">{{ metrics.winRate }}%</div>

        <div class="text-theme-tertiary">Max Drawdown</div>
        <div class="text-right text-[#b04b48]">{{ metrics.maxDrawdown }}%</div>

        <div class="text-theme-tertiary">Total Trades</div>
        <div class="text-right text-theme-primary">{{ performance.trades.length }}</div>

        <div class="text-theme-tertiary">Profit Factor</div>
        <div class="text-right text-theme-primary">{{ calculateProfitFactor() }}</div>
      </div>

      <div class="mt-2 pt-2 border-t border-theme-lux">
        <div class="flex justify-between text-[11px]">
          <span class="text-theme-tertiary">Avg Win</span>
          <span class="text-[#329a75]">${{ metrics.avgWin }}</span>
        </div>
        <div class="flex justify-between text-[11px] mt-0.5">
          <span class="text-theme-tertiary">Avg Loss</span>
          <span class="text-[#b04b48]">${{ metrics.avgLoss }}</span>
        </div>
      </div>



      <!-- Trade Distribution -->
      <div class=" mt-4 space-y-2">
        <div class="mb-1">
          <div class="text-[14px] font-medium text-theme-primary">{{ winningTrades }}W / {{ losingTrades }}L</div>
        </div>
      </div>

      <div class=" mt-4 bg-theme-card/60 rounded-lg p-0 ">
      <div class="text-[10px] font-medium text-theme-primary mb-2">Underwater Plot</div>
      <div class="h-[150px]">
        <UnderwaterPlot :trades="performance.trades" :initialBalance="performance.initialBalance" />
      </div>
    </div>


    </div>


    <!-- Chart Section -->
    <div  class=" w-1/2 pl-2 flex-1 my-1 p-1.5 mb-2 border-theme-lux">
      <!---
      <div class="text-[10px] font-medium text-theme-primary mb-0.5">Balance Curve</div>
      <div class="text-[24px] font-medium text-theme-primary mb-1">${{ performance.balance.toLocaleString() }}</div>
     
    -->
      <div class="cursor-pointer h-[164px] relative">
        <div id="tv-perform" ref="performContainer" class="w-full h-full"></div>

        <!-- Custom Tooltip -->
        <div ref="tooltip" v-show="tooltipData.visible"
          :style="{ left: tooltipData.x + 'px', top: tooltipData.y + 'px' }"
          class="absolute z-10 pointer-events-none transform -translate-x-1/2 -translate-y-full">
          <div class="bg-theme-primary border border-theme-lux p-3 min-w-[160px] rounded ">
            <!-- Date -->
            <div class="text-[11px] text-theme-secondary mb-1">{{ tooltipData.date }}</div>

            <!-- Main Value -->
            <div class="text-[13px] font-medium text-theme-primary mb-1">
              ${{ tooltipData.value?.toLocaleString() }}
            </div>

            <!-- Change -->
            <div class="flex items-center gap-1">
              <span :class="tooltipData.change >= 0 ? 'text-green-600' : 'text-red-600'"
                class="text-[11px] font-medium">
                {{ tooltipData.change >= 0 ? '+' : '' }}{{ tooltipData.change?.toFixed(1) }}%
              </span>
              <span class="text-[11px] text-gray-400">vs prev</span>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-0.5 pt-1 border-t border-theme-lux">
        <div class="flex justify-between text-[11px]">
          <span class="text-theme-tertiary text-[11px]">{{ performance.trades.length }} trades</span>
          <span class="text-theme-primary">{{ calculateDuration() }} duration</span>
        </div>
      </div>
      

        <!-- Rolling Metrics -->
    <div class=" mt-8 bg-theme-card/60 rounded-lg p-0">
      <div class="text-[10px] font-medium text-theme-primary mb-2">Rolling Sharpe & Volatility</div>
      <div class="h-[150px]">
        <RollingMetrics :trades="performance.trades" :initialBalance="performance.initialBalance" />
      </div>
    </div>

      
    </div>


  </div>


    <PerformanceTradingSessions :trades="performance.trades" />

</div>
</template>

<script>
import { createChart } from 'lightweight-charts';
//import PerformanceDetails from './performance-details.vue';
import YearlyCurve from './yearly-curve.vue';
import UnderwaterPlot from './underwater-plot.vue';
import RollingMetrics from './rolling-metrics.vue';
import MonthlyReturns from './monthly-returns.vue';
import PerformanceTradingSessions from './performance-trading-sessions.vue'

export default {
  components: {
    //PerformanceDetails,
    YearlyCurve,
    PerformanceTradingSessions,
    UnderwaterPlot,
    RollingMetrics,
    MonthlyReturns
  },
  props: {
    performance: {
      type: Object,
      required: true,
    },
  },

  data() {
    return {
      chart: null,
      areaSeries: null,
      chartMin: 0,
      chartMax: 0,
      profitLoss: 0,
      metrics: {
        winRate: 0,
        maxDrawdown: 0,
        avgWin: 0,
        avgLoss: 0
      },
      monthlyPerformance: {},
      tradeDistribution: {},
      monthlyChartColors: [],
      tooltipData: {
        visible: false,
        x: 0,
        y: 0,
        date: '',
        value: 0,
        change: 0
      },
      balanceData: []
    };
  },
  computed: {
    topSymbols() {
      const symbolStats = {};
      this.performance.trades.forEach(trade => {
        if (!symbolStats[trade.symbol]) {
          symbolStats[trade.symbol] = { profit: 0, count: 0 };
        }
        symbolStats[trade.symbol].profit += trade.profit;
        symbolStats[trade.symbol].count++;
      });

      const symbols = Object.entries(symbolStats)
        .map(([symbol, stats]) => ({
          symbol,
          profit: (stats.profit / this.performance.initialBalance) * 100,
          count: stats.count
        }))
        .sort((a, b) => b.profit - a.profit)
        .slice(0, 5);

      const totalProfit = symbols.reduce((sum, s) => sum + Math.abs(s.profit), 0);
      return symbols.map(s => ({
        ...s,
        percentage: totalProfit > 0 ? (Math.abs(s.profit) / totalProfit) * 100 : 0
      }));
    },
    winningTrades() {
      return this.performance.trades.filter(t => t.profit > 0).length;
    },
    losingTrades() {
      return this.performance.trades.filter(t => t.profit <= 0).length;
    },
    winPercentage() {
      const total = this.performance.trades.length;
      return total > 0 ? (this.winningTrades / total) * 100 : 0;
    },
    lossPercentage() {
      const total = this.performance.trades.length;
      return total > 0 ? (this.losingTrades / total) * 100 : 0;
    }
  },

  mounted() {
    if (this.performance) {
      this.initializeCharts();
      this.calculateMetrics();
      this.initLightweightChart();
      document.querySelector("#tv-perform a#tv-attr-logo").style.display = "none"
      document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"

    }
  },

  beforeUnmount() {
    if (this.chart) {
      this.chart.remove();
    }
  },

  methods: {
     getValueColor(key, value) {
      if (typeof value !== 'number') return 'text-theme-primary';

      const keyLower = key.toLowerCase();
      if (keyLower.includes('profit') || keyLower.includes('return') || key === 'netProfit') {
        return value >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]';
      }
      if (keyLower.includes('rate') && key !== 'maxDrawdown') {
        return value >= 50 ? 'text-[#329a75]' : 'text-theme-primary';
      }
      if (keyLower.includes('factor')) {
        return value >= 1 ? 'text-[#329a75]' : 'text-[#b04b48]';
      }
      return 'text-theme-primary';
    },
    initializeCharts() {
      const { minBalance, maxBalance } = this.calculateBalanceRange(
        this.performance.trades,
        this.performance.initialBalance
      );

      this.chartMin = Math.floor(minBalance * 0.995);
      this.chartMax = Math.ceil(maxBalance * 1.005);
      this.profitLoss = this.performance.balance - this.performance.initialBalance;

      this.monthlyPerformance = this.calculateMonthlyPerformance();
      this.tradeDistribution = this.calculateTradeDistribution();

      // document.querySelector("#tv-attr-logo").style.display = "none"
      // document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"

    },

    calculateMetrics() {
      const trades = this.performance.trades;
      const winningTrades = trades.filter(t => t.profit > 0);
      const losingTrades = trades.filter(t => t.profit < 0);

      this.metrics = {
        winRate: ((winningTrades.length / trades.length) * 100).toFixed(1),
        maxDrawdown: this.calculateMaxDrawdown().toFixed(1),
        avgWin: (winningTrades.reduce((sum, t) => sum + t.profit, 0) / winningTrades.length).toFixed(2),
        avgLoss: (Math.abs(losingTrades.reduce((sum, t) => sum + t.profit, 0)) / losingTrades.length).toFixed(2)
      };
    },

    calculateMaxDrawdown() {
      let peak = this.performance.initialBalance;
      let maxDrawdown = 0;
      let balance = this.performance.initialBalance;

      this.performance.trades.forEach(trade => {
        balance += trade.profit;
        peak = Math.max(peak, balance);
        const drawdown = ((peak - balance) / peak) * 100;
        maxDrawdown = Math.max(maxDrawdown, drawdown);
      });

      return maxDrawdown;
    },

    calculateMonthlyPerformance() {
      const monthlyData = {};

      this.performance.trades.forEach(trade => {
        const month = new Date(trade.closeTime).toLocaleString('en-US', { month: 'short', year: '2-digit' });
        monthlyData[month] = (monthlyData[month] || 0) + trade.profit;
      });

      this.monthlyChartColors = Object.values(monthlyData).map(value =>
        value >= 0 ? '#1cb454' : '#ef233c'
      );

      return monthlyData;
    },

    calculateTradeDistribution() {
      const wins = this.performance.trades.filter(t => t.profit > 0).length;
      const losses = this.performance.trades.filter(t => t.profit < 0).length;

      return {
        'Winning Trades': wins,
        'Losing Trades': losses
      };
    },

    calculateROI() {
      return (((this.performance.balance - this.performance.initialBalance) /
        this.performance.initialBalance) * 100).toFixed(2);
    },

    calculateProfitFactor() {
      const wins = this.performance.trades.filter(t => t.profit > 0);
      const losses = this.performance.trades.filter(t => t.profit < 0);
      const totalWins = wins.reduce((sum, t) => sum + t.profit, 0);
      const totalLosses = Math.abs(losses.reduce((sum, t) => sum + t.profit, 0));
      return totalLosses > 0 ? (totalWins / totalLosses).toFixed(2) : 'N/A';
    },

    calculateDuration() {
      if (this.performance.trades.length === 0) return 'N/A';
      const firstTrade = new Date(this.performance.trades[0].openTime);
      const lastTrade = new Date(this.performance.trades[this.performance.trades.length - 1].closeTime);
      const diffDays = Math.ceil((lastTrade - firstTrade) / (1000 * 60 * 60 * 24));
      return `${diffDays} days`;
    },

    getSymbolGradient(index) {
      const gradients = [
        'bg-gradient-to-r from-orange-400 to-yellow-500',
        'bg-gradient-to-r from-blue-400 to-purple-500',
        'bg-gradient-to-r from-emerald-400 to-green-500',
        'bg-gradient-to-r from-pink-400 to-rose-500',
        'bg-gradient-to-r from-cyan-400 to-blue-500'
      ];
      return gradients[index % gradients.length];
    },

    calculateBalanceRange(trades, initialBalance) {
      let balance = initialBalance;
      let minBalance = initialBalance;
      let maxBalance = initialBalance;

      trades.forEach(trade => {
        balance += trade.profit;
        minBalance = Math.min(minBalance, balance);
        maxBalance = Math.max(maxBalance, balance);
      });

      return { minBalance, maxBalance };
    },

    initLightweightChart() {
      if (!this.$refs.performContainer) return;

      this.chart = createChart(this.$refs.performContainer, {
        width: this.$refs.performContainer.clientWidth,
     //   height: 200,
        layout: {
          background: { type: 'solid', color: 'transparent' },
          textColor: '#888888',
          fontSize: 10,
        },
        grid: {
          vertLines: { visible: false },
          horzLines: { visible: false },
        },
        leftPriceScale: {
          visible: false,
        },
        rightPriceScale: {
          visible: true,
          borderVisible: false,
        },
        timeScale: {
          visible: false,
          borderVisible: false,
          fixLeftEdge: true,
          fixRightEdge: true,
        },
        crosshair: {
          mode: 1, // Normal crosshair mode
          vertLine: {
            width: 1,
            color: '#404040',
            style: 2, // Dashed line
          },
          horzLine: {
            visible: false,
          },
        },
        handleScroll: false,
        handleScale: false,
      });

      const { balanceData } = this.generateChartData(
        this.performance.trades,
        this.performance.initialBalance
      );

      // Store balance data for tooltip calculations
      this.balanceData = balanceData;

      // Clean balance line series
      const balanceSeries = this.chart.addLineSeries({
        color: '#e5e5e5',
        lineWidth: 1.6,
        crosshairMarkerVisible: true,
        crosshairMarkerRadius: 4,
        crosshairMarkerBorderColor: '#505050',
        crosshairMarkerBackgroundColor: '#ffffff',
        lastPriceAnimation: 0, // Hide last price line
        priceFormat: {
          type: 'price',
          precision: 2,
          minMove: 0.01,
        },
      });

      balanceSeries.setData(balanceData);

      // Subscribe to crosshair move for tooltip
      this.chart.subscribeCrosshairMove((param) => {
        if (param.time && param.point) {
          const data = param.seriesData.get(balanceSeries);
          if (data) {
            this.updateTooltip(param, data);
          }
        } else {
          this.hideTooltip();
        }
      });

      this.chart.timeScale().fitContent();

      // Handle resize
      const resizeObserver = new ResizeObserver(() => {
        if (this.chart && this.$refs.performContainer) {
          this.chart.applyOptions({
            width: this.$refs.performContainer.clientWidth,
          });
        }
      });

      resizeObserver.observe(this.$refs.performContainer);

      // Hide TradingView attribution
      setTimeout(() => {
        const attribution = document.querySelector('#tv-perform a[href*="tradingview"]');
        if (attribution) {
          attribution.style.display = 'none';
        }
      }, 100);
    },

    generateChartData(trades, initialBalance) {
      if (!trades || trades.length === 0) {
        return {
          balanceData: [],
          volumeData: []
        };
      }

      // Sort trades by time first
      const sortedTrades = [...trades].sort((a, b) => a.openTime - b.openTime);

      const dailyData = new Map();
      let balance = initialBalance;

      // Add initial balance point (day before first trade)
      const firstTradeDate = new Date(sortedTrades[0].openTime);
      firstTradeDate.setDate(firstTradeDate.getDate() - 1);
      const initialDateStr = firstTradeDate.toISOString().split('T')[0];
      dailyData.set(initialDateStr, {
        balance: initialBalance,
        volume: 0
      });

      // Process trades and aggregate by day
      sortedTrades.forEach(trade => {
        balance += trade.profit;
        const dateKey = new Date(trade.closeTime || trade.openTime).toISOString().split('T')[0];

        // Always use the latest cumulative balance for each day
        const existing = dailyData.get(dateKey) || { balance, volume: 0 };
        existing.balance = balance; // Final balance for the day
        existing.volume = (existing.volume || 0) + Math.abs(trade.profit);
        dailyData.set(dateKey, existing);
      });

      // Convert to sorted array
      const formattedData = Array.from(dailyData.entries())
        .sort((a, b) => new Date(a[0]) - new Date(b[0]));

      return {
        balanceData: formattedData.map(([date, data]) => ({
          time: date,
          value: data.balance
        })),
        volumeData: formattedData.map(([date, data]) => ({
          time: date,
          value: data.volume,
          color: data.balance >= initialBalance ? '#26a69a' : '#ef5350'
        }))
      };
    },

    updateTooltip(param, data) {
      // Calculate previous value for change percentage
      const currentIndex = this.balanceData.findIndex(item => item.time === param.time);
      const previousValue = currentIndex > 0 ? this.balanceData[currentIndex - 1].value : data.value;
      const change = previousValue !== data.value ? ((data.value - previousValue) / previousValue) * 100 : 0;

      this.tooltipData = {
        visible: true,
        x: param.point.x,
        y: param.point.y - 10,
        date: new Date(param.time).toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        value: data.value,
        change: change
      };
    },

    hideTooltip() {
      this.tooltipData.visible = false;
    }
  }
};
</script>

<style scoped>
.chart-container :deep(canvas) {
  width: 100% !important;
}

:deep(.bg-theme-card) {
  background-color: rgba(26, 27, 38, 0.6);
}

:deep(.hover\:bg-theme-lux\/5:hover) {
  background-color: rgba(255, 255, 255, 0.05);
}
</style>
