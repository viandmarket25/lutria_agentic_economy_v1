<template>
    <div class="relative overflow-hidden w-full h-full">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse table-auto">
          <thead class="bg-gray-50">
            <tr>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Symbol</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Ticket</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Open Time</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Close Time</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Type</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Volume</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Open Price</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Close Price</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Profit</th>
            </tr>
          </thead>
          <tbody v-if="history.length === 0">
            <tr>
              <td colspan="9" class="text-center text-gray-500 py-4">No history available.</td>
            </tr>
          </tbody>
          <TransitionGroup
            v-else
            name="list"
            tag="tbody"
            enter-active-class="transition-all duration-300 ease-out"
            leave-active-class="transition-all duration-300 ease-in"
            enter-from-class="opacity-0 -translate-x-4"
            leave-to-class="opacity-0 translate-x-4"
          >
            <tr v-for="entry in history"
                :key="entry.ticket"
                class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="px-4 py-2 text-[12px] font-medium">{{ entry.symbol }}</td>
              <td class="px-4 py-2 text-[12px] font-mono">{{ entry.ticket }}</td>
              <td class="px-4 py-2 text-[12px]">{{ formatTime(entry.openTime) }}</td>
              <td class="px-4 py-2 text-[12px]">{{ formatTime(entry.closeTime) }}</td>
              <td class="px-4 py-2 text-[12px]">
                <span :class="{'text-green-600': entry.type === 'buy', 'text-red-600': entry.type === 'sell'}">
                  {{ entry.type === 'buy' ? 'Buy' : 'Sell' }}
                </span>
              </td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">{{ entry.volume.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">${{ entry.openPrice.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">${{ entry.closePrice.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono"
                  :class="entry.profit >= 0 ? 'text-green-600' : 'text-red-600'">
                {{ entry.profit >= 0 ? '+' : '' }}${{ entry.profit.toFixed(2) }}
              </td>
            </tr>
          </TransitionGroup>
        </table>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "HistoryTable",
    props: {
      history: {
        type: Array,
        default: () => [],
      },
    },
    methods: {
      formatTime(time) {
        return new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date(time));
      },
    },
  };
  </script>