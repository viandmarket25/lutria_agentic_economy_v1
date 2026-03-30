<template>
  <div class="bg-theme-primary lg:px-2 rounded-lg">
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
              class="w-full h-7 pl-9 pr-4 bg-theme-tertiary rounded-lg text-[12px] text-theme-primary border border-theme-lux focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <!-- Type Filter -->
          <div class="relative">
            <select
              v-model="filters.type"
              class="h-7 pl-8 pr-3 bg-theme-tertiary rounded-lg text-xs text-theme-primary border border-theme-lux focus:outline-none focus:ring-1 focus:ring-accent appearance-none"
            >
              <option value="all">All Types</option>
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex mt-2 lg:mt-0 gap-2">
          <button 
            @click="exportTrades"
            class="inline-flex items-center h-7 px-4 text-[12px] bg-theme-tertiary text-theme-primary border border-theme-lux rounded-lg hover:bg-theme-hover"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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
    <div v-if="filteredTrades.length !== 0" class="  bg-theme-secondary overflow-x-auto lg:rounded-lg mt-2">
      <table class="w-full text-xs">
        <thead>
          <tr class="bg-theme-secondary">
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Time</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Token</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Type</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Amount</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Price</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Total Value</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Profit/Loss</th>
            <th class="h-10 px-4 text-left text-xs font-medium text-theme-muted tracking-wider">Actions</th>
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
              class="border-b border-theme-lux hover:bg-theme-hover/50">
            <td class="p-2 min-w-[160px] text-theme-primary">{{ formatDate(trade.timestamp) }}</td>
            <td class="p-2">
              <div class=" min-w-[140px] flex items-center">
                <img :src="trade.tokenImage" class="w-5 h-5 rounded-full mr-2">
                <span class="text-theme-primary">{{ trade.token }}</span>
              </div>
            </td>
            <td class="p-2">
              <span :class="[
                'px-2 py-1  font-medium rounded-full text-xs',
                trade.type === 'buy' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                   : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              ]">
                {{ trade.type }}
              </span>
            </td>
            <td class="p-2 text-theme-primary">{{ trade.amount }}</td>
            <td class="p-2 text-theme-primary">${{ trade.price.toFixed(2) }}</td>
            <td class="p-2 text-theme-primary">${{ (trade.amount * trade.price).toFixed(2) }}</td>
            <td class="p-2" :class="trade.pnl >= 0 ? 'text-green-500' : 'text-red-500'">
              {{ trade.pnl >= 0 ? '+' : '' }}${{ trade.pnl.toFixed(2) }}
            </td>
            <td class="p-2">
              <button
                @click="viewTransaction(trade)"
                class="p-1 text-theme-tertiary hover:text-theme-primary"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
              </button>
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
      const tokens = [
        { name: 'BONK', image: 'https://arweave.net/1VU2PZh3EZpNqV0nbVKJmvQVVR4Nw4hPyR94_jCgWFA' },
        { name: 'WIF', image: 'https://arweave.net/9ZDG4iCZkJ8TkkgJapwk8LKn7c5JRo_EYYLQQh0kspE' },
        { name: 'POPCAT', image: 'https://arweave.net/H5HTSAzyWRxjUgE8URh_yR1aB4KJChGsFjwwm8mZ9tI' },
        { name: 'MYRO', image: 'https://arweave.net/KqUmk45LtaV7vL6Dj_cJ_mGW_BhWVYGGzlPJPNUo8pQ' }
      ]
      
      const now = Date.now()
      const trades = []
      
      for (let i = 0; i < 20; i++) {
        const token = tokens[Math.floor(Math.random() * tokens.length)]
        const type = Math.random() > 0.5 ? 'buy' : 'sell'
        const price = (Math.random() * 0.001).toFixed(6)
        const amount = Math.floor(Math.random() * 100000)
        const pnl = type === 'buy' ? 
          Math.random() * 1000 : 
          -Math.random() * 1000
        
        trades.push({
          id: i + 1,
          timestamp: now - (Math.random() * 86400000 * 7), // Random time in last 7 days
          token: token.name,
          tokenImage: token.image,
          type,
          amount,
          price: parseFloat(price),
          pnl,
          txHash: `${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`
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