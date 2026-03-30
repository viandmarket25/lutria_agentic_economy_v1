<template>
  <div v-if="isOpen" class="fixed w-full inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50">
    <div class="bg-theme-card p-0 shadow-lg w-11/12 h-screen  max-w-[1000px] relative overflow-hidden">
      <!-- Loading Overlay -->
      <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-theme-card bg-opacity-50">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-theme-accent"></div>
      </div>


      <div class="flex justify-between items-center my-4 p-2 mx-2 ">
          <div class="flex items-center space-x-4">
           <div class="relative">
              <div class="h-[32px] w-[32px] rounded-lg overflow-hidden ring-2 ring-accent">
                <span v-if="TRAvatar" v-html="TRAvatar({ seed: 'you' }, 'male')"></span>
              </div>
             
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="text-[12px] font-semibold text-theme-primary ">FxEnergy</span>
                <span class="text-[10px] text-accent">1:7RR🔥</span>
              </div>
              <div class="flex items-center space-x-2 text-[10px]">
                <span class="text-zinc-500">86 trades</span>
                <span class="text-zinc-500">•</span>
                <span class="text-zinc-400">62% wins</span>
              </div>
            </div>
          </div>
          <div class="text-right">

            <!-- Export Menu -->
            <div class="relative flex items-center   mr-1 ">
              <button @click="showExportMenu = !showExportMenu"
                class="mr-2 flex items-center space-x-2 text-white rounded-lg px-2 py-1 text-sm hover:bg-accent/90">
                <svg class="w-4 h-4 text-theme-primary" viewBox="0 0 24 24" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M21 6H17.8C16.1198 6 15.2798 6 14.638 6.32698C14.0735 6.6146 13.6146 7.07354 13.327 7.63803C13 8.27976 13 9.11984 13 10.8V12M21 6L18 3M21 6L18 9M10 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V14"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>

              <div v-if="showExportMenu" class="absolute right-1 top-10 w-48 bg-zinc-900 rounded-box shadow-xl z-50">
                <div class="p-2 space-y-1">
                  <button @click="exportAsImage"
                    class="flex items-center space-x-2 w-full px-3 py-2 text-[12px] text-zinc-300 hover:bg-zinc-800 rounded-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Save as Image</span>
                  </button>

                  <button @click="exportAsPDF"
                    class="flex items-center space-x-2 w-full px-3 py-2 text-[12px] text-zinc-300 hover:bg-zinc-800 rounded-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span>Export PDF Report</span>
                  </button>

                  <button @click="exportData"
                    class="flex items-center space-x-2 w-full px-3 py-2 text-[12px] text-zinc-300 hover:bg-zinc-800 rounded-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                    </svg>
                    <span>Export Raw Data</span>
                  </button>
                </div>
              </div>
            </div>



          </div>
        </div>


      <!-- Decorative corner pattern -->
      <div class="absolute top-0 right-0 w-20 h-20 opacity-5">
        <svg class="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>
        </svg>
      </div>

      <!-- Close button -->
      <button @click="closePopup" 
              class="absolute top-3 right-3 text-theme-text-secondary hover:text-theme-text-primary transition-colors duration-200" 
              aria-label="Close">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <!-- Chart -->
      <div ref="chartContainer" class="w-full h-[calc(100vh-70px)]  overflow-hidden"></div>


      <!-- Watermark -->
      <div class="mt-4 text-center text-[10px] text-theme-text-tertiary">
        Powered by Quant Trading ⚡
      </div>
    </div>
  </div>
</template>

<script>
import { createChart } from 'lightweight-charts';

export default {
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
    tradeInfo: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      chart: null,
      error: null,
    };
  },
  mounted() {
    if (this.isOpen) {
      this.initializeChart();
    }
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
    this.destroyChart();
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        this.initializeChart();
      } else {
        this.destroyChart();
      }
    },
  },
  methods: {
    async initializeChart() {
      try {
        this.loading = true;
        this.chart = createChart(this.$refs.chartContainer, {
          width: this.$refs.chartContainer.clientWidth,
          height: this.$refs.chartContainer.clientHeight,
          layout: {
            background: { color: '#1E1E1E' },
            textColor: '#D9D9D9',
          },
          grid: {
            vertLines: { color: '#2B2B43' },
            horzLines: { color: '#2B2B43' },
          },
          crosshair: {
            mode: 'normal',
          },
          rightPriceScale: {
            borderColor: '#2B2B43',
          },
          timeScale: {
            borderColor: '#2B2B43',
          },
        });

        const candleSeries = this.chart.addCandlestickSeries({
          upColor: '#26a69a',
          downColor: '#ef5350',
          borderVisible: false,
          wickUpColor: '#26a69a',
          wickDownColor: '#ef5350',
        });

        const data = [
          { time: '2023-01-01', open: 100, high: 110, low: 90, close: 105 },
          { time: '2023-01-02', open: 105, high: 115, low: 95, close: 110 },
        ];
        candleSeries.setData(data);
      } catch (error) {
        console.error('Chart initialization failed:', error);
        this.error = error;
        this.$emit('error', error);
      } finally {
        this.loading = false;
      }
    },
    handleResize() {
      if (this.chart) {
        this.chart.resize(
          this.$refs.chartContainer.clientWidth,
          this.$refs.chartContainer.clientHeight
        );
      }
    },
    destroyChart() {
      if (this.chart) {
        this.chart.remove();
        this.chart = null;
      }
    },
    closePopup() {
      this.$emit('close');
    },
    shareTrade() {
      // Implement share functionality
      const shareData = {
        title: `Trade: ${this.tradeInfo.pair}`,
        text: `${this.tradeInfo.type} trade with ${this.tradeInfo.profit}% profit`,
        url: window.location.href,
      };
      
      if (navigator.share) {
        navigator.share(shareData);
      } else {
        alert('Trade shared on social media!');
      }
    },
    copyTradeInfo() {
      const info = `
        Trade: ${this.tradeInfo.pair}
        Type: ${this.tradeInfo.type}
        Profit: ${this.tradeInfo.profit}%
        Entry: $${this.tradeInfo.entry}
        Exit: $${this.tradeInfo.exit}
        Duration: ${this.tradeInfo.duration}
      `.trim();
      
      navigator.clipboard.writeText(info);
      this.$emit('copied');
    },
  },
};
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 300px;
}
</style>
