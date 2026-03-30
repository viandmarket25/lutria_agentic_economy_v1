<template>
    <div>
        <div v-if="false" class="legend  p-3  border-b border-gray-200">
            <select v-model="selectedSymbol" @change="updateChart" class="bg-transparent">
                <option v-for="symbol in symbols" :key="symbol" :value="symbol">{{ symbol }} </option>

            </select> <svg v-if="false" class=" w-4 h-4 " viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" />
            </svg>

            <span>{{ legendText }}</span>
            <div class="timeframes flex gap-1">
                <button v-for="timeframe in timeframes" :key="timeframe" class=" rounded-md px-3 py-1 text-[13px] "
                    :class="selectedTimeframe === timeframe ? 'bg-gray-200 font-semibold text-gray-900 ' : ''"
                    @click="changeTimeframe(timeframe)">
                    {{ timeframe }}
                </button>
            </div>
        </div>


        <div class="flex">



        <div class="chart-container ">
            <div ref="candlestickContainer" class="chart overflow-hidden " title="Candlestick Chart"></div>

            <!-- Markers are positioned absolutely based on price -->
            <div v-if="markers.length > 0" class="markers-container">
                <div
                    v-for="(marker, index) in markers"
                    :key="index"
                    class="marker"
                    :style="marker.style"
                >
                    {{ marker.text }}
                </div>
            </div>



            <!---v-show="showTooltip" -->
            <div v-show="showTooltip" class="custom-tooltip top-0 relative " :style="tooltipStyle">
                <div class="tooltip-header">{{ selectedSymbol }} <span  class="font-medium">{{ tooltipData.close }}</span></div>
                <div v-if="false" class=" text-[22px] font-normal relative -left-[2px] my-1 ">{{ tooltipData.close }}</div>
                <div class="tooltip-content">
                    <div>O: {{ tooltipData.open }}</div>
                    <div>H: {{ tooltipData.high }}</div>
                    <div>L: {{ tooltipData.low }}</div>
                    <div>C: {{ tooltipData.close }}</div>
                    <div>Vol: {{ tooltipData.volume }}</div>
                </div>
            </div>
        </div>





        <div v-if="false" class=" bg-[#fdfdfd] px-6 py-6 h-[300px]">
    <form @submit.prevent="startBacktest" class="">

    
        <div class="space-y-4">

                      <div>
                        <label class="block text-sm font-medium text-gray-700">Date Range</label>
                        <div class="mt-1 grid grid-cols-2 gap-2">
                          <input 
                            type="datetime-local" 
                            v-model="config.startDate"
                            class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          >
                          <input 
                            type="datetime-local" 
                            v-model="config.endDate"
                            class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          >
                        </div>
                      </div>
                      
                      <!-- Symbol with Suggestions -->
                      <div>
                        
  
                
  
                      <!-- Capital Settings -->
                      <div class="space-y-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700">Initial Capital</label>
                          <div class="mt-1 relative rounded-md shadow-sm">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <span class="text-gray-500 sm:text-sm">$</span>
                            </div>
                            <input 
                              type="number" 
                              v-model.number="config.initialBalance"
                              class="block w-full pl-7 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                            >
                          </div>
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700">Position Size</label>


        <div class="mt-1 grid grid-cols-2 gap-2">
            <div class="mt-1 relative rounded-md shadow-sm">
                            <input 
                              type="number" 
                              v-model.number="config.minimumVolume"
                              class="block w-full pr-12 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                            >
                            <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                              <span class="text-gray-500 sm:text-sm">%</span>
                            </div>
                          </div>



            </div>
                      
                        </div>
                      </div>
                    </div>

</div>




      <!-- Symbol Selection -->
      <div class="">
        <label for="symbol" class="block text-sm font-medium text-gray-700 mb-2">
          Symbol
        </label>

        <div class="mt-1 grid grid-cols-2 gap-2">
            <select 
          v-model="config.symbol" 
          id="symbol"
          class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option v-for="symbol in symbols" :key="symbol" :value="symbol">
            {{ symbol }}
          </option>
        </select>
  
        <select 
          v-model="config.timeframe" 
          id="timeframe"
          class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option v-for="tf in timeframes" :key="tf" :value="tf">
            {{ tf }}
          </option>
        </select>
                        </div>


     
      </div>

  


    

   

      <!-- Submit Button -->
      <div v-if="false" class="mb-4">
        <button 
          @click="startBacktest()"
          class="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="!isFormValid"
        >
          Start Backtest
        </button>
      </div>
    </form>
  </div>




        </div>




    </div>
</template>

<script>

import OrderFlow from  "./order-flow.vue";
import { createChart } from "lightweight-charts";
import { StreamController, stream, reader } from "@/lib/streams.js"

export default {
    name: "LiveBacktesterChart",
    props:{
        chartDataProp:{
            type: Object,
            required: true
        },
        strategy:{
            type: Object,
            required: true

        },
        
    },
    data() {
        return {
            _currentCandle: null,
            config: {
                symbol: "XRPUSDm",
                timeframe: "M1",
                minimumVolume: 1,
                trendTradingEnabled: true,
                startDate: "2023-01-01T00:00:00",
                endDate: "2023-01-02T00:00:00",
                maxDrawdown: 5,
                maxOpenTrades: 10
            },
            
            markers: [], // Stores marker data (Entry, Exit, TP, SL)
     
            chartData: [], 

            trades :[],
            emas: {},

            candlestickChart: null,
            candlestickSeries: null,
            areaSeries: null,
            volumeSeries: null,
            emaShortSeries: null,
            emaLongSeries: null,
            legendText: "",
            selectedSymbol: "GBP/USD",
            selectedTimeframe: "15M",
            symbols: ["GBPUSDm", "EURUSDm", "USDJPYm"],
            timeframes: ["D1", "H4", "H1", "M15", "M5", "M1"],
            market: [],
            showTooltip: false,
            tooltipData: {
                open: '',
                high: '',
                low: '',
                close: '',
                volume: '',
            },
            tooltipStyle: {
                left: '0px',
                top: '0px'
            },
            updateInterval: null,
            updateSpeed: 1000,
            currentIndex: 0,
            lastUpdateTime: null,
            infoBoxUI:{ }
        };
    },

    components: {
        OrderFlow
    },

    computed: {
        isFormValid() {
        return (
            this.config.symbol &&
            this.config.timeframe &&
            this.config.minimumVolume > 0 &&
            this.config.startDate &&
            this.config.endDate &&
            new Date(this.config.startDate) < new Date(this.config.endDate)
        )
        }
    },

    methods: {
        formatDateTime(date) {
            return date.toISOString().slice(0, 16) // Format for datetime-local input
        },

        startBacktest() {
            if (!this.isFormValid) return

            // Convert dates to milliseconds for API
            const formData = {
                ...this.config,
                startDate: new Date(this.config.startDate).getTime(),
                endDate: new Date(this.config.endDate).getTime()
            }

            // Emit event with form data
            //this.$emit('start-backtest', formData)

            this.config.startDate = new Date(this.config.startDate) //.getTime()
            this.config.endDate = new Date(this.config.endDate) //.getTime()

            this.QSignal.publish({
                topic: 'backtest-run',
                data: { 
                    text: '🔻 ea signals',
                    config: JSON.stringify(this.config),

                },
           
            });


        },

        initializeCharts() {
            /*
            // update the most recent bar
            areaSeries.update({ time: '2018-12-31', value: 25 });
            candlestickSeries.update({ time: '2018-12-31', open: 109.87, high: 114.69, low: 85.66, close: 112 });

            // creating the new bar
            areaSeries.update({ time: '2019-01-01', value: 20 });
            candlestickSeries.update({ time: '2019-01-01', open: 112, high: 112, low: 100, close: 101 });
            */
            this.candlestickChart = createChart(this.$refs.candlestickContainer, {
                width: this.$refs.candlestickContainer.offsetWidth,
                height: 480,
                layout: {
                    fontSize: 12, 
                    background: { color: "#fdfdfd" },
                    textColor: "#333333"
                },
                grid: {
                    
                    vertLines: { color: "#f1f1f1" },
                    horzLines: { color: "#f1f1f1" },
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
                    borderColor: "#f1f1f1",
                    fixLeftEdge: true,
                    fixRightEdge: false,
                    rightOffset: 15,
                    barSpacing: 6,
                    minBarSpacing: 0.1,
                  
                   // lockVisibleTimeRangeOnResize: true,
                },
               
                handleScroll: true,
                handleScale: true,
            });

            this.volumeSeries = this.candlestickChart.addHistogramSeries({
                priceFormat: { type: 'volume' },
                priceScaleId: '',
            });

            this.volumeSeries.priceScale().applyOptions({
                scaleMargins: {
                    top: 0.82,
                    bottom: 0,
                },
            });

            /*
            this.emaShortSeries = this.candlestickChart.addLineSeries({
                color: "#26a69a",
                lineWidth: 2,
            });

            this.emaLongSeries = this.candlestickChart.addLineSeries({
                color: "#FF5722",
                lineWidth: 2,
            });
            */
        
            //const { priceData, volumeData } = this.getMockForexData( this.selectedTimeframe);
           
            const priceData =[ ]
            const volumeData= [ ]
            this.market.priceData = priceData;
            this.market.volumeData = volumeData;

            this.candlestickSeries = this.candlestickChart.addCandlestickSeries({
                priceScaleId: 'right',
                
                upColor: "#202020",
                downColor: "#aaa",
                wickUpColor: "#202020",
                wickDownColor: "#aaa",
                borderVisible: false,
                
                
                priceFormat: {
                    type: 'custom',
                    formatter: (price) => price.toFixed(this.selectedSymbol.toLowerCase().includes('btc')? 2: 6), // Ensures full precision (5 decimal places)
                },
                /*
                upColor: "#26a69a",
                downColor: "#ef5350",
                wickUpColor: "#26a69a",
                wickDownColor: "#ef5350",
                */
       
            });

            this.areaSeries = this.candlestickChart.addAreaSeries({
                topColor: 'rgba(239, 83, 80, 0)',
                bottomColor: 'rgba(239, 83, 80, 0)',
                lineColor: 'rgba(239, 83, 80, 0)',
                lineWidth: 2,
                crossHairMarkerVisible: false,
                priceLineVisible: false,
                lastValueVisible: false,
                // Optional: make it appear behind the candlesticks
                priceScaleId: 'right',
            });


            this.candlestickSeries.setData(this.market.priceData);

            this.candlestickChart.applyOptions({
                rightPriceScale: {
                    visible: true,
                },
                leftPriceScale: {
                    visible: false,
                },
            });

            // :::::::: price scale settings
            this.candlestickSeries.priceScale().applyOptions({
                borderVisible: true,
                borderColor: "#f1f1f1",
                autoScale:true,
                scaleMargins: {
                    top: 0.3, // leave some space for the legend
                    bottom: 0.28,
                },

            
            });
            

            let lastPriceRange = null;


            this.volumeSeries.setData( this.market.volumeData );
            //console.log('priceData', this.market.priceData);
            if( this.market.priceData.length>200){
               // this.calculateEMAs(priceData);

            }
           
            //this.candlestickChart.timeScale().fitContent();



        },

    
        getMockForexData( ) {
            // Define timeframe in minutes based on `this.selectedTimeframe`
            const timeframeMap = {
                "1M": 1,         // 1 minute
                "5M": 5,         // 5 minutes
                "15M": 15,       // 15 minutes
                "30M": 30,       // 30 minutes
                "1H": 60,        // 1 hour
                "4H": 240,       // 4 hours
                "1D": 1440,      // 1 day
            };
            let dataPoints = 60;
            const timeframeMinutes = timeframeMap[this.selectedTimeframe] || 1440; // Default to 1 day if not set
            // Starting date (beginning of November 2023)
            const startDate = new Date("2023-11-01T00:00:00Z");
            // Initialize data arrays
            const priceData = [];
            const volumeData = [];
            let lastClose = 1.27245;
            // Generate mock data for the number of data points
            for (let i = 0; i < dataPoints; i++) {
                // Increment the current date by the selected timeframe (e.g., 1 minute, 15 minutes, etc.)
                const currentDate = new Date(startDate.getTime() + i * timeframeMinutes * 60000); // Convert minutes to milliseconds
                const timestamp = Math.floor(currentDate.getTime() / 1000); // UNIX timestamp (seconds)

                // Randomize open, high, low, close, and volume data
                const open = lastClose + (Math.random() - 0.5) * 0.005; // Randomize open price
                const high = open + Math.random() * 0.01; // Randomize high price
                const low = open - Math.random() * 0.01; // Randomize low price
                const close = low + Math.random() * (high - low); // Randomize close price
                const volume = Math.floor(Math.random() * 1000) + 500; // Randomize volume
                // Push price data
                priceData.push({
                    time: timestamp, // timestamp in seconds
                    value: close,
                    open: parseFloat(open.toFixed(4)),
                    high: parseFloat(high.toFixed(4)),
                    low: parseFloat(low.toFixed(4)),
                    close: parseFloat(close.toFixed(4)),
                    price: parseFloat(close.toFixed(4)),
                });
                // Push volume data
                volumeData.push({
                    time: timestamp, // timestamp in seconds
                    value: volume,
                    color: close > open ? "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)",
                });
                lastClose = close;
            }

            return { priceData, volumeData };
        },

        ema(period, data, action = 'create') {
            try {
                // Initialize this.emas if it doesn't exist
                if (!this.emas) {
                    this.emas = {};
                }

                const key = `ema${period}`;
                //console.log(`EMA ${period} action: ${action}`, data);

                if (action === 'create') {
                    // Create new EMA series if it doesn't exist
                    if (!this.emas[key]) {
                        //console.log(`Creating new EMA series for period ${period}`);
                        this.emas[key] = this.candlestickChart.addLineSeries({
                            color: this.getEMAColor(period),
                            lineWidth: 1.2,
                            //title: `EMA ${period}`
                        });
                    }

                    // Calculate initial EMA data
                    const emaData = this.calculateEMA(data, period);
                    //console.log(`Calculated EMA data for period ${period}:`, emaData);
                    
                    if (emaData && emaData.length > 0) {
                        this.emas[key].setData(emaData);
                        //console.log(`Set initial EMA data for period ${period}`);
                    }

                } else if (action === 'update' && this.emas[key]) {
                    const emaValue = this.calculateEMAPoint(data, period);
                    //console.log(`Calculated new EMA point for period ${period}:`, emaValue);
                    
                    if (emaValue) {
                        this.emas[key].update(emaValue);
                        //console.log(`Updated EMA ${period} with new value`);
                    }
                }

            } catch (error) {
                console.error(`Error in EMA ${period}:`, error);
            }
        },

        calculateEMA(data, period) {
            if (!Array.isArray(data) || data.length < period) {
                console.log(`Insufficient data for EMA ${period}. Need ${period}, got ${data?.length}`);
                return [];
            }

            const multiplier = 2 / (period + 1);
            let ema = data.slice(0, period)
                .reduce((sum, candle) => sum + candle.close, 0) / period;
            
            return data.slice(period).map(candle => {
                ema = (candle.close - ema) * multiplier + ema;
                return {
                    time: typeof candle.time === 'number' ? candle.time : candle.time / 1000,
                    value: ema
                };
            });
        },

        calculateEMAPoint(newData, period) {
            const multiplier = 2 / (period + 1);
            const previousEMA = this.getPreviousEMA(period);
            
            if (previousEMA === null) {
                console.log(`No previous EMA value found for period ${period}`);
                return null;
            }

            return {
                time: typeof newData.time === 'number' ? newData.time : newData.time / 1000,
                value: (newData.close - previousEMA) * multiplier + previousEMA
            };
        },

        getPreviousEMA(period) {
            const key = `ema${period}`;
            if (!this.emas[key]) return null;

            const series = this.emas[key];
            const data = series.data();
            return data.length > 0 ? data[data.length - 1].value : null;
        },

        getEMAColor(period) {
            const colors = {
                5: '#4AD66D',  // pink
                7: '#FAA916',   // blue
                20: '#F27059',  // red
                50: '#FFD93D',  // yellow
                200: '#55DDE0'  // green
            };
            return colors[period] || '#999999';
        },

        updateTooltipPosition(point) {
            const chartContainer = this.$refs.candlestickContainer;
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

        updateChart() {
            this.candlestickChart.remove();
            this.initializeCharts();
        },

        changeTimeframe(timeframe) {
            this.selectedTimeframe = timeframe;
            this.updateChart();
        },

        addMarkers() {

            // { year: 2022, month: 12, day: 23 }
            const indexOfMinPrice = 1
            const markers = [
                {
                    time: this.market.priceData[15].time,
                    position: 'aboveBar',
                    color: '#f68410',
                    shape: 'circle',
                    text: 'A',
                },
            ];
            const markDates = [
                this.market.priceData[15],
                this.market.priceData[25],
                this.market.priceData[35]
            ]
            for (let i = 0; i < markDates.length; i++) {
                if (i !== indexOfMinPrice) {
                    markers.push({
                        time: markDates[i].time,
                        position: 'aboveBar',
                        color: '#e91e63',
                        shape: 'arrowDown',
                        text: 'Sell @ ' + Math.floor(markDates[i].high + 2),
                    });
                } else {
                    markers.push({
                        time: markDates[i].time,
                        position: 'belowBar',
                        color: '#2196F3',
                        shape: 'arrowUp',
                        text: 'Buy @ ' + Math.floor(markDates[i].low - 2),
                    });
                }
            }
            this.candlestickSeries.setMarkers(markers);




        },




        generateNewDataPoint() {
            const lastCandle = this.market.priceData[this.market.priceData.length - 1];
            const lastClose = lastCandle.close;

            // Get the last timestamp and add appropriate interval
            let nextDate;
            if (!this.lastUpdateTime) {
                const [year, month, day] = lastCandle.time.split('-').map(Number);
                nextDate = new Date(year, month - 1, day);
                nextDate.setDate(nextDate.getDate() + 1);
            } else {
                nextDate = new Date(this.lastUpdateTime);
                nextDate.setDate(nextDate.getDate() + 1);
            }

            this.lastUpdateTime = nextDate;
            const dateStr = nextDate.toISOString().split('T')[0];

            // Generate new values
            const open = lastClose + (Math.random() - 0.5) * 0.005;
            const high = open + Math.random() * 0.01;
            const low = open - Math.random() * 0.01;
            const close = low + Math.random() * (high - low);
            const volume = Math.floor(Math.random() * 1000) + 500;

            // Log the new timestamp for debugging
            console.log('Generating new point for:', dateStr);

            return {
                priceData: {
                    time: dateStr,
                    value: close,
                    open: parseFloat(open.toFixed(4)),
                    high: parseFloat(high.toFixed(4)),
                    low: parseFloat(low.toFixed(4)),
                    close: parseFloat(close.toFixed(4)),
                },
                volumeData: {
                    time: dateStr,
                    value: volume,
                    color: close > open ? "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)",
                }
            };
        },




        // Add method to validate timestamps
        validateTimeSequence() {
            const times = this.market.priceData.map(d => d.time);
            for (let i = 1; i < times.length; i++) {
                if (times[i] <= times[i - 1]) {
                    console.error('Invalid time sequence:', times[i - 1], times[i]);
                    return false;
                }
            }
            return true;
        },

        formatTime(time) {
            // If time is a Date object
            if (time instanceof Date) {
                return Math.floor(time.getTime() / 1000);
            }
            
            // If time is already a Unix timestamp
            if (typeof time === 'number') {
                return time;
            }
            
            // If time is a string, parse it
            if (typeof time === 'string') {
                // Remove any potential time component
                const datePart = time.split('T')[0];
                return Math.floor(new Date(datePart).getTime() / 1000);
            }

            console.error('Invalid time format:', time);
            return time;
        },

        addTrade(trade) {
            //const trades = [...this.trades, trade];
            return new Promise(async(resolve)=>{
                this.trades.push(trade);
                await this.plotTrades(this.trades);
                resolve()

            })
        },

        removeTrade(tradeId) {
            const trades = this.trades.filter(t => t.id !== tradeId);
            this.plotTrades(trades);
        },

        updateTrade(tradeId, updatedTrade) {
            const trades = this.trades.map(t => t.id === tradeId ? updatedTrade : t);
            this.plotTrades(trades);
        },

        plotTrades(trades) {
            return new Promise((resolve)=>{
                // Clear existing trades
                this.clearAllTrades();
                // Plot each trade
                trades.forEach((trade, index) => {
                    this.plotSingleTrade(trade, index);
                });
                resolve()

            })
         
        },

        plotUpdateTrades() {
            // Clear existing trades
            console.log('Plotting update trades');
            this.clearAllTrades();
            // Plot each trade
            this.trades.forEach((trade, index) => {
                this.plotSingleTrade(trade, index);
            });
        },

        clearAllTrades() {
            const chartContainer = this.$refs.candlestickContainer;
            const existingTrades = chartContainer.querySelectorAll('.trade-container');
            if( existingTrades ){
                existingTrades.forEach(trade => trade.remove());
            } 
        },

        plotSingleTrade(trade, index) {
            const { entry, exit, type = 'long', tp, sl, profit } = trade;
            const chartContainer = this.$refs.candlestickContainer;
            const timeScale = this.candlestickChart.timeScale();
            const priceScale = this.candlestickSeries.priceScale();
            // Create unique container
            const tradeContainer = document.createElement('div');
            tradeContainer.className = 'trade-container';
            tradeContainer.id = `trade-${index}-${entry.time}`;
            tradeContainer.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: ${100 + index};
            `;
            chartContainer.appendChild(tradeContainer);
            // Helper functions
            const priceToY = (price) => {
                return this.candlestickSeries.priceToCoordinate(price) || 0;
            };
            const timeToX = (time) => {
                return timeScale.timeToCoordinate(this.formatTime(time)) || 0;
            };
            const calculateTradeInfo = (entryPrice, targetPrice) => {
                const pips = Math.abs(targetPrice - entryPrice) * 10000;
                const percentage = ((targetPrice - entryPrice) / entryPrice * 100).toFixed(2);
                return {
                    pips: pips.toFixed(1),
                    percentage: percentage
                };
            };

            // Calculate positions
            const entryX = timeToX(entry.time);
            const exitX = timeToX(exit.time);
            const entryY = priceToY(entry.close);
            const tpY = priceToY(tp);
            const slY = priceToY(sl);
            const left = Math.min(entryX, exitX);
            const width = Math.abs(exitX - entryX);
            // Calculate trade info
            const tpInfo = calculateTradeInfo(entry.close, tp);
            const slInfo = calculateTradeInfo(entry.close, sl);
            const risk = Math.abs(entry.close - sl);
            const reward = Math.abs(tp - entry.close);
            const rrr = (reward / risk).toFixed(2);
            const hIBox2 = Math.abs( priceToY(tp) - priceToY(entry.close) ) + 
                Math.abs( priceToY(entry.close) - priceToY(sl)  ) 

            // Create info box
            const createInfoBox = () => {
                const box = document.createElement('div');
                box.className = 'trade-info-box flex flex-col items-start justify-between ';
                box.id = `trade-info-box-${index}-${entry.time}`;     
                const hIBox = Math.abs( priceToY(tp) - priceToY(entry.close) ) + 
                Math.abs( priceToY(entry.close) - priceToY(sl)  )   
                // ::::::::: to track heights
                this.infoBoxUI[`trade-${index}-${entry.time}`] =[ ] 
                const margx = `${type=='short'? 'top:'+Math.min(tpY, slY): 'top:'+ (Math.min(tpY, slY)) }px;` 
                box.style.cssText = `
                    position: absolute;       
                    min-width: 130px;
                    left: 0px;
                    border-radius: 10px;
                    min-height: ${hIBox}px;
                    ${margx}     
                `;
                const {tpui, slui, entryui} = createInfoItem ()
                if(type=='long'){
                    box.appendChild(tpui);           
                    box.appendChild(entryui);
                    box.appendChild(slui);
                }else{
                    box.appendChild(slui);                 
                    box.appendChild(entryui);
                    box.appendChild(tpui);                   
                }
                return box;
            };

            const createInfoItem = () => {
                const tpui = document.createElement('div');
                const slui = document.createElement('div');
                const entryui = document.createElement('div');
                tpui.className = 'trade-info-item';
                slui.className = 'trade-info-item';
                entryui.className = 'trade-info-item';
                let hPlot = 0;
                hPlot = Math.abs( priceToY(tp) - priceToY(entry.close) ) + 
                Math.abs( priceToY(entry.close) - priceToY(sl)  ) 

                /*
                console.log( 
                'abs:',
                Math.abs( priceToY(tp) - priceToY(entry.close) ) + 
                Math.abs( priceToY(entry.close) - priceToY(sl)  ) ,
                'noabs',
                priceToY(tp) - priceToY(entry.close)  + 
                priceToY(entry.close) - priceToY(sl)   )

                */
                // ::::::::save the height
                this.infoBoxUI[`trade-${index}-${entry.time}`].push({ height: hPlot})    
                // #26a69a' : '#ef5350
                tpui.innerHTML = `
                    <div class="trade-info-content">       
                        <div style="color:#26a69a; ">TP: ${tp.toFixed(5)} (${tpInfo.pips}p)</div>            
                    </div>
                `;
                slui.innerHTML = `
                    <div class="trade-info-content">       
                        <div style="color:#ef5350; ">SL: ${sl.toFixed(5)} (${slInfo.pips}p)</div>           
                    </div>
                `;
                const profitEl = profit>0?`<span class=" text-green-500 text-[13px] font-bold"> ${profit.toFixed(2)}</span>`:` <span class=" text-red-500 text-[13px]  font-bold ">${profit.toFixed()} </span>`
                entryui.innerHTML = `
                    <div class="trade-info-content font-semibold ">       
                        <div> ${type} #${index + 1}, Entry: ${entry.close.toFixed(5)}</div>  
                        <div >R:R ${rrr}, ${profitEl} </div>      
                    </div>
                `;
                //  top:${type == 'long'?(hPlot-(hPlot)):hPlot}px;
                tpui.style.cssText = `
                    position: relative; 
                    min-width: 120px;        
                    background-color: rgba(255, 255, 255, 0.79);
                    border: 1px solid #e0e0e0;
                    border-radius: 6px;
                    padding: 2px;
                    padding-left: 4px;
                    font-size: 10px;
                    z-index: ${102 + index};
                    pointer-events: none;
                    
                `;

                //     top: ${type == 'long'?hPlot:(hPlot-(hPlot+21))}px;
                slui.style.cssText = `
                    position: relative;
                    min-width: 120px;
                    background-color: rgba(255, 255, 255, 0.79);
                    border: 1px solid #e0e0e0;
                    border-radius: 6px;
                    padding: 2px;
                    padding-left: 4px;
                    font-size: 10px;
                    z-index: ${102 + index};              
                    pointer-events: none;      
                `;
                entryui.style.cssText = `
                    position: relative;            
                    min-width: 130px;
                    background-color: #f6f6f6;
                    border: 1px solid #e0e0e0;
                    border-radius: 6px;
                    padding: 2px;
                    padding-left: 4px;
                    font-size: 10px;
                    z-index: ${102 + index};
                    pointer-events: none;
                      
                `;
                return { tpui, slui, entryui };
            };

            // Create zones
            const createZone = (topPrice, bottomPrice, isProfit) => {
                const zone = document.createElement('div');
                const topY = priceToY(topPrice);
                const bottomY = priceToY(bottomPrice);
                // rgba(38, 166, 154, 0.2)
                const color = isProfit ? 'rgba(38, 166, 154, 0.3)' : 'rgba(239, 83, 80, 0.3)';
                const borderColor = isProfit ? 'rgba(38, 166, 154, 0.5)' : 'rgba(239, 83, 80, 0.5)';
                zone.className =  `trade-zone ${isProfit ? 'profit-zone' : 'loss-zone'}`//'trade-zone';
                zone.style.cssText = `
                    position: absolute;
                    left: ${left}px;
                    top: ${Math.min(topY, bottomY)}px;
                    width: ${width}px;
                    height: ${Math.abs(topY - bottomY)}px;
                    background-color: ${color};
                    border-left: 2px solid ${borderColor};
                    border-right: 2px solid ${borderColor};
                    border-top: 1px dashed ${borderColor};
                    border-bottom: 1px dashed ${borderColor};
                    pointer-events: none;
                `;
                return zone;
            };

            // Add zones based on trade type
            if (type === 'long') {
                tradeContainer.appendChild(createZone(tp, entry.close, true));
                tradeContainer.appendChild(createZone(entry.close, sl, false));
            } else {
                tradeContainer.appendChild(createZone(entry.close, tp, true));
                tradeContainer.appendChild(createZone(sl, entry.close, false));
            }

            // Add info box
            tradeContainer.appendChild(createInfoBox());
            // Price markers
            const createPriceMarker = (price, color) => {
                const marker = document.createElement('div');
                marker.className =  `price-marker ${type}-marker`; //'price-marker';
                marker.style.cssText = `
                    position: absolute;
                    left: ${left - 3}px;
                    top: ${priceToY(price)}px;
                    width: 6px;
                    height: 6px;
                    background-color: ${color};
                    border-radius: 50%;
                    transform: translateY(-50%);
                    pointer-events: none;
                `;
                return marker;
            };

            // Add price markers
            tradeContainer.appendChild(createPriceMarker(entry.close, '#888'));
            tradeContainer.appendChild(createPriceMarker(tp, '#26a69a'));
            tradeContainer.appendChild(createPriceMarker(sl, '#ef5350'));

            let lastUpdateTime = 0;
            const updateInterval = 20; // Update every 100ms
            const monitorPriceScale = () => {
                const now = performance.now();
                if (now - lastUpdateTime > updateInterval) {
                    this.updateElements(entry, exit, tradeContainer, { tp, sl, type });
                    lastUpdateTime = now;
                }
                requestAnimationFrame(monitorPriceScale);
            };

            monitorPriceScale(); // Start monitoring
            // Subscribe to chart updates
            this.candlestickChart.subscribeCrosshairMove(()=>{
                this.updateElements( entry, exit ,tradeContainer, {tp,sl,type} );
            });
            timeScale.subscribeVisibleTimeRangeChange(()=>{
                this.updateElements( entry, exit,tradeContainer, {tp,sl,type} )
            });
            //console.log('price scale: ', priceScale, Object.entries(priceScale))
            // Handle resizing
            const resizeObserver = new ResizeObserver(()=>{
                this.updateElements( entry, exit,tradeContainer, {tp,sl,type} )
            });
            resizeObserver.observe(chartContainer);
            return tradeContainer;
        },

        updateElements ( entry, exit, tradeContainer , options ) {
            //console.log('updating elements')
            const {tp,sl,type} = options;
            const timeScale = this.candlestickChart.timeScale();
            const priceToY = (price) => {
                return this.candlestickSeries.priceToCoordinate(price) || 0;
            };
            const timeToX = (time) => {
                return timeScale.timeToCoordinate(this.formatTime(time)) || 0;
            };
            const newEntryX = timeToX(entry.time);
            const newExitX = timeToX(exit.time);
            const newLeft = Math.min(newEntryX, newExitX);
            const newWidth = Math.abs(newExitX - newEntryX);
            // Add new price coordinates calculation
            const newEntryY = priceToY(entry.close);
            const newTpY = priceToY(tp);
            const newSlY = priceToY(sl);
            const newHPlot = Math.abs(newTpY - newEntryY) + Math.abs(newEntryY - newSlY);
            const zones = tradeContainer.querySelectorAll('.trade-zone');
            zones.forEach(zone => {
                zone.style.left = `${newLeft}px`;
                zone.style.width = `${newWidth}px`;
                // ::::::::: handle correct drawing of zones
                if (type === 'long') {
                    if (zone.classList.contains('profit-zone')) {
                        zone.style.top = `${Math.min(newTpY, newEntryY)}px`;
                        zone.style.height = `${Math.abs(newTpY - newEntryY)}px`;
                    } else {
                        zone.style.top = `${Math.min(newEntryY, newSlY)}px`;
                        zone.style.height = `${Math.abs(newEntryY - newSlY)}px`;
                    }
                } else {
                    if (zone.classList.contains('profit-zone')) {
                        zone.style.top = `${Math.min(newEntryY, newTpY)}px`;
                        zone.style.height = `${Math.abs(newEntryY - newTpY)}px`;
                    } else {
                        zone.style.top = `${Math.min(newSlY, newEntryY)}px`;
                        zone.style.height = `${Math.abs(newSlY - newEntryY)}px`;
                    }
                }
            });

            // Calculate height plot for info boxes
            const hPlot = Math.abs(newTpY - newEntryY) + Math.abs(newEntryY - newSlY);
            const oldHeight =  this.infoBoxUI[tradeContainer.id][0].height;
            const infoBox = tradeContainer.querySelector('.trade-info-box');
            if (infoBox) {
                infoBox.style.left = `${newLeft + 15}px`;
                infoBox.style.top = `${ Math.min(newTpY , newSlY)}px`;
                infoBox.style.minHeight = `${hPlot}px`;
            }
           
            this.infoBoxUI[tradeContainer.id][0].height = newHPlot;
            const markers = tradeContainer.querySelectorAll('.price-marker');
            markers.forEach((marker, index) => {
                marker.style.left = `${newLeft - 3}px`;           
                // Update vertical position based on marker index
                switch(index) {
                    case 0: // Entry marker
                        marker.style.top = `${newEntryY}px`;
                        break;
                    case 1: // TP marker
                        marker.style.top = `${newTpY}px`;
                        break;
                    case 2: // SL marker
                        marker.style.top = `${newSlY}px`;
                        break;
                }
            });
        },

        updateChartData(newData) {
            try {

                return new Promise(( resolve )=>{
                    // Ensure time is a valid UTC timestamp
                    const timestamp = Math.floor(newData.time / 1000); // Convert ms to seconds
                    // Format the candle data
                    const formattedCandle = {
                        time: timestamp,
                        open: parseFloat(newData.open),
                        high: parseFloat(newData.high),
                        low: parseFloat(newData.low),
                        close: parseFloat(newData.close),
                        volume: parseFloat(newData.volume)
                    };
                    // Format volume data
                    const volumeData = {
                        time: timestamp,
                        value: parseFloat(newData.volume),
                        color: formattedCandle.close > formattedCandle.open
                            ? "rgba(38, 166, 154, 0.1)" // Green
                            : "rgba(239, 83, 80, 0.1)"  // Red
                    };
                    // Update data arrays
                    this.market.priceData.push(formattedCandle);
                    this.market.volumeData.push(volumeData);
                    // Update series
                    this.candlestickSeries.update(formattedCandle);
                    this.volumeSeries.update(volumeData); // Note: Changed to use volumeData object
                    // Update area series if exists
                    if (this.areaSeries) {
                        this.areaSeries.update({
                            time: timestamp,
                            value: parseFloat(newData.close)
                        });
                    }
                    // Calculate and update EMAs
                    if (this.market.priceData.length > 21 &&false ) { // Make sure we have enough data
                      

                        /*
                        const shortEMA = this.calculateEMA(this.market.priceData, 9);
                        const longEMA = this.calculateEMA(this.market.priceData, 21);
                        
                        if (shortEMA.length > 0 && longEMA.length > 0) {
                            this.emaShortSeries.update({
                                time: timestamp,
                                value: shortEMA[shortEMA.length - 1].value
                            });
                            this.emaLongSeries.update({
                                time: timestamp,
                                value: longEMA[longEMA.length - 1].value
                            });
                        }
                        */
                    }

                    if( this.market.priceData.length>200 ){
                        this.ema(5, formattedCandle, 'update');
                        this.ema(20, formattedCandle, 'update');
                        this.ema(200, formattedCandle, 'update');
                    }

                    // Scroll to latest bar
                    this.candlestickChart.timeScale().scrollToPosition(0, false);

                    if(this.market.priceData.length <= 200){
                     this.candlestickChart.timeScale().fitContent();
                    }

                    setTimeout(()=>{
                        

                        resolve()

                    },130)

                


                })

             
            } catch (error) {
                console.error('Error updating chart:', error, {
                    newData,
                    timestamp: newData?.time
                });
            }
        },

        attachVisuals(){
            // Set data for area series
            this.areaSeries.setData(this.market.priceData);
            // Subscribe to crosshair move
            this.candlestickChart.subscribeCrosshairMove(param => {
                //console.log("Crosshair moved:", param);
                if (!param.point || !param.time) {
                    this.showTooltip = false;
                    return;
                }
                // Find the corresponding price data point
                const priceDataPoint = this.market.priceData.find(d => d.time === param.time);
                const volumeDataPoint = this.market.volumeData?.find(d => d.time === param.time);

                if (!priceDataPoint) {
                    this.showTooltip = false;
                    return;
                }
                // Update tooltip data
                this.tooltipData = {
                    open: priceDataPoint.open.toFixed(5),
                    high: priceDataPoint.high.toFixed(5),
                    low: priceDataPoint.low.toFixed(5),
                    close: priceDataPoint.close.toFixed(5),
                    volume: volumeDataPoint ? volumeDataPoint.value : 'N/A'
                };

                this.showTooltip = true;
                this.updateTooltipPosition(param.point);
            });

            try {
                // Validate that we have initial data
                if (this.market.priceData.length > 0) {
                    setTimeout(() => {
                    //  this.startRealTimeUpdates();
                    }, 1000);
                } else {
                    console.warn('No initial price data available');
                }
            } catch (error) {
                console.error('Error starting real-time updates:', error);
            }




            const legend = document.createElement('div');
            legend.style = `
                position: absolute; 
                left: 12px; 
                top: 12px; 
                z-index: 1; 
                font-size: 12px; 
                font-family: sans-serif; 
                line-height: 18px; 
                font-weight: 300; 
                padding: 10px; 
            
                width: 220px;
            `;
            legend.className = `font-semibold`;
            this.$refs.candlestickContainer.appendChild(legend);
            // Utility function to format dates
            const formatDate = (isoString) => {
                const options = { year: 'numeric', month: 'short', day: 'numeric' };
                return new Date(isoString).toLocaleDateString(undefined, options);
            };

            // First row: Symbol and price
            const firstRow = document.createElement('div');
            const secondRow = document.createElement('div');
            const thirdRow = document.createElement('div');
            const fourthRow = document.createElement('div');
            const configRow = document.createElement('div');
            firstRow.innerHTML = `<span class="font-medium">${this.selectedSymbol}</span>`;
            firstRow.style.color = '#000000';
            legend.appendChild(firstRow);
            secondRow.style.marginTop = '6px';
            legend.appendChild(secondRow);
            thirdRow.style.marginTop = '6px';
            legend.appendChild(thirdRow);
            fourthRow.style.marginTop = '6px';
            legend.appendChild(fourthRow);
            configRow.style.marginTop = '6px';
            configRow.style.borderTop = '0px solid #ccc';
            configRow.style.paddingTop = '0px';
            legend.appendChild(configRow);
            // Subscribe to crosshair move
            this.candlestickChart.subscribeCrosshairMove(param => {
                let priceFormatted = '';
                let openPriceFormatted = '';
                let volumeFormatted = '';
                let changePercentage = '';
                const priceDataPoint = this.market.priceData.find(d => d.time === param.time);
                if (param.time && priceDataPoint) {
                    const price = priceDataPoint.close.toFixed(5);
                    const openPrice = priceDataPoint.open.toFixed(5);
                    const volume = priceDataPoint.volume.toFixed(2);
                    const previousPrice = this.market.priceData.find(d => d.time === param.time - 60); // Assume 1 minute ago data         
                    const priceChange = previousPrice ? ((price - previousPrice.close) / previousPrice.close) * 100 : 0;
                    priceFormatted = price;
                    openPriceFormatted = openPrice;
                    volumeFormatted = volume;
                    changePercentage = priceChange.toFixed(2);

                }
                
                // Update the first row with the current symbol and price
                firstRow.innerHTML = `<span class="font-medium">🔥${this.selectedSymbol}</span> <strong>${priceFormatted}</strong>`;
                // Update the second row with the open price
                secondRow.innerHTML = `<span>Open:</span> <span class="font-medium">${openPriceFormatted}</span>`;
                // Update the third row with price change percentage and volume
                thirdRow.innerHTML = `<span>Volume:</span> <span>${volumeFormatted}</span>`;
                // Update the fourth row with the final balance
                let profc = this.config.balance>0?'':'';
                let showPlus = this.config.initialBalance < this.config.balance?`+${ this.config.balance -  this.config.initialBalance }`:``
                fourthRow.innerHTML = `<span>Balance:</span> <span class="font-bold ${profc}" >$${this.config.balance?.toLocaleString()} <span class=" text-green-500">${showPlus}</span> </span>`;
                  // Display configuration details
                configRow.innerHTML = `
                    <div style="margin-top: 6px;">Timeframe: <span class="font-medium"> ${this.config.timeframe}</span></div>
                    <div>Min Volume: <span class="font-medium">${this.config.minimumVolume}</span></div>
                    <div>Start Date: <span class="font-medium">${formatDate(this.config.startDate)}</span></div>
                    <div>End Date: <span class="font-medium">${formatDate(this.config.endDate)}</span></div>
                    <div>Max Open Trades: <span class="font-medium">${this.config.maxOpenTrades}</span></div>
                    <div>Max Drawdown: <span class="font-medium">${this.config.maxDrawdown}%</span></div>
                `;

            });

        },

        getTimeframeMinutes(timeframe){
            const timeframes = {
                'M1': 1,
                'M5': 5,
                'M15': 15,
                'M30': 30,
                'H1': 60,
                'H4': 240,
                'D1': 1440
            };
            return timeframes[timeframe] || 15;
        },

        getCorrectCandleTime(startTime, timeframe) {
            const date = new Date(startTime);
            const minutes = date.getMinutes();
            const timeframeMinutes = this.getTimeframeMinutes(timeframe);
            
            // Round down to nearest timeframe interval
            const periodMinutes = Math.floor(minutes / timeframeMinutes) * timeframeMinutes;
            date.setMinutes(periodMinutes, 0, 0);
            
            return date.getTime();
        },
        getNextCandleTime(lastCandleTime, timeframe) {
            const timeframeMinutes = this.getTimeframeMinutes(timeframe);
            // Add timeframe minutes to last candle time to get next candle time
            return lastCandleTime + (timeframeMinutes * 60 * 1000);
        }



     


    },

    created() {
        // Set default dates (3 months ago to now)
        const now = new Date()
        const threeMonthsAgo = new Date(now - 3 * 30 * 24 * 60 * 60 * 1000)
        
        this.config.endDate = this.formatDateTime(now)
        this.config.startDate = this.formatDateTime(threeMonthsAgo)
    },

    async mounted() {
      

        if(this.strategy){
            this.initializeCharts();
            this.attachVisuals();

            

            this.config = this.strategy.config;
            this.$forceUpdate();

            this.QSignal.subscribe('candle-history', (message) => {
                //console.log(Object.keys(message.data), message.data  )
                // StreamController.enqueue(message.data);
                //console.log('Received content:', message.data);
                const data = message.data;

                console.log('Received data:', data );


                //console.log('Received data:', data, data.statement);
                this.market.priceData = data.candles;
                const volumeData = data.candles.map((candle) => {
                    return {
                        time: candle.time,
                        value: candle.volume,
                        color: candle.close > candle.open ? "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)",
                    };
                });

                const areaData = data.candles.map((candle) => {
                    return {
                        time: candle.time,
                        value: candle.close,
                        //color: candle.close > candle.open ? "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)",
                    };
                })
                //this.selectedSymbol = data.symbol;
                //this.selectedTimeframe = data.timeframe;
            
                /*
                const history = data.history.map((trade) => {
                    const closetimestamp = Math.floor( trade.closeTime / 1000);
                    const opentimestamp = Math.floor(trade.openTime / 1000);
                    return {
                        entry:{
                            time: opentimestamp,
                            close: trade.openPrice 
                        },
                        exit:{
                            time: closetimestamp,
                            close: trade.closePrice 
                        },
                        type: trade.type == 'ORDER_TYPE_BUY'? 'long' : 'short',
                        tp: trade.takeProfit,
                        sl: trade.stopLoss,
                        profit: trade.profit,
                    };
                })

                */

                if( this.market.priceData.length>0  ){
                    this.ema(5, this.market.priceData,'create');
                    this.ema(20, this.market.priceData,'create');
                    this.ema(200, this.market.priceData,'create');       
                    //this.addMarkers()
                }

                //this.plotTrades( history )

            

                /*
                    closePrice: 1.29988
                    closeTime: 1730258100000
                    openPrice: 1.30188
                    openTime: 1730250900000
                    profit: -220.00000000000017
                    stopLoss: 1.29988
                    takeProfit: 1.30688
                    type: "ORDER_TYPE_BUY"
                    volume: 1
                */

                this.market.volumeData = volumeData;
                this.candlestickSeries.setData(this.market.priceData);
                this.volumeSeries.setData( this.market.volumeData );
                this.areaSeries.setData(areaData);
                this.candlestickChart.subscribeCrosshairMove(param => {
                    //console.log("Crosshair moved:", param);
                    if (!param.point || !param.time) {
                        this.showTooltip = false;
                        return;
                    }
                    // Find the corresponding price data point
                    const priceDataPoint = this.market.priceData.find(d => d.time === param.time);
                    const volumeDataPoint = this.market.volumeData?.find(d => d.time === param.time);

                    if (!priceDataPoint) {
                        this.showTooltip = false;
                        return;
                    }
                    // Update tooltip data
                    this.tooltipData = {
                        open: priceDataPoint.open.toFixed(5),
                        high: priceDataPoint.high.toFixed(5),
                        low: priceDataPoint.low.toFixed(5),
                        close: priceDataPoint.close.toFixed(5),
                        volume: volumeDataPoint ? volumeDataPoint.value : 'N/A'
                    };

                    this.showTooltip = true;
                    this.updateTooltipPosition(param.point);
                });


                /*
                console.log('data.config', data.config)
                //this.config = data.config;
                this.config['balance'] = data.statement.finalBalance;
                this.config['maxDrawdown'] = data.config['maxDrawdown']
                this.config['maxOpenTrades'] = data.config['maxOpenTrades']

                console.log(  this.config , data.config )
                */
            
            


            });



            this.QSignal.publish({
                topic: 'deploy',
                data: { 
                    text: '🔻 chart candle ticks',
                    symbol: this.config.symbol,
                    timeframe: this.config.timeframe,
                    //config: JSON.stringify(this.config),
                },  
            })


            this.QSignal.subscribe('live-price-ticks', async (message) => {
            const tick = message.data?.tick;
            if (!tick?.time) return;
            // Handle closed candle data if present
            if (tick.candle) {
                const lastCandle = this.market.priceData[this.market.priceData.length - 1];
                const nextCandleTime = this.getNextCandleTime(lastCandle.time, this.config.timeframe);
                const closedCandle = {
                    time: nextCandleTime, //new Date(candleTime).getTime(),
                    open: Number(tick.candle.open),
                    high: Number(tick.candle.high),
                    low: Number(tick.candle.low),
                    close: Number(tick.candle.close),
                    volume: Number(tick.candle.volume)
                };
                // Update data arrays with closed candle
                this.market.priceData.push(closedCandle);
                this.market.volumeData.push({
                    time: closedCandle.time,
                    value: closedCandle.volume,
                    color: closedCandle.close > closedCandle.open ? 
                        "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)"
                });
                // Update all series with closed candle
                this.candlestickSeries.update(closedCandle);
                this.volumeSeries.update({
                    time: closedCandle.time,
                    value: closedCandle.volume,
                    color: closedCandle.close > closedCandle.open ? 
                        "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)"
                });
                this.areaSeries.update({
                    time: closedCandle.time,
                    value: closedCandle.close
                });
                // Update EMAs if needed
                if (this.market.priceData.length > 200) {
                    this.ema(5, closedCandle, 'update');
                    this.ema(20, closedCandle, 'update');
                    this.ema(200, closedCandle, 'update');
                }
                // Reset current candle for new period
                this._currentCandle = null;
                return;
            }

            // Handle regular tick updates
            const lastCandle = this.market.priceData[this.market.priceData.length - 1];
            const tickTime = new Date(tick.time);
            // Calculate period based on config timeframe
            const timeframeMinutes = this.getTimeframeMinutes(this.config.timeframe);
            const currentPeriodMinutes = Math.floor(tickTime.getMinutes() / timeframeMinutes) * timeframeMinutes;
            tickTime.setMinutes(currentPeriodMinutes, 0, 0);
            const currentPeriodTime = tickTime.getTime();
            // Update current candle
            if (!this._currentCandle || currentPeriodTime > lastCandle.time) {
                this._currentCandle = {
                    time: currentPeriodTime,
                    open: Number(tick.bid),
                    high: Number(tick.bid),
                    low: Number(tick.ask),
                    close: Number(tick.bid),
                    volume: Number(tick.candle_volume || 0)
                };
            } 
            this._currentCandle.high = Math.max(this._currentCandle.high, Number(tick.bid));
            this._currentCandle.low = Math.min(this._currentCandle.low, Number(tick.bid));
            this._currentCandle.close = Number(tick.bid);
            this._currentCandle.volume = Number(tick.candle_volume || this._currentCandle.volume);
            // Update all series
            this.candlestickSeries.update(this._currentCandle);
            this.volumeSeries.update({
                time: this._currentCandle.time,
                value: this._currentCandle.volume,
                color: this._currentCandle.close > this._currentCandle.open ? 
                    "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)"

            });
            this.areaSeries.update({
                time: this._currentCandle.time,
                value: this._currentCandle.close
            });
            });
            // Helper function to convert timeframe to minutes


            this.QSignal.subscribe('ea-signals', (message) => {
                StreamController.enqueue(message.data);
                //console.log('Received content:', message.data);
            });

            this.QSignal.subscribe('backtest-results', async(message) => {
                const data = message.data.data;
                //console.log('Received data:', data, data.statement);
                this.market.priceData = data.candles;
                const volumeData = data.candles.map((candle) => {
                    return {
                        time: candle.time,
                        value: candle.volume,
                        color: candle.close > candle.open ? "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)",
                    };
                });

                const areaData = data.candles.map((candle) => {
                    return {
                        time: candle.time,
                        value: candle.close,
                        //color: candle.close > candle.open ? "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)",
                    };
                })
                this.selectedSymbol = data.symbol;
                this.selectedTimeframe = data.timeframe;
                const history = data.history.map((trade) => {
                    const closetimestamp = Math.floor( trade.closeTime / 1000);
                    const opentimestamp = Math.floor(trade.openTime / 1000);
                    return {
                        entry:{
                            time: opentimestamp,
                            close: trade.openPrice 
                        },
                        exit:{
                            time: closetimestamp,
                            close: trade.closePrice 
                        },
                        type: trade.type == 'ORDER_TYPE_BUY'? 'long' : 'short',
                        tp: trade.takeProfit,
                        sl: trade.stopLoss,
                        profit: trade.profit,
                    };
                })

                if( this.market.priceData.length>0  ){
                    this.ema(5, this.market.priceData,'create');
                    this.ema(20, this.market.priceData,'create');
                    this.ema(200, this.market.priceData,'create');       
                    //this.addMarkers()
                }

                this.plotTrades( history )

            

                /*
                    closePrice: 1.29988
                    closeTime: 1730258100000
                    openPrice: 1.30188
                    openTime: 1730250900000
                    profit: -220.00000000000017
                    stopLoss: 1.29988
                    takeProfit: 1.30688
                    type: "ORDER_TYPE_BUY"
                    volume: 1
                */

                this.market.volumeData = volumeData;
                this.candlestickSeries.setData(this.market.priceData);
                this.volumeSeries.setData( this.market.volumeData );
                this.areaSeries.setData(areaData);

                this.candlestickChart.subscribeCrosshairMove(param => {


                    //console.log("Crosshair moved:", param);
                    if (!param.point || !param.time) {
                        this.showTooltip = false;
                        return;
                    }
                    // Find the corresponding price data point
                    const priceDataPoint = this.market.priceData.find(d => d.time === param.time);
                    const volumeDataPoint = this.market.volumeData?.find(d => d.time === param.time);

                    if (!priceDataPoint) {
                        this.showTooltip = false;
                        return;
                    }
                    // Update tooltip data
                    this.tooltipData = {
                        open: priceDataPoint.open.toFixed(5),
                        high: priceDataPoint.high.toFixed(5),
                        low: priceDataPoint.low.toFixed(5),
                        close: priceDataPoint.close.toFixed(5),
                        volume: volumeDataPoint ? volumeDataPoint.value : 'N/A'
                    };

                    this.showTooltip = true;
                    this.updateTooltipPosition(param.point);
                });


                console.log('data.config', data.config)
                //this.config = data.config;
                this.config['balance'] = data.statement.finalBalance;
                this.config['maxDrawdown'] = data.config['maxDrawdown']
                this.config['maxOpenTrades'] = data.config['maxOpenTrades']

                console.log(  this.config , data.config )
            
            
                //this.$forceUpdate()
                //await this.updateChartData( data.candles[data.candles.length-1]) 
                // this.attachVisuals();
                //for( let i=0; i<){}
                //console.log('Received content:', message.data);
            });
                
            const readFromStream =() =>{
                reader.read().then(async({ done, value }) => {
                    if (!done) {
                        // ::::::::::: create emas
                        if( this.market.priceData.length>0  ){
                            this.ema(5, this.market.priceData,'create');
                            this.ema(20, this.market.priceData,'create');
                            this.ema(200, this.market.priceData,'create');       
                            //this.addMarkers()
                        }
                        if(value.signalType =='ea-signals'){
                                //console.log( value )
        
                                const timestamp = Math.floor( value.data.price.time / 1000); 
                                // :::::::: draw signal on chart     
                                await this.addTrade(
                                    {
                                        entry: {
                                            time: timestamp,
                                            close: value.data.signal.type === 'ORDER_TYPE_BUY' ? value.data.price.ask : value.data.price.bid
                                        },
                                        exit: {
                                            time: timestamp,
                                            close: value.data.signal.tp
                                        },
                                        type: value.data.signal.type=='ORDER_TYPE_BUY'? 'long' : 'short',
                                        tp: value.data.signal.tp,
                                        sl: value.data.signal.sl
                                    },
                                )
                                this.plotTrades(this.trades)
                                
                        }else if(value.signalType =='price-ticks'){
                                // add candle to chart
                                //console.log( value )
                                await this.updateChartData( value.data) 

                        }else if(value.signalType =='tick'){
                                // add candle to chart
                                //console.log( value )
                                await this.updateChartData( value.data) 

                        }

                        console.log('Received content:', value);
                    
                    
                        readFromStream();
                    }

                    //this.plotTrades( this.trades )

                }).catch(error => {
                    console.error('Error reading from stream:', error);
                });
            }
            // Start reading from the stream
            readFromStream();


            setTimeout( ()=>{
                this.$forceUpdate()
                console.log( 'this.QSignal.publish', this.QSignal.publish )
                this.QSignal.publish({
                    topic: 'candle-history-request',
                    data: { 
                        text: '🔻 chart candles',
                        symbol: this.config.symbol,
                        timeframe: this.config.timeframe,
                        //config: JSON.stringify(this.config),
                    },  
                })
        },1800)

    
        
                

        }
        

 

   

     
                
        /*
                this.QSignal.subscribe('111live-price-ticks', async (message) => {
            const tick = message.data?.tick;
            if (!tick?.time) return;
            
            // Log the exact format of your working historical data
            console.log('Working historical format:', this.market.priceData[0]);
            
            // Get last candle for time comparison
            const lastCandle = this.market.priceData[this.market.priceData.length - 1];
            
            // Format new tick exactly like historical data
            const newCandle = {
                time: lastCandle.time + 1, // Increment from last known good timestamp
                open: Number(tick.bid),
                high: Number(tick.bid),
                low: Number(tick.bid),
                close: Number(tick.bid),
                volume: Number(tick.candle_volume || 0)
            };
            
            // Add to existing data array to maintain consistency
            this.market.priceData.push(newCandle);
            
            // Update chart with same format as historical data
            this.candlestickSeries.update(newCandle);
        });


        this.QSignal.subscribe('live-price-ticks', async (message) => {
            const getIntervalFromTimeframe =(timeframe)=> {
                const timeframes = {
                    'M1': 60000,
                    'M5': 300000,
                    'M15': 900000,
                    'M30': 1800000,
                    'H1': 3600000,
                    'H4': 14400000,
                    'D1': 86400000
                };
                return timeframes[timeframe] || 60000; // Default to 1 minute if timeframe is not found
            }
            const tick = message.data?.tick;
            if (!tick?.time) return;
            const lastCandle = this.market.priceData[this.market.priceData.length - 1];
            // Calculate current M15 period in milliseconds to match historical data
            const tickTime = new Date(tick.time);
            const minutes = tickTime.getMinutes();
            const currentPeriodMinutes = Math.floor(minutes / 15) * 15;
            tickTime.setMinutes(currentPeriodMinutes, 0, 0);
            const currentPeriodTime = tickTime.getTime(); // Milliseconds timestamp
            // Create or update dynamic candle with matching time format
            if (!this._currentCandle || currentPeriodTime > lastCandle.time) {
                this._currentCandle = {
                    time: currentPeriodTime,
                    open: Number(tick.bid),
                    high: Number(tick.bid),
                    low: Number(tick.bid),
                    close: Number(tick.bid),
                    volume: Number(tick.candle_volume || 0)
                };
                // Replace last candle if it's a new period
                this.market.priceData[this.market.priceData.length - 1] = this._currentCandle;
            }
            
            // Update current candle values
            this._currentCandle.high = Math.max(this._currentCandle.high, Number(tick.bid));
            this._currentCandle.low = Math.min(this._currentCandle.low, Number(tick.bid));
            this._currentCandle.close = Number(tick.bid);
            
            // Update chart with current values
            this.candlestickSeries.update(this._currentCandle);
        });


        */

        /***
         * 
         

           {
                symbol: 'LTCUSDm',
                bid: 104.77,
                ask: 105.81,
                volume: 0,
                volume_real: 0,
                candle_volume: 1,
                timeframe: 'M1',
                time: '2025-01-02T05:57:00',
                candle: {
                    open: 104.84,
                    high: 104.86,
                    low: 104.71,
                    close: 104.77,
                    volume: 28,
                    startTime: 1735768560000
                }
            },
         */


    









    

        // ::::::::: run backtest
        
        /*
        setTimeout( ()=>{
            this.QSignal.publish({
                topic: 'backtest-run',
                data: { 
                    text: '🔻 ea signals',
                    config:{

                    }

                },
                period:{

                }
            });
        },2000)
        */
       
     
        




        //this.startRealTimeUpdates()




    },

    beforeDestroy() {
        if (this.candlestickChart) {
            this.candlestickChart.remove();
        }
    },
};
</script>

<style scoped>
.chart-container {
    position: relative;
    width: 100%;
}

.custom-tooltip {
    position: absolute;
    z-index: 1000;
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid #f2f2f2;
    border-radius: 8px;
    padding: 10px;
    font-size: 12px;
    pointer-events: none;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    min-width: 150px;
}

.tooltip-header {
    font-weight: bold;
    padding-bottom: 4px;
    border-bottom: 1px solid #eee;
    margin-bottom: 4px;
}

.tooltip-content {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.tooltip-content div {
    white-space: nowrap;
}

.chart {
    margin-bottom: 10px;
    width: 100%;
    height: 500px;
}

.legend {
    margin-top: 0px;
    font-family: Arial, sans-serif;
    font-size: 14px;
    display: flex;
    justify-content: space-between;

    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.controls {
    margin-bottom: 10px;
    display: flex;
    gap: 10px;
}



.timeframes button.active {
    background-color: #007bff;
    color: #fff;
}

/*   */

/*   */
.trade-marker {
    white-space: nowrap;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    transition: all 0.1s ease;
}

.trade-line {
    pointer-events: none;
    opacity: 0.5;
    transition: all 0.1s ease;
}

.trade-markers {
    pointer-events: none;
    z-index: 2;
}
.trade-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: visible;
}

.trade-zone {
    pointer-events: none;
}

.trade-label {
    pointer-events: none;
    white-space: nowrap;
}


</style>