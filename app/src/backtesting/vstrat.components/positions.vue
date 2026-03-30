<template>
    <div class="relative overflow-hidden w-full h-full">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse table-auto">
          <thead class="bg-gray-50">
            <tr>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Symbol</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Ticket</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Time</th>
              <th class="w-[120px] text-left px-4 py-2 text-[11px] font-semibold text-gray-700">Type</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Volume</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Price</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">S/L</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">T/P</th>
              <th class="w-[120px] text-right px-4 py-2 text-[11px] font-semibold text-gray-700">Profit</th>
            </tr>
          </thead>
          <tbody v-if="positions.length === 0">
            <tr>
              <td colspan="9" class="text-center text-gray-500 py-4">No positions available.</td>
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
            <tr v-for="position in positions"
                :key="position.ticket"
                class="border-b divide-x divide-gray-100 border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="px-4 py-2 text-[12px] font-medium">{{ position.symbol }}</td>
              <td class="px-4 py-2 text-[12px] font-mono">{{ position.ticket }}</td>
              <td class="px-4 py-2 text-[12px]">{{ formatTime(position.time) }}</td>
              <td class="px-4 py-2 text-[12px]">
                <span :class="{'text-green-600': position.type === 'buy', 'text-red-600': position.type === 'sell'}">
                  {{ position.type === 'buy' ? 'Buy' : 'Sell' }}
                </span>
              </td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">{{ position.volume.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">${{ position.price.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">${{ position.sl.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono">${{ position.tp.toFixed(2) }}</td>
              <td class="px-4 py-2 text-[12px] text-right font-mono"
                  :class="position.profit >= 0 ? 'text-green-600' : 'text-red-600'">
                {{ position.profit >= 0 ? '+' : '' }}${{ position.profit.toFixed(2) }}
              </td>
            </tr>
          </TransitionGroup>
        </table>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PositionsTable',
    data() {
      return {
        positions: [
          {
            symbol: 'EURUSD',
            ticket: '12345678',
            time: new Date(),
            type: 'buy',
            volume: 0.1,
            price: 1.0850,
            sl: 1.0800,
            tp: 1.0900,
            profit: 25.50
          },
          {
            symbol: 'GBPUSD',
            ticket: '12345679',
            time: new Date(),
            type: 'sell',
            volume: 0.2,
            price: 1.2650,
            sl: 1.2700,
            tp: 1.2600,
            profit: -15.20
          }
        ]
      }
    },
    methods: {
      formatTime(time) {
        return new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        }).format(time)
      }
    }
  }
  </script>