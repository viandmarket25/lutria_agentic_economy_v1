<template>
  <div class="   lg:px-0 rounded-lg">
    <!-- Filters & Actions Bar  lg:border border-theme-lux  -->
    <div class="p-1 px-0.5">
      <div class="px-0.5 lg:px-0 flex flex-col md:flex-row gap-0">
        <div class="flex-1 flex gap-3">
          <!-- Search -->
          <div class="relative flex-1 max-w-md">
            <input
              v-model="filters.search"
              type="text" 
              placeholder="Search by token or transaction hash..."
              class="w-full h-7 pl-9 pr-4 bg-theme-secondary rounded-lg text-[12px] text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none"
            />
            <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <!-- Type Filter -->
          <div class="relative">
            <select
              v-model="filters.type"
              class="h-7 pl-8 pr-3 bg-theme-tertiary rounded-lg text-xs text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none appearance-none"
            >
              <option value="all">All Types</option>
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
              <option value="buy_limit">Buy Limit</option>
              <option value="sell_limit">Sell Limit</option>
              <option value="buy_stop">Buy Stop</option>
              <option value="sell_stop">Sell Stop</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex mt-2 lg:mt-0 gap-2 pr-1.5 ">
          <button 
            @click="exportTrades"
            class="inline-flex items-center h-7 px-4 text-[12px] bg-theme-tertiary text-theme-primary border border-theme-lux rounded-lg hover:bg-theme-hover"
          >
           
            <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15Zm-6.75-10.5a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V10.5Z" clip-rule="evenodd" />
</svg>

            Export
          </button>
          <button 
            @click="refreshTrades"
            class="inline-flex items-center h-7 px-4 text-[12px] bg-theme-tertiary text-theme-primary border border-theme-lux rounded-lg hover:bg-theme-hover"
            :disabled="loading"
          >
            <svg 
              class="w-4 h-4 mr-2"
              :class="{ 'animate-spin': loading }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>
    </div>

    <div class="  overflow-x-auto lg:rounded-lg mt-2 ">
        <table class="w-full text-xs">
    <template v-if="filteredTrades.length === 0">
            <tr>
              <td colspan="8" class="px-4 py-8 text-center text-theme-muted">
                <div class="flex flex-col items-center">
                  <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p>No trades found</p>
                </div>
              </td>
            </tr>
          </template>
          </table>
          </div>
    <!-- Trades Table -->
    <div v-if="filteredTrades.length !== 0" class="   overflow-x-auto  mt-2">
      <table class="w-full text-xs">
        <thead class="  ">
            <!-- divide-x-theme-lux -->
          <tr class=" border-b rounded-lg mb-2 overflow-hidden  bg-theme-primary  border-theme-lux divide-x-theme-lux ">
            <th class="h-10 w-[110px] px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Ticket</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Time</th>
            <th class="h-10 w-[120px] px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Symbol</th>
            <th class="h-10 w-[50px] px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Type</th>
            <th class="h-10 w-[50px] px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Volume</th>
            <th class="h-10 w-[90px] px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Price</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">S/L</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">T/P</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Swap</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Profit</th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr v-for="i in 5" :key="i" class="animate-pulse">
              <td v-for="j in 8" :key="j" class="px-4 py-3">
                <div class="h-4 bg-theme-tertiary rounded"></div>
              </td>
            </tr>
          </template>
     
          <tr v-for="trade in filteredTrades" 
              :key="trade.id"
              class="border-b border-theme-lux  divide-x-theme-lux  hover:bg-theme-secondary cursor-pointer">
            <td class="p-2  text-theme-secondary ">{{ trade.ticket }}</td>
            <td class="p-2 min-w-[160px] text-theme-primary">{{ formatDate(trade.timestamp) }}</td>
            <td class="p-2">
              <div class=" flex items-center">
              
                <span class="text-theme-primary">{{ trade.symbol }}</span>
              </div>
            </td>
            <td class="p-2">
              <span :class="[
                ' ml-1 px-2 py-1  font-medium rounded-md text-xs',
                trade.type === 'buy' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                   : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              ]">
                {{ trade.type }}
              </span>
            </td>
            <td class="p-2 text-theme-primary">{{ trade.volume }}</td>
            <td class="p-2 text-theme-primary">${{ trade.price.toFixed(2) }}</td>
            <td class="p-2 text-theme-primary">${{ trade.stopLoss.toFixed(2) }}</td>
            <td class="p-2 text-theme-primary">${{ trade.takeProfit.toFixed(2) }}</td>
            <td class="p-2 text-theme-primary">${{ trade.swap }}</td>
            <td class="p-2" :class="trade.profit >= 0 ? 'text-green-400' : 'text-red-400'">
              {{ trade.profit >= 0 ? '+' : '' }}${{ trade.profit.toFixed(2) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      filters: {
        search: '',
        type: 'all',
        sortBy: 'timestamp',
        sortDesc: true
      },
      trades: this.generateMockTrades() // Initialize with mock data
    }
  },

  computed: {
    filteredTrades() {
      let filtered = [...this.trades]
      
      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(trade => 
          trade.token.toLowerCase().includes(searchTerm) ||
          trade.txHash?.toLowerCase().includes(searchTerm)
        )
      }

      // Apply type filter
      if (this.filters.type !== 'all') {
        filtered = filtered.filter(trade => trade.type === this.filters.type)
      }

      // Apply sorting
      filtered.sort((a, b) => {
        const aVal = a[this.filters.sortBy]
        const bVal = b[this.filters.sortBy]
        const modifier = this.filters.sortDesc ? -1 : 1

        if (typeof aVal === 'string') {
          return aVal.localeCompare(bVal) * modifier
        }
        return (aVal - bVal) * modifier
      })

      return filtered
    }
  },

  methods: {
    generateMockTrades() {
      const symbols = [
        { name: 'EURUSD', digits: 5 },
        { name: 'GBPUSD', digits: 5 },
        { name: 'USDJPY', digits: 3 },
        { name: 'XAUUSD', digits: 2 },
        { name: 'BTCUSD', digits: 2 }
      ]
      
      const now = Date.now()
      const trades = []
      
      for (let i = 0; i < 20; i++) {
        const symbol = symbols[Math.floor(Math.random() * symbols.length)]
        const type = Math.random() > 0.5 ? 'Buy' : 'Sell'
        const volume = (Math.random() * 1.00).toFixed(2) // Lot size
        const price = type === 'buy' ? 
          (Math.random() * (1.10000 - 1.05000) + 1.05000).toFixed(symbol.digits) :
          (Math.random() * (1.10000 - 1.05000) + 1.05000).toFixed(symbol.digits)
        
        const stopLoss = type === 'buy' ? 
          (price - Math.random() * 0.00500).toFixed(symbol.digits) :
          (parseFloat(price) + Math.random() * 0.00500).toFixed(symbol.digits)
        
        const takeProfit = type === 'buy' ?
          (parseFloat(price) + Math.random() * 0.01000).toFixed(symbol.digits) :
          (price - Math.random() * 0.01000).toFixed(symbol.digits)

        trades.push({
          ticket: Math.floor(Math.random() * 100000000),
          timestamp: now - (Math.random() * 86400000 * 7),
          symbol: symbol.name,
          type,
          volume,
          price: parseFloat(price),
          stopLoss: parseFloat(stopLoss),
          takeProfit: parseFloat(takeProfit),
          swap: (Math.random() * 2 - 1).toFixed(2),
          profit: type === 'buy' ? 
            Math.random() * 1000 : 
            -Math.random() * 1000
        })
      }
      
      return trades.sort((a, b) => b.timestamp - a.timestamp)
    },

    formatDate(timestamp) {
      return new Date(timestamp).toLocaleString()
    },

    async refreshTrades() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.trades = this.generateMockTrades() // Refresh with new mock data
      } catch (error) {
        console.error('Error fetching trades:', error)
      } finally {
        this.loading = false
      }
    },

    exportTrades() {
      const csv = this.convertToCSV(this.filteredTrades)
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'trades.csv'
      a.click()
    },

    convertToCSV(data) {
      const headers = ['Time', 'Token', 'Type', 'Amount', 'Price', 'Total Value', 'Profit/Loss']
      const rows = data.map(t => [
        this.formatDate(t.timestamp),
        t.token,
        t.type,
        t.amount,
        t.price,
        t.amount * t.price,
        t.pnl
      ])
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    },

    viewTransaction(trade) {
      // Implement transaction details view
      console.log('View transaction:', trade)
    }
  },

  mounted() {
    this.refreshTrades()
  }
}
</script>