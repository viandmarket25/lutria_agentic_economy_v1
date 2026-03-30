<template>

  <span class=" z-1 flex h-full justify-start p-0">
    <div ref="chartContainer" class=" z-1 overflow-hidden chart-container  w-full h-full">

    </div>
    <div class=" flex absolute w-[600px] ">
      <div
        class=" cursor-pointer z-40 rounded-[6px]  pl-[0.2px] pr-1 pb-0.5 ml-1.5  absolute  top-[0px]  flex items-center space-x-0.5 ">
        <Running v-if="false" class="w-10 mb-0.5 " />
      </div>
      <div
        class="   space-y-1 absolute flex flex-col justify-start items-start  min-w-[100px] top-[10px] left-1.5 z-10 ">
        <div class="
                    bg-theme-tertiary px-2
                    left-1.5 z-10 flex gap-x-1.5 py-0.5 text-[11px] rounded-[4px]
                    text-theme-secondary text-[10.3px] 
                    
                    ">
          <div>O: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'" class="min-w-[10px]">{{
            tooltipData.open.toLocaleString() }}</span></div>
          <div>H: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'" class="">{{
            tooltipData.high }}</span></div>
          <div>L: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'" class="">{{
            tooltipData.low }}</span></div>
          <div>C: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'" class="">{{
            tooltipData.close }}</span></div>
          <div>Vol: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'" class="">{{
            tooltipData.volume }}</span></div>
        </div>
        <span class=" flex  justify-start items-center ">
          <div class="  w-[160px]
                    bg-theme-tertiary px-2
                    flex gap-x-1.5 py-0.5 text-[11px] rounded-[4px]
                    text-theme-secondary text-[10.3px] 
                    ">
            <div>Cng: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'"
                class="min-w-[10px]">{{
                  tooltipData.change }}</span></div>
            <div>Cng%: <span :class="tooltipData.color == 'red' ? 'text-red-400' : 'text-green-500'" class="">{{
              tooltipData.changePct }}</span></div>
          </div>

          <DropdownBacktesterChartSettings 
          :content="''" 
          
          :onSelected="() => {
          }" 
          :displaySettings="displaySettings" 
          
          :dropdown="{
            note: '',
            useSearch: false,
            selected: 0,
            list: [{
              name: 'l'
            }]
          }" :callback="(item, index) => {
              displaySettings[index].active = !displaySettings[index].active
            }" />
        </span>
      </div>

    </div>
  </span>

  <!---v-show="showTooltip" -->


</template>

<script>
import DropdownBacktesterChartSettings from "@/backtesting/custom.components/dropdown.backtester.settings.vue"
import Running from "@/backtesting/custom.components/running.vue"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

import AlgoVisual from '@/lib/drawing-tools/algo.visual.js'
import { chartThemes } from '@/lib/drawing-tools/chart.themes';
import TradeEntry from '@/lib/drawing-tools/trade.entry';
import RRRCMarker from '@/lib/drawing-tools/rrr.canvas';
import RRRMarker from '@/lib/drawing-tools/rrr';
import NativeMarker from '@/lib/drawing-tools/marker.native';
import PlotMarker from '@/lib/drawing-tools/marker.plot';
import FootprintChart from '@/lib/drawing-tools/footprint-.js';
import WeekMarker from '@/lib/weekMarker';
import TradeSessions from '@/lib/trade-sessions';
import Marker from '@/lib/marker';
import EMA from '@/lib/ema';
import RSI from '@/lib/rsi';
import { useChartStore } from '@/stores/chart'
import { createChart } from 'lightweight-charts';
import { config } from 'process';
import { themeStore } from "@/stores/theme.js";
import DropdownBacktesterSettings from "@/backtesting/custom.components/dropdown.backtester.settings.vue"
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

  components: {
    DropdownBacktesterChartSettings,
    Accordion, AccordionContent, AccordionItem, AccordionTrigger,
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
    Running,

  },

  data() {
    return {
      displaySettings: [
        { label: 'Display History', key: 't-history', active: true },
        { label: 'Display RRR', key: 't-rrr', active: true },
        // { label: 'Display Supple & Demand zones', key: 'supplyDemand', active: false },
        // { label: 'Display Ask & Bid Footprint', key: 'askbidFootprint', active: false },
        // { label: 'Show Imbalance', key: 'askbidFootprint', active: false },
        // { label: 'Show High Volume Areas', key: 'highva', active: false },
        // { label: 'Display POC', key: 'poc', active: true },
        // { label: 'Display Whale orders', key: 'whales', active: false },

        // { label: 'Disable Playing Sound For Fills', key: 'disableFillSounds', active: false },
        // { label: 'Animate Order Book', key: 'animateOrderBook', active: true },
        // { label: 'Order Book Set Size on Click', key: 'orderBookClickSize', active: false },
        // { label: 'Show Buys and Sells on Chart', key: 'showTradesOnChart', active: true },
        // { label: 'Hide PNL', key: 'hidePNL', active: false },
        // { label: 'Show All Warnings', key: 'showAllWarnings', active: true }
      ],
      showTooltip: false,
      chart: null,
      candlestickSeries: null,
      volumeSeries: null,
      chartStore: useChartStore(),
      themeStateStore: themeStore(),
      currentData: null,
      resizeObserver: null,
      tooltipData: {
        open: '',
        high: '',
        low: '',
        close: '',
        volume: '',
      },
      chartThemes: chartThemes,
      theme: 'dark',
      footprintChart: null,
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

    attachVisuals(vdata) {
      this.chart.subscribeCrosshairMove(param => {
        if (!param.point || !param.time) {
          this.showTooltip = false;
          return;
        }

        const priceDataPoint = vdata.find(d => d.time === param.time);
        if (!priceDataPoint) {
          this.showTooltip = false;
          return;
        }
        const volumeDataPoint = vdata.find(d => d.time === param.time);
        const open = priceDataPoint.open;
        const close = priceDataPoint.close;
        const high = priceDataPoint.high;
        const low = priceDataPoint.low;

        // Determine candle color and type
        let color = 'gray';
        let candleType = 'neutral';
        if (close > open) {
          color = 'green';
          candleType = 'bullish';
        } else if (close < open) {
          color = 'red';
          candleType = 'bearish';
        }

        // Format time (assumes time is in seconds)
        const formattedTime = new Date(priceDataPoint.time * 1000)
          .toISOString()
          .slice(0, 16)
          .replace('T', ' '); // e.g. "2025-07-06 14:30"

        this.tooltipData = {
          time: formattedTime,
          open: open.toFixed(2),
          high: high.toFixed(2),
          low: low.toFixed(2),
          close: close.toFixed(2),
          change: (close - open).toFixed(2),
          changePct: ((close - open) / open * 100).toFixed(2) + '%',
          volume: (volumeDataPoint?.volume * close)?.toLocaleString() ?? 'N/A',
          candleType: candleType,
          color: color
        };

        this.showTooltip = true;
        this.updateTooltipPosition(param.point);
      });
    },

    ensureChartContainer() {
      if (!this.$refs.chartContainer) return false;
      if (!this.$refs.chartContainer.clientWidth || !this.$refs.chartContainer.clientHeight) return false;
      return true;
    },

    async initChart() {
      this.theme = this.themeStateStore.theme;
      if (!this.ensureChartContainer()) {
        this.$nextTick(() => this.initChart());
        return;
      }

      const theme = this.chartStore.getChartTheme;
      this.chart = createChart(this.$refs.chartContainer, {
        layout: {
          background: { color: 'transparent' }, // theme.background
          textColor: theme.textColor,
          fontSize: 10.4,
        },
        grid: {
          vertLines: { color: 'transparent' }, // theme.gridColor
          horzLines: { color: 'transparent' },
        },
        crosshair: {
          mode: 1,
          vertLine: {
            width: 1,
            color: 'rgba(224, 227, 235, 0.4)',
            style: 2, // 0
          },
          horzLine: {
            width: 1,
            color: 'rgba(224, 227, 235, 0.4)',
            style: 2, // 0
          },
        },
        rightPriceScale: {
          borderColor: theme.borderColor,
          // Add fixed scale settings
          mode: 1, // Normal mode (no logarithmic)
          autoScale: false,
          fixedLength: 5, // $5 for gold
          ticksVisible: true,
          borderVisible: true,
        },
        timeScale: {
          borderColor: theme.borderColor,
          timeVisible: true,
          secondsVisible: false,
          fixedRange: true,
          //  barSpacing: 20, // Make candles wider (default is usually 6)
          rightOffset: 12, // Add some right margin
          //  minBarSpacing: 12, // Ensure minimum width for candles
        },
        handleScale: false, // Disable mouse/touch scaling
        handleScroll: false, // Disable scrolling
      });

      const downColor = '#ff6330';
      const upColor = '#05a640'

      this.candlestickSeries = this.chart.addCandlestickSeries({
        priceScaleId: 'right',
        // upColor: theme.upColor,       // More balanced green
        // downColor: theme.downColor,     // More balanced red
        // borderVisible: false,
        // wickUpColor: theme.wickUpColor,   // Matching green for wicks
        // wickDownColor: theme.wickDownColor,  // Matching red for wicks

        // upColor: 'rgba(19, 243, 194, 1)',       // More balanced green
        // downColor: 'rgba(235, 94, 122,1)',     // More balanced red
        // borderVisible: false,
        // wickUpColor: 'rgba(19, 243, 194, 1)',   // Matching green for wicks
        // wickDownColor: 'rgba(235, 94, 122,1)',

        upColor: upColor,       // More balanced green
        downColor: downColor,     // More balanced red
        borderVisible: false,
        wickUpColor: upColor,   // Matching green for wicks
        wickDownColor: downColor,  // Matching red for wicks



        priceFormat: {
          type: 'custom',
          formatter: (price) => price.toFixed(this.symbol.toLowerCase().includes('btc') || this.symbol.toLowerCase().includes('xau') ? 2 : 2), // Ensures full precision (5 decimal places)
        },

      });

      // this.candlestickSeries = this.chart.addCandlestickSeries({
      //   upColor: '#1cb454',       // More balanced green
      //   downColor: '#e11d48',     // More balanced red
      //   borderVisible: false,
      //   wickUpColor: '#1cb454',   // Matching green for wicks
      //   wickDownColor: '#e11d48'  // Matching red for wicks
      // });

      this.volumeSeries = this.chart.addHistogramSeries({
        color: theme.upColor,
        priceScaleId: '',
        priceFormat: {
          type: 'volume',
          // precision: 2, // Number of decimal places
          //  minMove: 0.01, // Minimum price movement
        },
        // scaleMargins: {
        //   top: 0.1,
        //   bottom: 10,
        // }

      });

      this.volumeSeries.priceScale().applyOptions({
        scaleMargins: {
          top: 0.82,
          bottom: 0,
        },
      });


      // :::::::: price scale settings
      this.candlestickSeries.priceScale().applyOptions({
        borderVisible: false,
        borderColor: "#f1f1f1",
        autoScale: true,
        // scaleMargins: {
        //     top: 0.3, // leave some space for the legend
        //     bottom: 0.28,
        // },

      });

      this.chart.applyOptions({
        handleScale: true,
        handleScroll: true,
        watermark: {
          visible: true,
          fontSize: 11,
          horzAlign: 'center',
          vertAlign: 'center',
          color: theme.watermarkTextColor,
          text: '© unperp.fun',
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
      //this.chart.timeScale().fitContent();
      this.chart.timeScale().applyOptions({
        // learning to find best scaling 70 good
        barSpacing: 3.4, // default is 6–8; higher = wider candles
        //minBarSpacing: 62,
      });

      this.handleResize();

    },

    applyChartData(data) {
      const theme = this.chartStore.getChartTheme;
      console.log(data)
      if (!this.candlestickSeries || !this.volumeSeries) return;

      const volumeData = data.map(d => ({
        time: d.time,
        value: d.volume || 0,
        color: d.close > d.open
          ? '#1cb45480' // Green with 50% transparency
          : '#e11d4880' // Red with 50% transparency
      }));

      // const volumeData = data.map(d => ({
      //   time: d.time,
      //   value: d.volume || 0,
      //   color: d.close > d.open
      //     ?  'rgba(45,211,49,1)' //'#1cb45480' // Green with 50% transparency
      //     :  'rgba(222,123,34,1)' //'#e11d4880' // Red with 50% transparency
      // }));

      this.candlestickSeries.setData(data);
      this.volumeSeries.setData(volumeData);
    },

    async fetchData(period) {
      try {
        const days = this.getPeriodDays(period);
        // const chartData = await this.chartStore.fetchChartData(days, this.symbol);

        // this.currentData = chartData; // Store the current data
        // this.applyChartData(chartData);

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
          // this.chart.timeScale().fitContent();
        }
      }, 0);
    },

    updateTooltipPosition(point) {
      const chartContainer = this.$refs.chartContainer;
      const rect = chartContainer.getBoundingClientRect();
      const tooltipWidth = 120;
      const tooltipHeight = 120;

      let left = point.x + 10;
      let top = point.y + 10;

      if (left + tooltipWidth > rect.width) {
        left = point.x - tooltipWidth - 10;
      }
      if (top + tooltipHeight > rect.height) {
        top = point.y - tooltipHeight - 10;
      }

      this.tooltipStyle = {
        left: `${left}px`,
        top: `${top}px`
      };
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

      //await this.fetchData(this.period);
      document.querySelector("#tv-attr-logo").style.display = "none"
      document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"

      const marker = new NativeMarker(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const plotmarker = new PlotMarker(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const rrrMarker = new RRRCMarker(this.$refs.chartContainer, this.chart, this.candlestickSeries,
        {
          theme: {
            active: this.theme,
            options: this.chartThemes
          }
        })
             const tradeEntry = new TradeEntry(this.$refs.chartContainer, this.chart, this.candlestickSeries,
        {
          theme: {
            active: this.theme,
            options: this.chartThemes
          }
        })

      const algoVisual = new AlgoVisual(this.$refs.chartContainer, this.chart, this.candlestickSeries,
        {
          theme: {
            active: this.theme,
            options: this.chartThemes
          }
        })
      // const rrrcMarker = new RRRCMarker(this.$refs.chartContainer, this.chart, this.candlestickSeries,
      //   {
      //     theme: {
      //       active: this.theme,
      //       options: this.chartThemes
      //     }
      //   })


      const ema = new EMA(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const rsi = new RSI(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const weekMarker = new WeekMarker(this.$refs.chartContainer, this.chart, this.candlestickSeries)
      const tradeSessions = new TradeSessions(this.$refs.chartContainer, this.chart)
      console.log(' backtest chart', this.BACKTEST_CHART_DATA)
      // Initialize footprint chart
      this.footprintChart = new FootprintChart(this.$refs.chartContainer, this.chart, this.candlestickSeries);
      const sortedCandles = [...this.BACKTEST_CHART_DATA.candles].sort((a, b) => a.time - b.time);
      this.applyChartData(sortedCandles);
      this.attachVisuals(sortedCandles);


      //    
      // ema.ema(5, sortedCandles, 'create');
      // ema.ema(20, sortedCandles, 'create');
      ema.ema(200, sortedCandles, 'create');
      ema.ema(50, sortedCandles, 'create');
      // -----------------------
      const DRAWING_POINTS = this.BACKTEST_CHART_DATA.drawings.points.slice(this.BACKTEST_CHART_DATA.drawings.length - 5, this.BACKTEST_CHART_DATA.drawings.length);
      const DRAWING_ZONES = this.BACKTEST_CHART_DATA.drawings.zones;

      console.log(DRAWING_POINTS.length)
      algoVisual.setPoints(DRAWING_POINTS);
      algoVisual.setZones(DRAWING_ZONES);


      //    algoVisual.setPoints( [
      //      { time: ap.time, price: ap.close }, 
      //    ])

      //      algoVisual.setZones(
      //       [
      //                 { fromTime: ap2.time, fromPrice: ap2.low,
      // toTime: ap3.time,   toPrice: ap2.low-0.5 },  
      //    { fromTime: ap4.time, fromPrice: ap4.low,
      // toTime: ap5.time,   toPrice: ap4.low-5 }, 

      //       ]
      //      )

      //rsi.rsi(14, sortedCandles, 'create');
      // Add week marker lines
      //   if (weekMarker) {
      //  weekMarker.addWeekLines(sortedCandles);
      // }
      //console.log('marker trades', this.BACKTEST_CHART_DATA.trades )
      //marker.addMarkers( this.BACKTEST_CHART_DATA.trades )
      if (this.displaySettings[0].active) {
        tradeEntry.plotTrades(this.BACKTEST_CHART_DATA.trades)
        rrrMarker.plotTrades(this.BACKTEST_CHART_DATA.trades)

      }

      //rrrcMarker.plotTrades(this.BACKTEST_CHART_DATA.trades)
      //plotmarker.addMarkers( this.BACKTEST_CHART_DATA.trades )
      //marker.addMarkers(markerTrades)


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
    if (this.footprintChart) {
      this.footprintChart.destroy();
      this.footprintChart = null;
    }

  }
}
</script>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 120px;
  /* Increased to accommodate RSI pane */
}

.lw-price-axis {
  font-size: 12px !important;
}


.legendx {
  position: absolute;
  top: 3px;
  left: 10px;
  z-index: 2;
  display: flex;
  gap: 12px;
  padding: 1px;
  font-size: 11px;
  border-radius: 4px;
  pointer-events: none;
  /* Prevent legend from interfering with chart interaction 
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  */
}

.tv-lightweight-charts {
  z-index: 100;
}
</style>