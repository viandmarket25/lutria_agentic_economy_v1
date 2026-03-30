<template>
    <div class="trade-insights  top-4  w-full  overflow-hidden">
      <!-- Header -->
    
      <!-- Insights Content -->
      <div class="p-3 space-y-4 h-[81vh] overflow-y-auto">
        <div
          v-for="(trade, index) in trades"
          :key="index"
          class="space-y-2 border-b border-gray-100 pb-4 last:border-0"
        >
          <!-- Trade Summary -->
          <div class="flex justify-between items-center">
            <div class="text-[12px]">
              <p>
                <span
                  class="font-semibold"
                  :class="trade.type === 'ORDER_TYPE_BUY' ? 'text-green-500' : 'text-red-500'"
                >
                  {{ trade.type === 'ORDER_TYPE_BUY' ? 'Long' : 'Short' }}
                </span>
                @ {{ trade.openPrice.toFixed(2) }} USD
              </p>
              <p class="text-[11px] text-gray-500">
                Closed @ {{ trade.closePrice.toFixed(2) }}
              </p>
            </div>
            <div
              class="text-[12px] font-medium"
              :class="trade.profit >= 0 ? 'text-green-500' : 'text-red-500'"
            >
              {{ trade.profit >= 0 ? '+' : '' }}{{ trade.profit.toFixed(2) }} USD
            </div>
          </div>
  
          <!-- Trade Comment -->
          <div class="flex gap-2 items-start">
            <div
              class="flex-shrink-0 w-7 h-7 text-[12px] border text-white rounded-lg flex items-center justify-center font-bold"
            >
            <svg class=" w-4 h-4 text-gray-900 " viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clip-rule="evenodd" />
</svg>

            </div>
            <div class="bg-white rounded-box px-3 py-2 text-sm">
              <p class="text-gray-800 text-[12.4px] ">
                {{ generateInsight(trade, index) }}
              </p>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Footer -->
      <div class="p-2 border-t border-gray-200 flex justify-end gap-2">
        <button
          @click="refreshInsights"
          class="px-3 py-1 text-[12px] text-blue-600 font-semibold rounded-lg hover:bg-blue-200"
        >
          Refresh
        </button>
      
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      trades: {
        type: Array,
        required: true,
      },
    },
    methods: {
      closeInsights() {
        this.$emit("close");
      },
      refreshInsights() {
        // Trigger refresh (in real use cases, this might involve fetching new data)
        console.log("Refreshing trade insights...");
      },
      generateInsight(trade, index) {
        // Dynamic insights based on trade data
        if (trade.profit > 0) {
          return `Great work on trade #${index + 1}! You made a profit of ${trade.profit.toFixed(
            2
          )} USD by entering at ${trade.openPrice.toFixed(2)} and closing at ${
            trade.closePrice
          }. Keep it up!`;
        } else {
          return `Trade #${index + 1} ended in a loss of ${trade.profit.toFixed(
            2
          )} USD. Consider reviewing your strategy or stop-loss settings for better outcomes.`;
        }
      },
    },
  };
  </script>
  
  <style scoped>
  .trade-insights {
    z-index: 1000;
  }
  </style>