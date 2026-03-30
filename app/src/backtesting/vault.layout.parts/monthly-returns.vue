<template>
  <div class="w-full h-full relative">
    <div id="monthly-chart" ref="monthlyContainer" class="w-full h-full"></div>
    
    <!-- Custom Tooltip -->
    <div ref="tooltip" v-show="tooltipData.visible"
      :style="{ left: tooltipData.x + 'px', top: tooltipData.y + 'px' }"
      class="absolute z-10 pointer-events-none transform -translate-x-1/2 -translate-y-full">
      <div class="bg-theme-primary border border-theme-lux p-3 min-w-[160px] rounded-md">
        <!-- Month -->
        <div class="text-[11px] text-theme-secondary mb-1">{{ tooltipData.month }}</div>

        <!-- Return Value -->
        <div class="text-[13px] font-medium mb-1" :class="tooltipData.return >= 0 ? 'text-[#329a75]' : 'text-red-600'">
          {{ tooltipData.return >= 0 ? '+' : '' }}{{ tooltipData.return?.toFixed(2) }}%
        </div>

        <!-- P&L -->
        <div class="text-[10px] text-theme-tertiary">
          P&L: ${{ tooltipData.pnl?.toLocaleString() }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createChart } from 'lightweight-charts';

export default {
  name: 'MonthlyReturns',
  props: {
    trades: {
      type: Array,
      required: true
    },
    initialBalance: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      chart: null,
      tooltipData: {
        visible: false,
        x: 0,
        y: 0,
        month: '',
        return: 0,
        pnl: 0
      }
    };
  },
  computed: {
    monthlyData() {
      if (!this.trades || this.trades.length === 0) return [];

      const sortedTrades = [...this.trades].sort((a, b) => a.openTime - b.openTime);
      const monthlyReturns = new Map();
      let runningBalance = this.initialBalance;

      // Group trades by month and calculate monthly returns
      sortedTrades.forEach(trade => {
        const date = new Date(trade.closeTime || trade.openTime);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!monthlyReturns.has(monthKey)) {
          monthlyReturns.set(monthKey, {
            startBalance: runningBalance,
            pnl: 0,
            trades: 0
          });
        }
        
        const monthData = monthlyReturns.get(monthKey);
        monthData.pnl += trade.profit;
        monthData.trades++;
        runningBalance += trade.profit;
      });

      // Convert to chart data format
      return Array.from(monthlyReturns.entries())
        .map(([monthKey, data]) => {
          const returnPct = (data.pnl / data.startBalance) * 100;
          const [year, month] = monthKey.split('-');
          const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
          
          return {
            time: monthKey + '-01', // Use first day of month for time
            value: returnPct,
            pnl: data.pnl,
            monthName,
            color: returnPct >= 0 ? '#329a75' : '#ef4444'
          };
        })
        .sort((a, b) => new Date(a.time) - new Date(b.time));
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
    initChart() {
      if (!this.$refs.monthlyContainer || this.monthlyData.length === 0) return;

      this.chart = createChart(this.$refs.monthlyContainer, {
        width: this.$refs.monthlyContainer.clientWidth,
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

      // Add histogram series
      const histogramSeries = this.chart.addHistogramSeries({
        priceFormat: {
          type: 'percent',
        },
        crosshairMarkerVisible: true,
        lastPriceAnimation: 0,
      });

      const histogramData = this.monthlyData.map(item => ({
        time: item.time,
        value: item.value,
        color: item.color
      }));

      histogramSeries.setData(histogramData);

      // Subscribe to crosshair move for tooltip
      this.chart.subscribeCrosshairMove((param) => {
        if (param.time && param.point) {
          const data = param.seriesData.get(histogramSeries);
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
        if (this.chart && this.$refs.monthlyContainer) {
          this.chart.applyOptions({
            width: this.$refs.monthlyContainer.clientWidth,
          });
        }
      });

      resizeObserver.observe(this.$refs.monthlyContainer);

      // Hide TradingView attribution
      setTimeout(() => {
        const attribution = document.querySelector('#monthly-chart a[href*="tradingview"]');
        if (attribution) {
          attribution.style.display = 'none';
        }
      }, 100);
    },

    updateTooltip(param, data) {
      const currentPoint = this.monthlyData.find(item => item.time === param.time);
      
      this.tooltipData = {
        visible: true,
        x: param.point.x,
        y: param.point.y - 10,
        month: currentPoint?.monthName || '',
        return: data.value,
        pnl: currentPoint?.pnl || 0
      };
    },

    hideTooltip() {
      this.tooltipData.visible = false;
    }
  }
};
</script>