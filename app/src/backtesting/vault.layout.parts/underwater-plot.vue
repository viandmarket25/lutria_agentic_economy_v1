<template>
  <div class="w-full h-full relative">
    <div id="underwater-chart" ref="underwaterContainer" class="w-full h-full"></div>
    
    <!-- Custom Tooltip -->
    <div ref="tooltip" v-show="tooltipData.visible"
      :style="{ left: tooltipData.x + 'px', top: tooltipData.y + 'px' }"
      class="absolute z-10 pointer-events-none transform -translate-x-1/2 -translate-y-full">
      <div class="bg-theme-primary border border-theme-lux p-3 min-w-[160px] rounded-md">
        <!-- Date -->
        <div class="text-[11px] text-theme-secondary mb-1">{{ tooltipData.date }}</div>

        <!-- Drawdown Value -->
        <div class="text-[13px] font-medium text-red-600 mb-1">
          {{ tooltipData.drawdown?.toFixed(2) }}%
        </div>

        <!-- Peak Info -->
        <div class="text-[10px] text-theme-tertiary">
          Peak: ${{ tooltipData.peak?.toLocaleString() }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createChart } from 'lightweight-charts';

export default {
  name: 'UnderwaterPlot',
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
        date: '',
        drawdown: 0,
        peak: 0
      }
    };
  },
  computed: {
    underwaterData() {
      if (!this.trades || this.trades.length === 0) return [];

      const sortedTrades = [...this.trades].sort((a, b) => a.openTime - b.openTime);
      const dailyData = new Map();
      let balance = this.initialBalance;
      let peak = this.initialBalance;

      // Add initial point
      const firstTradeDate = new Date(sortedTrades[0].openTime);
      firstTradeDate.setDate(firstTradeDate.getDate() - 1);
      const initialDateStr = firstTradeDate.toISOString().split('T')[0];
      dailyData.set(initialDateStr, { balance: this.initialBalance, peak: this.initialBalance, drawdown: 0 });

      sortedTrades.forEach(trade => {
        balance += trade.profit;
        peak = Math.max(peak, balance);
        const drawdown = ((peak - balance) / peak) * 100;
        
        const dateKey = new Date(trade.closeTime || trade.openTime).toISOString().split('T')[0];
        dailyData.set(dateKey, { balance, peak, drawdown: -drawdown });
      });

      return Array.from(dailyData.entries())
        .map(([date, data]) => ({
          time: date,
          value: data.drawdown,
          peak: data.peak
        }))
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
      if (!this.$refs.underwaterContainer || this.underwaterData.length === 0) return;

      this.chart = createChart(this.$refs.underwaterContainer, {
        width: this.$refs.underwaterContainer.clientWidth,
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

      const areaSeries = this.chart.addAreaSeries({
        lineColor: '#ef4444',
        topColor: 'rgba(239, 68, 68, 0.2)',
        bottomColor: 'rgba(239, 68, 68, 0.05)',
        lineWidth: 1.6,
        crosshairMarkerVisible: true,
        crosshairMarkerRadius: 4,
        crosshairMarkerBorderColor: '#505050',
        crosshairMarkerBackgroundColor: '#ffffff',
        lastPriceAnimation: 0,
      });

      areaSeries.setData(this.underwaterData);

      // Subscribe to crosshair move for tooltip
      this.chart.subscribeCrosshairMove((param) => {
        if (param.time && param.point) {
          const data = param.seriesData.get(areaSeries);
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
        if (this.chart && this.$refs.underwaterContainer) {
          this.chart.applyOptions({
            width: this.$refs.underwaterContainer.clientWidth,
          });
        }
      });

      resizeObserver.observe(this.$refs.underwaterContainer);

      // Hide TradingView attribution
      setTimeout(() => {
        const attribution = document.querySelector('#underwater-chart a[href*="tradingview"]');
        if (attribution) {
          attribution.style.display = 'none';
        }
      }, 100);
    },

    updateTooltip(param, data) {
      const currentPoint = this.underwaterData.find(item => item.time === param.time);
      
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
        drawdown: data.value,
        peak: currentPoint?.peak || 0
      };
    },

    hideTooltip() {
      this.tooltipData.visible = false;
    }
  }
};
</script>