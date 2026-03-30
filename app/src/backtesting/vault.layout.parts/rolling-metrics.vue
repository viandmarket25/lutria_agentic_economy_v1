<template>
  <div class="w-full h-full relative">
    <div id="rolling-chart" ref="rollingContainer" class="w-full h-full"></div>
    
    <!-- Custom Tooltip -->
    <div ref="tooltip" v-show="tooltipData.visible"
      :style="{ left: tooltipData.x + 'px', top: tooltipData.y + 'px' }"
      class="absolute z-10 pointer-events-none transform -translate-x-1/2 -translate-y-full">
      <div class="bg-theme-primary border border-theme-lux p-3 min-w-[160px] rounded-md">
        <!-- Date -->
        <div class="text-[11px] text-theme-secondary mb-1">{{ tooltipData.date }}</div>

        <!-- Sharpe Ratio -->
        <div class="text-[13px] font-medium text-[#60a5fa] mb-1">
          Sharpe: {{ tooltipData.sharpe?.toFixed(2) }}
        </div>

        <!-- Volatility -->
        <div class="text-[13px] font-medium text-[#fb923c]">
          Vol: {{ tooltipData.volatility?.toFixed(2) }}%
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createChart } from 'lightweight-charts';

export default {
  name: 'RollingMetrics',
  props: {
    trades: {
      type: Array,
      required: true
    },
    initialBalance: {
      type: Number,
      required: true
    },
    window: {
      type: Number,
      default: 30 // 30-day rolling window
    }
  },
  data() {
    return {
      chart: null,
      tooltipData: {
        visible: false,
        x: 0,
        y: 0,
        date: '',
        sharpe: 0,
        volatility: 0
      }
    };
  },
  computed: {
    rollingData() {
      if (!this.trades || this.trades.length === 0) return { sharpeData: [], volatilityData: [] };

      const sortedTrades = [...this.trades].sort((a, b) => a.openTime - b.openTime);
      const dailyReturns = this.calculateDailyReturns(sortedTrades);
      
      const sharpeData = [];
      const volatilityData = [];

      for (let i = this.window - 1; i < dailyReturns.length; i++) {
        const windowReturns = dailyReturns.slice(i - this.window + 1, i + 1);
        const avgReturn = windowReturns.reduce((sum, r) => sum + r.return, 0) / windowReturns.length;
        const variance = windowReturns.reduce((sum, r) => sum + Math.pow(r.return - avgReturn, 2), 0) / windowReturns.length;
        const volatility = Math.sqrt(variance) * Math.sqrt(252) * 100; // Annualized volatility
        const sharpe = volatility > 0 ? (avgReturn * 252) / (volatility / 100) : 0;

        const date = dailyReturns[i].date;
        sharpeData.push({ time: date, value: sharpe });
        volatilityData.push({ time: date, value: volatility });
      }

      return { sharpeData, volatilityData };
    }
  },
  mounted() {
    this.initChart();
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.remove();
    }
  },
  methods: {
    calculateDailyReturns(trades) {
      const dailyData = new Map();
      let balance = this.initialBalance;

      trades.forEach(trade => {
        const prevBalance = balance;
        balance += trade.profit;
        const dateKey = new Date(trade.closeTime || trade.openTime).toISOString().split('T')[0];
        
        if (!dailyData.has(dateKey)) {
          dailyData.set(dateKey, { startBalance: prevBalance, endBalance: balance });
        } else {
          dailyData.get(dateKey).endBalance = balance;
        }
      });

      return Array.from(dailyData.entries())
        .map(([date, data]) => ({
          date,
          return: (data.endBalance - data.startBalance) / data.startBalance
        }))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    },

    initChart() {
      if (!this.$refs.rollingContainer || this.rollingData.sharpeData.length === 0) return;

      this.chart = createChart(this.$refs.rollingContainer, {
        width: this.$refs.rollingContainer.clientWidth,
        height: 150,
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
          mode: 1,
          vertLine: {
            width: 1,
            color: '#404040',
            style: 2,
          },
          horzLine: {
            visible: false,
          },
        },
        handleScroll: false,
        handleScale: false,
      });

      // Sharpe ratio line
      const sharpeSeries = this.chart.addLineSeries({
        color: '#60a5fa',
        lineWidth: 1.6,
        crosshairMarkerVisible: true,
        crosshairMarkerRadius: 4,
        crosshairMarkerBorderColor: '#505050',
        crosshairMarkerBackgroundColor: '#ffffff',
        lastPriceAnimation: 0,
      });

      // Volatility line (scaled down for display)
      const volatilitySeries = this.chart.addLineSeries({
        color: '#fb923c',
        lineWidth: 1.6,
        crosshairMarkerVisible: true,
        crosshairMarkerRadius: 4,
        crosshairMarkerBorderColor: '#505050',
        crosshairMarkerBackgroundColor: '#ffffff',
        lastPriceAnimation: 0,
      });

      sharpeSeries.setData(this.rollingData.sharpeData);
      volatilitySeries.setData(this.rollingData.volatilityData.map(d => ({ ...d, value: d.value / 10 }))); // Scale down for display

      // Subscribe to crosshair move for tooltip
      this.chart.subscribeCrosshairMove((param) => {
        if (param.time && param.point) {
          const sharpeData = param.seriesData.get(sharpeSeries);
          const volData = param.seriesData.get(volatilitySeries);
          if (sharpeData && volData) {
            this.updateTooltip(param, sharpeData, volData);
          }
        } else {
          this.hideTooltip();
        }
      });

      this.chart.timeScale().fitContent();

      // Handle resize
      const resizeObserver = new ResizeObserver(() => {
        if (this.chart && this.$refs.rollingContainer) {
          this.chart.applyOptions({
            width: this.$refs.rollingContainer.clientWidth,
          });
        }
      });

      resizeObserver.observe(this.$refs.rollingContainer);

      // Hide TradingView attribution
      setTimeout(() => {
        const attribution = document.querySelector('#rolling-chart a[href*="tradingview"]');
        if (attribution) {
          attribution.style.display = 'none';
        }
      }, 100);
    },

    updateTooltip(param, sharpeData, volData) {
      this.tooltipData = {
        visible: true,
        x: param.point.x,
        y: param.point.y - 10,
        date: new Date(param.time).toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        sharpe: sharpeData.value,
        volatility: volData.value * 10 // Scale back up for display
      };
    },

    hideTooltip() {
      this.tooltipData.visible = false;
    }
  }
};
</script>