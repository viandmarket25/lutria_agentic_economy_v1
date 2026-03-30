<template>
  <!---- 
      fixed w-full inset-0  bg-opacity-70  flex justify-center items-center z-50 
      w-12/12 lg:w-11/12 
  -->
  <div v-if="isOpen" class="fixed w-full inset-0  bg-opacity-70  flex justify-center items-center z-50">
    <div class=" w-12/12 lg:w-11/12  bg-theme-primary p-0 h-screen lg:max-w-[1100px] ">
    
      <div class=" flex  items-center relative   h-[calc(100vh-140px)]  lg:h-[calc(100vh-140px)] overflow-hidden">
        
        <div class="absolute mx-1 my-3 top-2 lg:left-4 w-[200px]  rounded-lg z-50">
          <!-- Header Section -->
          <div class=" px-3 py-2 ">
            <div class="flex items-center justify-between">
              <!-- Trading Pair and Timeframe -->
              <div class="flex items-center space-x-2">
                <span class="text-[13px] font-medium text-theme-primary">{{ tradeInfo.pair }}</span>
                <span class="text-[10px] px-2 py-0.5 rounded-sm bg-theme-tertiary text-theme-secondary">
                  M1
                </span>

                <span class="text-[10px] px-2 py-0.5 rounded-sm bg-theme-tertiary text-theme-secondary">
                  <svg class=" w-3 h-3 inline-flex text-yellow-400 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd" />
</svg>
 2 hrs
                </span>
              </div>
            
            </div>
          </div>
        </div>
        
        <div v-if="isOpen" ref="chartContainer"
          class=" mt-4 w-screen  z-40 lg:w-full h-[calc(100vh-140px)]  lg:h-[calc(100vh-130px)] overflow-hidden"></div>
        <!-- Floating Legend Panel -->
      
      </div>

      <!-- Header -->
      <div class="flex justify-between items-center my-4 p-2 mx-2">
        <div class="flex items-center space-x-4">
          <div class="relative">
            <div class="h-[32px] w-[32px] rounded-lg overflow-hidden ring-2 ring-theme-primary  ">
              <span v-if="TRAvatar" v-html="TRAvatar({ seed: tradeInfo.trader }, 'male')"></span>
            </div>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <span class="text-[12px] font-semibold text-theme-secondary">FxHunterz{{ tradeInfo.trader }}</span>
              <span class="text-[10px] text-accent">1:7{{ tradeInfo.riskRatio }}RR🔥</span>
            </div>
            <div class="flex items-center space-x-2 text-[10px]">
              <span class="text-zinc-500">{{ tradeInfo.totalTrades }} trades</span>
              <span class="text-zinc-500">•</span>
              <span class="text-zinc-400">{{ tradeInfo.winRate }}% wins</span>
            </div>
          </div>
        </div>
        <!-- Trade Controls -->
        <div class="flex items-center space-x-2 lg:pr-20 ">
          <button @click="downloadTradeCard"
            class="flex items-center  text-white rounded-lg px-2 py-1 text-sm hover:bg-accent/90">
            <svg class="w-4 h-4 text-theme-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="currentColor">
              <path fill-rule="evenodd"
                d="M9.75 6.75h-3a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3h7.5a3 3 0 0 0 3-3v-7.5a3 3 0 0 0-3-3h-3V1.5a.75.75 0 0 0-1.5 0v5.25Zm0 0h1.5v5.69l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72V6.75Z"
                clip-rule="evenodd" />
              <path
                d="M7.151 21.75a2.999 2.999 0 0 0 2.599 1.5h7.5a3 3 0 0 0 3-3v-7.5c0-1.11-.603-2.08-1.5-2.599v7.099a4.5 4.5 0 0 1-4.5 4.5H7.151Z" />
            </svg>
            <span></span>
          </button>
          <button @click="shareOnTwitter"
            class="flex items-center  text-white rounded-lg px-2 py-1 text-sm hover:bg-accent/90">
            <svg class="w-4 h-4 text-theme-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="currentColor">
              <path fill-rule="evenodd"
                d="M15.75 2.25H21a.75.75 0 0 1 .75.75v5.25a.75.75 0 0 1-1.5 0V4.81L8.03 17.03a.75.75 0 0 1-1.06-1.06L19.19 3.75h-3.44a.75.75 0 0 1 0-1.5Zm-10.5 4.5a1.5 1.5 0 0 0-1.5 1.5v10.5a1.5 1.5 0 0 0 1.5 1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V10.5a.75.75 0 0 1 1.5 0v8.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V8.25a3 3 0 0 1 3-3h8.25a.75.75 0 0 1 0 1.5H5.25Z"
                clip-rule="evenodd" />
            </svg>
            <span></span>
          </button>
          <button @click="[closePopup(),]" class="p-2 rounded-lg hover:bg-theme-hover">
            <svg class="w-4 h-4 text-theme-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <!-- Footer -->
      <div class=" flex justify-center  bottom-0 w-full p-4  ">
        <div class="text-center text-[10px] text-theme-tertiary">
          © fxmilens.in
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TradeArea from '@/lib/trade-area';
import TraderPosition from './chart-trader-position.vue'
import html2canvas from 'html2canvas'
import { createChart } from 'lightweight-charts';
export default {
  name: 'PositionPreviewChart',
  props: {
    isOpen: Boolean,
    tradeInfo: Object,
    theme: {
      type: String,
      default: 'dark',
      validator: (value) => ['dark', 'light'].includes(value)
    }
  },
  components: {
    TraderPosition,
  },
  data() {
    return {
      positionCandles: null,
      chart: null,
      candleSeries: null,
      showLegend: true,
      ConfTheme:null,
      chartThemes: {
        dark: {
          upColor: 'rgba(38, 166, 154, 0.5)',
          downColor: 'rgba(239, 83, 80, 0.8)',
          wickUpColor: 'rgba(38, 166, 154, 0.5)',
          wickDownColor: '#ef5350',
          background: 'rgba(24, 24, 31, 1)',
          textColor: '#D9D9D9',
          gridColor: '#202020',
          borderColor: '#27293d',
          positionRadius:'6px',
          positionBorderColor:'#aaa',
          positionTextColor: '#f1f1f1',
          positionBackgroundColor: 'rgba(17, 17, 17, 0.51)',
          watermarkTextColor: 'rgba(255, 255, 255, 0.5)',
        },
        light: {
          upColor: '#26a69a',
          downColor: '#ef5350',
          wickUpColor: '#26a69a',
          wickDownColor: '#ef5350',
          background: '#FFFFFF',
          textColor: '#131722',
          gridColor: '#fafafa',
          borderColor: '#dddddd',
          //positionTextColor: '#404040',
          positionBackgroundColor: '#fdfdfd',
          positionRadius:'6px',
          positionBorderColor:'#aaa',
          positionTextColor: '#404040',
         // positionBackgroundColor: 'rgba(17, 17, 17, 0.81)',
          watermarkTextColor: 'rgba(0, 0, 0, 0.3)',
        }
      }
    };
  },
  methods: {
    async downloadTradeCard() {
      const element = this.$refs.chartContainer
      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 2,
        logging: false,
        useCORS: true
      })
      const link = document.createElement('a')
      link.download = `trade-${this.tradeInfo.pair}-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    },

    shareOnTwitter() {
      const text = `Check out my ${this.tradeInfo.type} trade on ${this.tradeInfo.pair} with ${this.tradeInfo.profit}% profit! 🚀`
      const url = window.location.href
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
    },
    async initializeChart(candles) {
      // if (!this.$refs.chartContainer) return;
      const theme = this.chartThemes[this.theme];
      this.ConfTheme = theme;
      return new Promise((resolve) => {
        this.$nextTick(() => {
          this.chart = createChart(this.$refs.chartContainer, {
            width: this.$refs.chartContainer.offsetWidth,
            height: this.$refs.chartContainer.clientHeight,
            layout: {
              background: { color: theme.background },
              textColor: theme.textColor,
            },
            grid: {
              vertLines: { color: theme.gridColor },
              horzLines: { color: theme.gridColor },
            },
            rightPriceScale: {
              borderColor: theme.gridColor,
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
            timeScale: {
              timeVisible: true,
              secondsVisible: true,
              borderColor: this.theme.gridColor,
              fixLeftEdge: true,
              fixRightEdge: true,
              rightOffset: 12,
              barSpacing: 1,
              minBarSpacing: 0.01,
              // lockVisibleTimeRangeOnResize: true,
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
          const timeScale = this.chart.timeScale();
          // Find the min and max times from candles
          const times = candles.map(c => c.time);
          const minTime = Math.min(...times);
          const maxTime = Math.max(...times);
          console.log('Time range:', {
            minTime: new Date(minTime * 1000).toLocaleString(),
            maxTime: new Date(maxTime * 1000).toLocaleString()
          });
          // First fit content
          timeScale.fitContent();
          // Then set visible range
          setTimeout(() => {
            timeScale.setVisibleRange({
              from: minTime - (86400 * 2),
              to: maxTime + (86400 * 2)
            });
            resolve();
          }, 100);

          timeScale.applyOptions({
            rightBarStaysOnScroll: true,
            lockVisibleTimeRangeOnResize: true
          });
          this.chart.applyOptions({
            rightPriceScale: {
              visible: true,
              borderColor: theme.gridColor,
            },
            leftPriceScale: {
              visible: false,
              borderColor: theme.gridColor,
            },
          });
          this.addCandlestickSeries(candles)
          resolve();
        });
      });

      //this.addCandlestickSeries();
    },
    addCandlestickSeries(candles) {
      this.candleSeries = this.chart.addCandlestickSeries({
        priceScaleId: 'right',
        upColor: this.ConfTheme.upColor , //'#26a69a',
        downColor: this.ConfTheme.downColor, //'#ef5350',
        borderVisible: false,
        wickUpColor: this.ConfTheme.wickUpColor,
        wickDownColor: this.ConfTheme.wickDownColor,
        priceFormat: {
          type: 'custom',
          formatter: (price) => price.toFixed(this.tradeInfo.pair.toLowerCase().includes('btc') ? 2 : 6), // Ensures full precision (5 decimal places)
        },
      });

      if (candles) {
        this.candleSeries.priceScale().applyOptions({
          borderVisible: true,
          borderColor: "#f1f1f1",
          autoScale: true,
          scaleMargins: {
            top: 0.3, // leave some space for the legend
            bottom: 0.28,
          },
        });
        this.candleSeries.setData(candles);
      }
    },
    toggleLegend() {
      this.showLegend = !this.showLegend;
    },
    closePopup() {
      //this.chart.remove() 
      this.$emit('close');
    }
  },
  async mounted() {
    // ::::::::: M1 99, length-100
    if (this.isOpen) {
      // :::::::::: using 1minute to show more trade area 🤯
      this.QSignal.publish({
        topic: 'position-candles',
        data: {
          options: {
            symbol: this.tradeInfo.raw.symbol,
            timeframe: 'M1',
            time_open: this.tradeInfo.raw.time_open,
            time_close: this.tradeInfo.raw.time_close,
            spread: 0.00020,
          }
        }
      });

      this.QSignal.subscribe('position-candles', async (data) => {
        //console.log('position-candles', data);
        //this.chartData = data.data.candles;
        const trade = this.tradeInfo.raw;
        trade['type'] = trade.type == 0 ? 'ORDER_TYPE_BUY' : 'ORDER_TYPE_SELL';
        trade['openPrice'] = trade.price_open;
        trade['closePrice'] = trade.price_close;
        trade['openTime'] = Math.floor(trade['time_open'])
        trade['closeTime'] = Math.floor(trade['time_close'])
        let beforeIndex, afterIndex

        const candles = data.data.candles.allCandles;
        let sl
        let tp
        function getPriceBelowMinCandle(candles, startIndex, endIndex) {
          /**
           * Finds the candle with the minimum price based on its 'low' value
           * within a specified range of indexes and returns a price slightly lower than that.
           *
           * @param {Array} candles - An array of candle objects.
           * @param {number} startIndex - The starting index of the range (inclusive).
           * @param {number} endIndex - The ending index of the range (inclusive).
           * @returns {number} - A price slightly lower than the minimum candle's 'low' value in the range.
           */
          if (!candles || candles.length === 0) {
            throw new Error("The candle list is empty.");
          }
          if (startIndex < 0 || endIndex >= candles.length || startIndex > endIndex) {
            throw new Error("Invalid index range.");
          }
          // Extract the subarray of candles based on the specified range
          const rangeCandles = candles.slice(startIndex, endIndex + 1);
          // Find the candle with the minimum 'low' value in the range
          const minCandle = rangeCandles.reduce((min, candle) => {
            return candle.low < min.low ? candle : min;
          });
          // Get the minimum price (low value) and reduce it slightly
          const minPrice = minCandle.low;
          const slightlyLowerPrice = minPrice - 0.0001; // Adjust this value as needed
          return slightlyLowerPrice;
        }

        function getPriceAboveMaxCandle(candles, startIndex, endIndex) {
        /**
         * Finds the candle with the maximum price based on its 'high' value
         * within a specified range of indexes and returns a price slightly higher than that.
         *
         * @param {Array} candles - An array of candle objects.
         * @param {number} startIndex - The starting index of the range (inclusive).
         * @param {number} endIndex - The ending index of the range (inclusive).
         * @returns {number} - A price slightly higher than the maximum candle's 'high' value in the range.
         */
        if (!candles || candles.length === 0) {
          throw new Error("The candle list is empty.");
        }
        if (startIndex < 0 || endIndex >= candles.length || startIndex > endIndex) {
          throw new Error("Invalid index range.");
        }
        // Extract the subarray of candles based on the specified range
        const rangeCandles = candles.slice(startIndex, endIndex + 1);
        // Find the candle with the maximum 'high' value in the range
        const maxCandle = rangeCandles.reduce((max, candle) => {
          return candle.high > max.high ? candle : max;
        });
        // Get the maximum price (high value) and increase it slightly
        const maxPrice = maxCandle.high;
        const slightlyHigherPrice = maxPrice + 0.0001; // Adjust this value as needed
        return slightlyHigherPrice;
      }



        let totalAfterCandles = []
        for( let i=0; i<candles.length; i++){
          if( candles[i]['position'] == 'after'){
            totalAfterCandles.push( candles[i] )
          }
        }

        beforeIndex = 99;
        afterIndex = totalAfterCandles.length;
        console.log(' totalAfterCandles >> ', totalAfterCandles.length)
        console.log('data.data.candles.allCandles >>>>> ', data.data.candles.allCandles, data.data.candles.allCandles.length )
        console.log('candles: >>>>>>',candles)

        if (trade['type'] == 'ORDER_TYPE_BUY') {
          // buy
          if (trade.profit > 0) {
            // profit
            sl = trade.stop_loss == 0? getPriceBelowMinCandle(candles, beforeIndex, candles.length - afterIndex ): trade.stop_loss ;
            //tp = trade.take_profit == 0? 0: trade.take_profit ;

            tp = trade.take_profit == 0? trade.closePrice: trade.take_profit ;
            //sl = // getPriceBelowMinCandle(candles, beforeIndex, candles.length - afterIndex );
          } else {
            sl = trade.stop_loss == 0? trade.closePrice: trade.stop_loss ;
            tp = trade.take_profit == 0? getPriceAboveMaxCandle(candles, beforeIndex, candles.length - afterIndex ):  trade.openPrice;
            //tp = // getPriceAboveMaxCandle(candles, beforeIndex, candles.length - afterIndex );

          }

        } else if (trade['type'] == 'ORDER_TYPE_SELL') {
          // sell
          if (trade.profit > 0) {
            sl = trade.openPrice;
            tp = trade.closePrice;
          } else {
            sl = trade.openPrice;
            tp = trade.closePrice;
          }
        }

        // ::::::::::::: check but or sell find sl and t
        trade['takeProfit'] = tp //trade.tp ? trade.tp : tp;
        trade['stopLoss'] =  sl // trade.sl ? trade.sl : sl;
        this.positionCandles = {
          candles: data.data.candles.allCandles,
          history: [
            trade,
          ],
          config: {
            symbol: "GBPUSDm",
            timeframe: "M15",
            minimumVolume: 1,
            trendTradingEnabled: true,
            startDate: "2023-01-01T00:00:00",
            endDate: "2023-01-02T00:00:00",
            maxDrawdown: 5,
            maxOpenTrades: 10
          },
          symbol: 'GBPUSDm',
          timeframe: 'M15',
          statement: {},
          theme: {
            active: this.theme,
            options: this.chartThemes
          },
        };
        
        for (let i = 0; i < candles.length; i++) {
          let ot = candles[i].time;
          candles[i].time = candles[i].time / 1000
          if (i == 0) {
            console.log('Original timestamp:', ot, 'As date (before conversion):', new Date(ot).toLocaleString(),
              'candle time: ', candles[i].time, new Date(candles[i].time).toLocaleString())
          }
        }
        console.log('candles', candles);
        this.chart = null;
        await this.initializeChart(candles);

      document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display="none"
        const tradeArea = new TradeArea(
          this.$refs.chartContainer,
          this.chart,
          this.candleSeries,
          {
            tp: trade.tp ? trade.tp : 0,
            sl: trade.sl ? trade.sl : 0,
            theme: {
              active: this.theme,
              options: this.chartThemes
            }
          }
        )
        setTimeout(async () => {
          //const pos = tradeArea.getCandlesPosition(candles)
          //console.log('pos: ',pos)
          /*
          const tradePosTimes ={
            entry: candles[101].time,
            exit: candles[candles.length-100].time
          }
          */
          console.log('before using candle time: >> ', trade['openTime'], '====', trade['closeTime'])
          trade['openTime'] = candles[beforeIndex].time
          trade['closeTime'] = candles[candles.length-afterIndex].time
          console.log('after using candle time: >> ', trade['openTime'], '====', trade['closeTime'])
          //tradeArea.plotCandlePositions(candles)
          //console.log( candles[0], candles[7], trade )
          // tradeArea.plotTrades([trade])
          await tradeArea.plotTrades([trade])
        }, 100)
        //this.addCandlestickSeries( candles)
        // console.log('positionCandles', this.positionCandles);

        //this.initializeChart();
      });
    }
    window.addEventListener('resize', this.handleResize);
  },

  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize);
    if (this.chart) {
      this.chart.remove();
    }
  },

  watch: {
    theme: {
      handler() {
        if (this.chart) {
          this.chart.remove();
          this.initializeChart();
        }
      }
    }
  }
};
</script>
<style scoped></style>