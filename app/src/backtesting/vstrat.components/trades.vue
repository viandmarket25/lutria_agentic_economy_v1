<template>
    <div class="trade-table h-[100vh] top-0 right-0  w-full transition-all duration-200">
      <!-- Sticky Header with Controls -->
      <div class="sticky px-3 top-0 mb-0 z-10 flex justify-center items-center p-1.5 border-gray-200  backdrop-blur-sm bg-opacity-95">
        
        <div class="flex items-center gap-2 ">
          <button
            @click="setView('table')"
            :class="[
              'px-2 py-1 text-[12px] rounded-lg font-medium text-gray-600 transition-colors duration-150',
              view === 'table' ? 'bg-[#e5e5e5] text-gray-800' : 'hover:bg-gray-50'
            ]"
          >
            <i class="fas fa-table mr-1"></i>
            Table
          </button>
          <button
            @click="setView('compact')"
            :class="[
              'px-2 py-1 text-[12px] rounded-lg font-medium text-gray-600 transition-colors duration-150',
              view === 'compact' ? ' bg-[#e5e5e5] text-gray-800' : 'hover:bg-gray-50'
            ]"
          >
            <i class="fas fa-list mr-1"></i>
            Compact
          </button>
         
        </div>
      </div>
  
      <!-- Content -->
      <div class="overflow-y-auto pb-60  h-[calc(100vh-4rem)] overscroll-contain">
        <div class="divide-y divide-gray-100">
          <!-- Table View -->
          <table
            v-if="view === 'table'"
            class="w-full table-auto border-collapse"
          >
            <thead class="bg-gray-50 sticky top-0">
              <tr>
                <th class="text-left px-4 py-2 text-[12px] font-semibold text-gray-600">Type</th>
                <th class="text-left px-4 py-2 text-[12px] font-semibold text-gray-600">Volume</th>
                <th class="text-left px-4 py-2 text-[12px] font-semibold text-gray-600">Profit</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(trade, index) in trades"
                :key="index"
                class="border-b hover:bg-gray-50"
              >
                <td class="px-4 py-2 text-[12px]">
                  <span
                    :class="trade.type === 'ORDER_TYPE_BUY' ? 'text-green-600' : 'text-red-600'"
                  >
                    {{ trade.type === 'ORDER_TYPE_BUY' ? 'Long' : 'Short' }}
                  </span>
                </td>
                <td class="px-4 py-2 text-[12px]">{{ trade.volume }}</td>
                <td
                  class="px-4 py-2 text-[12px]"
                  :class="trade.profit >= 0 ? 'text-green-600' : 'text-red-600'"
                >
                  {{ trade.profit >= 0 ? '+' : '' }}{{ trade.profit.toFixed(2) }} USD
                </td>
              </tr>
            </tbody>
          </table>
    
          <!-- Compact View -->
          <div v-if="view === 'compact'" class="p-2 space-y-2">
            <div
              v-for="(trade, index) in trades"
              :key="index"
              class="flex justify-between items-center p-2 border border-gray-200 rounded-xl hover:bg-gray-50"
            >
              <div>
                <p class="text-[12px] font-semibold">
                  {{ trade.type === 'ORDER_TYPE_BUY' ? 'Long' : 'Short' }}
                </p>
                <p class="text-xs text-gray-500">Vol: {{ trade.volume }}</p>
              </div>
              <div
                class="text-[12px] font-semibold"
                :class="trade.profit >= 0 ? 'text-green-500' : 'text-red-600'"
              >
                {{ trade.profit >= 0 ? '+' : '' }}{{ trade.profit.toFixed(2) }} USD
              </div>
            </div>
          </div>
        </div>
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
    data() {
      return {
        view: "table", // Default view
      };
    },
    methods: {
      setView(view) {
        this.view = view;
      },
      closeTrades() {
        this.$emit("close");
      },
    },
  };
  </script>
  
  <style scoped>
  .trade-table {
   
    z-index: 1000;
  }
  table th,
  table td {
    border: 1px solid #e5e7eb;
  }
  </style>