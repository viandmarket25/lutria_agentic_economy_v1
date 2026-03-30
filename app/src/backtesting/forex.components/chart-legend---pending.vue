<template>
  <div ref="chartContainer" class="chart-container w-full h-full">
    <div class="legend">
      <div>O: <span class="value">{{ legendData.open }}</span></div>
      <div>H: <span class="value">{{ legendData.high }}</span></div>
      <div>L: <span class="value">{{ legendData.low }}</span></div>
      <div>C: <span class="value">{{ legendData.close }}</span></div>
      <div>V: <span class="value">{{ legendData.volume }}</span></div>
    </div>
  </div>
</template>

<script>
import Marker from '@/lib/marker';
import EMA from '@/lib/ema';
import RSI from '@/lib/rsi';
import { useChartStore } from '@/stores/chart'
import { createChart } from 'lightweight-charts';

export default {
  name: 'ChartComponent',
  props: {
    BACKTEST_CHART_DATA: {
      type: Object,
    },
    trades: {
      type: Object,
    },
    period: {
      type: String,
      default: '1h'
    },
    symbol: {
      type: String,
      default: 'bitcoin'
    }
  },

  data() {
    return {
      chart: null,
      candlestickSeries: null,
      volumeSeries: null,
      chartStore: useChartStore(),
      currentData: null,
      resizeObserver: null,
      legendData: {
        open: '',
        high: '',
        low: '',
        close: '',
        volume: ''
      }
    }
  },

  watch: {
    period: {
      handler(newPeriod) {
        this.fetchData(newPeriod);
      }
    },
    'chartStore.currentTheme': {
      handler() {
        if (this.chart && this.currentData) {
          this.updateChartTheme();
          // Reapply the data after theme change
          this.applyChartData(this.currentData);
        }
      }
    }
  },

  methods: {
    ensureChartContainer() {
      if (!this.$refs.chartContainer) return false;
      if (!this.$refs.chartContainer.clientWidth || !this.$refs.chartContainer.clientHeight) return false;
      return true;
    },

    updateLegend(param) {
      if (!param || !param.time) {
        this.legendData.open = '';
        this.legendData.high = '';
        this.legendData.low = '';
        this.legendData.close = '';
        this.legendData.volume = '';
        return;
      }

      const data = param.seriesData?.get(this.candlestickSeries);
      const volumeData = param.seriesData?.get(this.volumeSeries);

      if (data) {
        this.legendData.open = data.open?.toFixed(2) || '';
        this.legendData.high = data.high?.toFixed(2) || '';
        this.legendData.low = data.low?.toFixed(2) || '';
        this.legendData.close = data.close?.toFixed(2) || '';
        this.legendData.volume = volumeData?.value ? this.formatVolume(volumeData.value) : '';
      }
    },

    async initChart() {
      if (!this.ensureChartContainer()) {
        this.$nextTick(() => this.initChart());
        return;
      }

      const theme = this.chartStore.getChartTheme;

      this.chart = createChart(this.$refs.chartContainer, {
        layout: {
          background: { color: theme.background },
          textColor: theme.textColor,
        },
        grid: {
          vertLines: { color: theme.gridColor },
          horzLines: { color: theme.gridColor },
        },
        crosshair: {
          mode: 1,
          vertLine: {
            width: 1,
            color: 'rgba(224, 227, 235, 0.8)',
            style: 0,
          },
          horzLine: {
            width: 1,
            color: 'rgba(224, 227, 235, 0.8)',
            style: 0,
          },
        },
        rightPriceScale: {
          borderColor: theme.borderColor,
        },
        timeScale: {
          borderColor: theme.borderColor,
          timeVisible: true,
          secondsVisible: false,
        },
      });

      this.candlestickSeries = this.chart.addCandlestickSeries({
        upColor: '#1cb454',       // More balanced green
        downColor: '#e11d48',     // More balanced red
        borderVisible: false,
        wickUpColor: '#1cb454',   // Matching green for wicks
        wickDownColor: '#e11d48'  // Matching red for wicks
      });

      this.volumeSeries = this.chart.addHistogramSeries({
        color: theme.upColor,
        priceScaleId: '',
        priceFormat: {
          type: 'volume',
        },
      });

      this.volumeSeries.priceScale().applyOptions({
        scaleMargins: {
          top: 0.82,
          bottom: 0,
        },
      });

      this.chart.applyOptions({
        watermark: {
          visible: true,
          fontSize: 13,
          horzAlign: 'right',
          vertAlign: 'bottom',
          color: theme.watermarkTextColor,
          text: '© Fxmilens.in',
        },
      });

      this.volumeSeries.applyOptions({
        priceFormat: {
          type: 'volume',
          formatter: (value) => {
            if (value >= 1e9) {
              return (value / 1e9).toFixed(2) + 'B';
            } else if (value >= 1e6) {
              return (value / 1e6).toFixed(2) + 'M';
            } else if (value >= 1e3) {
              return (value / 1e3).toFixed(2) + 'K';
            }
            return value.toFixed(2);
          },
        },
      });

      this.chart.subscribeCrosshairMove((param) => {
        this.updateLegend(param);
      });

      // Clear legend when mouse leaves chart
      this.$refs.chartContainer.addEventListener('mouseleave', () => {
        this.updateLegend(null);
      });

      this.chart.timeScale().fitContent();
      this.handleResize();
    },

    formatVolume(value) {
      if (value >= 1e9) return (value / 1e9).toFixed(2) + 'B';
      if (value >= 1e6) return (value / 1e6).toFixed(2) + 'M';
      if (value >= 1e3) return (value / 1e3).toFixed(2) + 'K';
      return value.toFixed(2);
    },

    applyChartData(data) {
      console.log(data)
      if (!this.candlestickSeries || !this.volumeSeries) return;

      const volumeData = data.map(d => ({
        time: d.time,
        value: d.volume || 0,
        color: d.close > d.open
          ? '#1cb45480' // Green with 50% transparency
          : '#e11d4880' // Red with 50% transparency
      }));

      this.candlestickSeries.setData(data);
      this.volumeSeries.setData(volumeData);
    },

    async fetchData(period) {
      try {
        const days = this.getPeriodDays(period);
        const chartData = await this.chartStore.fetchChartData(days, this.symbol);

        this.currentData = chartData; // Store the current data
        this.applyChartData(chartData);

      } catch (error) {
        console.error('Error in fetchData:', error);
      }
    },

    getPeriodDays(period) {
      const periodMap = {
        '15s': '1',
        '1m': '1',
        '5m': '1',
        '15m': '1',
        '30m': '1',
        '1h': '1',
        '4h': '7',
        '12h': '14',
        '1D': '30'
      };
      return periodMap[period] || '1';
    },

    handleResize() {
      if (!this.chart || !this.$refs.chartContainer) return;
      
      // Add a small delay to ensure proper rendering
      setTimeout(() => {
        const width = this.$refs.chartContainer.clientWidth;
        const height = this.$refs.chartContainer.clientHeight;
        
        if (width > 0 && height > 0) {
          this.chart.applyOptions({
            width,
            height
          });
        }
      }, 0);
    },

    updateChartTheme() {
      if (!this.chart) return;

      const theme = this.chartStore.getChartTheme;

      this.chart.applyOptions({
        layout: {
          background: { color: theme.background },
          textColor: theme.textColor,
        },
        grid: {
          vertLines: { color: theme.gridColor },
          horzLines: { color: theme.gridColor },
        },
        rightPriceScale: {
          borderColor: theme.borderColor,
        },
      });

      if (this.candlestickSeries) {
        this.candlestickSeries.applyOptions({
          upColor: theme.upColor,
          downColor: theme.downColor,
          wickUpColor: theme.wickUpColor,
          wickDownColor: theme.wickDownColor
        });
      }
    }
  },

  async mounted() {
    this.$nextTick(async () => {
      await this.initChart();
      
      // Setup ResizeObserver
      this.resizeObserver = new ResizeObserver(() => {
        this.handleResize();
      });
      
      if (this.$refs.chartContainer) {
        this.resizeObserver.observe(this.$refs.chartContainer);
      }
      
      await this.fetchData(this.period);
      document.querySelector("#tv-attr-logo").style.display = "none"
      document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"

      const marker = new Marker(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const ema = new EMA(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const rsi = new RSI(this.$refs.chartContainer, this.chart, this.candlestickSeries)

      console.log(' backtest chart', this.BACKTEST_CHART_DATA )
      
      // Sort candles by time in ascending order
      const sortedCandles = [...this.BACKTEST_CHART_DATA.candles].sort((a, b) => a.time - b.time);
      this.applyChartData(sortedCandles);

      const tradeEntries =[ ];
      for( let i=0; i< this.BACKTEST_CHART_DATA.trades.length; i++ ) {
        const trade = this.BACKTEST_CHART_DATA.trades[i]
        const side = trade.type == 'ORDER_TYPE_BUY' ? 'BUY' : 'SELL'
        const entry = {
          id:`#${i.toLocaleString()+1}`,
          time: trade.openTime/1000,
          price: trade.openPrice,
          color: side == 'BUY' ? '#1cb454' : '#e11d48',
          text: side == 'BUY' ? 'BUY' : 'SELL',
          info: trade,
          type: side == 'BUY' ? 'BUY' : 'SELL',
        }
        const exit = {
          id:`#${i.toLocaleString()+1} ${trade.profit > 0 ? `➡${trade.profit.toLocaleString()}`+'🏆' : `➡${trade.profit.toLocaleString()}`+'🐽' }`,
          time: trade.closeTime/1000,
          price: trade.closePrice,
          color: side == 'SELL'   ? '#1cb454' : '#e11d48',
          text: side == 'SELL' ? 'BUY' : 'SELL',
          info: trade,
          type: side == 'SELL' ? 'BUY' : 'SELL',
        }
        tradeEntries.push(entry)
        tradeEntries.push(exit)
      }


      const markerTrades = tradeEntries // this.BACKTEST_CHART_DATA.trades
        .sort((a, b) => a.time - b.time) // Sort trades by openTime
        .map((trade) => ({
          id: trade.id,
          time: trade.time,
          price: trade.price,
          color: trade.color,
          text: trade.text,
          info: trade,
          type: trade.type,
        }));

        //    
        ema.ema(5, sortedCandles, 'create');
        ema.ema(20, sortedCandles, 'create');
        ema.ema(200, sortedCandles, 'create');
        rsi.rsi(14, sortedCandles, 'create');



      console.log('marker trades', markerTrades)
      marker.addMarkers(markerTrades)
  
      window.addEventListener('resize', this.handleResize);
    });
  },

  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize);
    if (this.chart) {
      this.chart.remove();
      this.chart = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  }
}
</script>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 120px; /* Increased to accommodate RSI pane */
}

.lw-price-axis{
  font-size: 12px !important;
}

.legend {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
  display: flex;
  gap: 12px;
  padding: 8px;
  font-size: 12px;
  background-color: rgba(0, 0, 0, 0.8);
  color: #ffffff;
  border-radius: 4px;
  pointer-events: none; /* Prevent legend from interfering with chart interaction */
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.value {
  font-weight: bold;
  min-width: 60px; /* Prevent jumping when numbers change */
  display: inline-block;
}
</style>