<template>
  <div class="px-0 w-full h-screen overflow-scroll pb-[400px] mt-0.5">
    <!-- Filters & Actions Bar -->
    <div class="mb-0.5 p-1 px-0">
      <!-- First Row of Filters -->
      <div class="px-0.5 lg:px-0 flex flex-col gap-1.5 ">
        <div class="flex flex-wrap gap-2">
          <!-- Search -->
          <div class="ml-1 relative flex-1 min-w-[200px] max-w-md">
            <input v-model="filters.search" type="text" placeholder="Search by symbol, side, or duration..."
              class="w-full h-7 pl-9 pr-4 bg-theme-secondary rounded-md text-[12px] text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none" />
            <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <!-- Symbol Filter -->
          <div class="relative">
            <select v-model="filters.symbol"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
              <option value="all">All Symbols</option>
              <option v-for="symbol in uniqueSymbols" :key="symbol" :value="symbol">{{ symbol }}</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
          </div>

          <!-- Side Filter -->
          <div class="relative">
            <select v-model="filters.side"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[100px]">
              <option value="all">All Sides</option>
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>

          <!-- Duration Filter -->
          <div class="relative">
            <select v-model="filters.duration"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[110px]">
              <option value="all">All Durations</option>
              <option v-for="duration in uniqueDurations" :key="duration" :value="duration">{{ duration }}</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <!-- PNL Filter -->
          <div class="relative">
            <select v-model="filters.pnl"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[100px]">
              <option value="all">All P&L</option>
              <option value="profit">Profit</option>
              <option value="loss">Loss</option>
              <option value="big-win">Big Win (>$100)</option>
              <option value="small-win">Small Win (<$100)</option>
              <option value="big-loss">Big Loss (<-$100)</option>
              <option value="small-loss">Small Loss (>-$100)</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <div class="flex mb-1 p-1 px-0">
      <!-- Second Row of Filters -->
      <div class="pl-2 w-full flex gap-2 items-center">
        <!-- Size Range Filter -->
        <div class="flex items-center gap-2">
          <span class="text-[11px] text-theme-muted">Size:</span>
          <input v-model="filters.minSize" type="number" placeholder="Min"
            class="w-16 h-6 px-2 bg-theme-secondary rounded text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
          <span class="text-[11px] text-theme-muted">-</span>
          <input v-model="filters.maxSize" type="number" placeholder="Max"
            class="w-16 h-6 px-2 bg-theme-secondary rounded text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
        </div>

        <!-- Date Range Filter -->
        <div class="flex items-center gap-2">
          <span class="text-[11px] text-theme-muted">Date:</span>
          <select v-model="filters.dateRange"
            class="h-6 px-2 bg-theme-tertiary rounded text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none appearance-none">
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>

        <!-- Clear Filters -->
        <button @click="clearAllFilters" v-if="hasActiveFilters"
          class="inline-flex items-center h-6 px-3 text-[11px] bg-theme-secondary text-theme-muted border border-theme-lux rounded hover:bg-theme-hover">
          <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
          Clear
        </button>

        <!-- Filter Count -->
        <span v-if="hasActiveFilters" class="text-[11px] text-theme-muted">
          {{ filteredTrades.length }} of {{ trades.length }} trades
        </span>

        <!-- Summary Stats -->
        <div class="flex items-center gap-4 ml-auto">
          <div class="text-[11px] text-theme-muted">
            Win Rate: <span class="text-theme-primary font-medium">{{ winRate }}%</span>
          </div>
          <div class="text-[11px] text-theme-muted">
            Total P&L: <span :class="totalPnL >= 0 ? 'text-green-400' : 'text-red-400'" class="font-medium">${{ totalPnL.toLocaleString() }}</span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex mt-2 lg:mt-0 gap-2 pr-1.5">
           <button @click="exportTrades"
          class="inline-flex items-center h-[26px] px-4 text-[12px] text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover">
          <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15Zm-6.75-10.5a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V10.5Z" clip-rule="evenodd" />
          </svg>
          Export
        </button>
        <button @click="refreshTrades"
          class="inline-flex items-center h-[26px] px-1.5 text-[12px] text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover"
          :disabled="loading">
          <svg class="w-4 h-4 text-theme-tertiary" :class="{ 'animate-spin': loading }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>

    <div class="w-full border-theme-lux overflow-hidden">
      <!-- Empty State -->
      <div v-if="filteredTrades.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
        <table class="w-full text-xs">
          <tr>
            <td colspan="11" class="px-4 py-8 text-center text-theme-muted">
              <div class="flex flex-col items-center">
                <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p>No trade history found</p>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Header -->
      <div v-if="filteredTrades.length > 0" :class="gridCols"
        class="grid divide-x-theme-layout items-center bg-theme-tertiary font-normal text-[10px] text-theme-tertiary border-b border-theme-layout ">
        <div v-for="header in headers" :key="header" :class="[
          'py-1',
          header === 'Symbol' ? 'pl-4 pr-2 text-left' :
          header === 'Side' ? 'px-2 text-left' :
          ['Size', 'PNL', 'Entry', 'Exit', 'SL', 'TP'].includes(header) ? 'px-2 text-right' :
          ['Entry Time', 'Exit Time'].includes(header) ? 'px-2 text-left' :
          'px-2 text-left']">
          <span>{{ header }}</span>
          <span class="opacity-80" v-if="header === 'PNL'">(USDC)</span>
        </div>
      </div>

      <!-- Loading State -->
      <template v-if="loading && filteredTrades.length > 0">
        <div v-for="i in 5" :key="i" :class="gridCols" class="grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
          <div v-for="j in headers.length" :key="j" class="px-2 py-3">
            <div class="h-4 bg-theme-tertiary rounded"></div>
          </div>
        </div>
      </template>

      <!-- Rows -->
      <transition-group name="trade-animation" v-if="!loading">
        <div v-for="(trade, index) in paginatedTrades" :key="index" :class="gridCols"
          class=" grid divide-x-theme-layout text-theme-secondary items-center text-xs border-b border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
          <div class="pl-4 pr-2 py-1 text-left font-medium text-theme-primary">{{ trade.symbol }}</div>
          <div class="px-2 py-1 text-left">
            <span :class="trade.type === 'buy' ? 'text-[#329a75]' : 'text-[#b04b48]'" class="rounded px-0 py-0.5 font-medium text-xs">
              {{ trade.type === 'buy' ? 'BUY' : 'SELL' }}
            </span>
          </div>
          <div class="px-2 py-1 text-left">{{ trade.duration }}</div>
          <div class="px-2 py-1 text-right">{{ trade.volume }}</div>
          <div class="px-2 py-1 text-left">
            <div class="text-xs leading-tight">{{ formatDateTime(trade.openTime) }}</div>
          </div>
          <div class="px-2 py-1 text-left">
            <div class="text-xs leading-tight">{{ formatDateTime(trade.closeTime) }}</div>
          </div>
          <div class="px-2 py-1 text-right">{{ formatNumber(trade.openPrice) }}</div>
          <div class="px-2 py-1 text-right">{{ formatNumber(trade.closePrice) }}</div>
          <div class="px-2 py-1 text-right">{{ formatNumber(trade.stopLoss) }}</div>
          <div class="px-2 py-1 text-right">{{ formatNumber(trade.takeProfit) }}</div>
          <div class="px-2 py-1 text-right">
            <span :class="trade.profit > 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
              {{ formatUsdTotal(trade.profit) }}
            </span>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- Pagination -->
    <div v-if="filteredTrades.length > 0" class=" z-50 bg-layout w-full fixed bottom-1 right-1 flex items-center justify-between px-4 py-1 border-t border-theme-layout">
      <div class="flex items-center text-[11px] text-theme-muted">
        <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredTrades.length) }} of {{ filteredTrades.length }} trades</span>
      </div>
      <div class="flex items-center space-x-2">
        <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1"
          class="px-1 py-1 text-sm border-theme-layout rounded-md hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
          <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        
        <div class="flex space-x-0.5">
          <button v-for="page in visiblePages" :key="page" @click="goToPage(page)"
            :class="[
              'px-2 py-0.5 text-[11px] border rounded',
              page === currentPage 
                ? 'border-theme-layout hover:bg-theme-hover text-green-400' 
                : 'border-theme-layout hover:bg-theme-hover text-theme-tertiary'
            ]">
            {{ page }}
          </button>
        </div>
        
        <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages"
          class="px-1 py-1 text-sm border-theme-layout rounded-md hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
          <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VaultTrades',
  props: {
    vault: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      loading: false,
      gridCols: 'grid-cols-[140px_100px_90px_80px_220px_220px_100px_100px_120px_120px_100px]',
      headers: ['Symbol', 'Side', 'Duration', 'Size', 'Entry Time', 'Exit Time', 'Entry', 'Exit', 'SL', 'TP', 'PNL'],
      currentPage: 1,
      itemsPerPage: 25,
      filters: {
        search: '',
        symbol: 'all',
        side: 'all',
        duration: 'all',
        pnl: 'all',
        minSize: '',
        maxSize: '',
        dateRange: 'all',
        sortBy: 'openTime',
        sortDesc: true
      },
      trades: [
        {
          id: 1,
          symbol: 'BTCUSD',
          type: 'buy',
          duration: '4h 23m',
          volume: 0.5,
          openTime: Date.now() - 86400000 * 1,
          closeTime: Date.now() - 86400000 * 1 + 15780000,
          openPrice: 67234.50,
          closePrice: 68456.78,
          stopLoss: 66000.00,
          takeProfit: 69000.00,
          profit: 611.14
        },
        {
          id: 2,
          symbol: 'ETHUSD',
          type: 'sell',
          duration: '2h 15m',
          volume: 2.3,
          openTime: Date.now() - 86400000 * 2,
          closeTime: Date.now() - 86400000 * 2 + 8100000,
          openPrice: 3456.78,
          closePrice: 3398.45,
          stopLoss: 3500.00,
          takeProfit: 3350.00,
          profit: 134.16
        },
        {
          id: 3,
          symbol: 'XRPUSD',
          type: 'buy',
          duration: '3h 12m',
          volume: 1000,
          openTime: Date.now() - 86400000 * 4,
          closeTime: Date.now() - 86400000 * 4 + 11520000,
          openPrice: 0.5234,
          closePrice: 0.5189,
          stopLoss: 0.5100,
          takeProfit: 0.5350,
          profit: -45.00
        }
      ]
    }
  },
  computed: {
    uniqueSymbols() {
      return [...new Set(this.trades.map(trade => trade.symbol))].sort()
    },
    uniqueDurations() {
      return [...new Set(this.trades.map(trade => trade.duration))].sort()
    },
    hasActiveFilters() {
      return this.filters.search !== '' ||
        this.filters.symbol !== 'all' ||
        this.filters.side !== 'all' ||
        this.filters.duration !== 'all' ||
        this.filters.pnl !== 'all' ||
        this.filters.minSize !== '' ||
        this.filters.maxSize !== '' ||
        this.filters.dateRange !== 'all'
    },
    filteredTrades() {
      let filtered = [...this.trades]

      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(trade =>
          trade.symbol?.toLowerCase().includes(searchTerm) ||
          trade.type?.toLowerCase().includes(searchTerm) ||
          trade.duration?.toLowerCase().includes(searchTerm) ||
          trade.volume?.toString().includes(searchTerm)
        )
      }

      // Apply symbol filter
      if (this.filters.symbol !== 'all') {
        filtered = filtered.filter(trade => trade.symbol === this.filters.symbol)
      }

      // Apply side filter
      if (this.filters.side !== 'all') {
        filtered = filtered.filter(trade => trade.type === this.filters.side)
      }

      // Apply duration filter
      if (this.filters.duration !== 'all') {
        filtered = filtered.filter(trade => trade.duration === this.filters.duration)
      }

      // Apply PNL filter
      if (this.filters.pnl !== 'all') {
        if (this.filters.pnl === 'profit') {
          filtered = filtered.filter(trade => trade.profit > 0)
        } else if (this.filters.pnl === 'loss') {
          filtered = filtered.filter(trade => trade.profit < 0)
        } else if (this.filters.pnl === 'big-win') {
          filtered = filtered.filter(trade => trade.profit > 100)
        } else if (this.filters.pnl === 'small-win') {
          filtered = filtered.filter(trade => trade.profit > 0 && trade.profit <= 100)
        } else if (this.filters.pnl === 'big-loss') {
          filtered = filtered.filter(trade => trade.profit < -100)
        } else if (this.filters.pnl === 'small-loss') {
          filtered = filtered.filter(trade => trade.profit < 0 && trade.profit >= -100)
        }
      }

      // Apply size range filter
      if (this.filters.minSize !== '') {
        const minSize = parseFloat(this.filters.minSize)
        if (!isNaN(minSize)) {
          filtered = filtered.filter(trade => trade.volume >= minSize)
        }
      }
      if (this.filters.maxSize !== '') {
        const maxSize = parseFloat(this.filters.maxSize)
        if (!isNaN(maxSize)) {
          filtered = filtered.filter(trade => trade.volume <= maxSize)
        }
      }

      // Apply date range filter
      if (this.filters.dateRange !== 'all') {
        const now = new Date()
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const startOfWeek = new Date(startOfDay)
        startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay())
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        const startOfQuarter = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)
        const startOfYear = new Date(now.getFullYear(), 0, 1)

        let cutoffDate
        switch (this.filters.dateRange) {
          case 'today':
            cutoffDate = startOfDay
            break
          case 'week':
            cutoffDate = startOfWeek
            break
          case 'month':
            cutoffDate = startOfMonth
            break
          case 'quarter':
            cutoffDate = startOfQuarter
            break
          case 'year':
            cutoffDate = startOfYear
            break
        }

        if (cutoffDate) {
          filtered = filtered.filter(trade => new Date(trade.openTime) >= cutoffDate)
        }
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
    },
    winRate() {
      const profitableTrades = this.filteredTrades.filter(trade => trade.profit > 0).length
      return this.filteredTrades.length > 0 ? ((profitableTrades / this.filteredTrades.length) * 100).toFixed(1) : 0
    },
    totalPnL() {
      return this.filteredTrades.reduce((sum, trade) => sum + trade.profit, 0)
    },
    paginatedTrades() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredTrades.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredTrades.length / this.itemsPerPage)
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage
    },
    endIndex() {
      return Math.min(this.startIndex + this.itemsPerPage, this.filteredTrades.length)
    },
    visiblePages() {
      const pages = []
      const total = this.totalPages
      const current = this.currentPage
      
      if (total <= 7) {
        for (let i = 1; i <= total; i++) {
          pages.push(i)
        }
      } else {
        if (current <= 4) {
          for (let i = 1; i <= 5; i++) {
            pages.push(i)
          }
          pages.push('...')
          pages.push(total)
        } else if (current >= total - 3) {
          pages.push(1)
          pages.push('...')
          for (let i = total - 4; i <= total; i++) {
            pages.push(i)
          }
        } else {
          pages.push(1)
          pages.push('...')
          for (let i = current - 1; i <= current + 1; i++) {
            pages.push(i)
          }
          pages.push('...')
          pages.push(total)
        }
      }
      
      return pages.filter(page => page !== '...' || pages.indexOf(page) === pages.lastIndexOf(page))
    }
  },
  methods: {
    formatUsdTotal(usdTotal) {
      if (isNaN(usdTotal) || usdTotal == null) {
        return "Invalid USD Total";
      }
      const formatted = usdTotal.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return `${formatted}`;
    },
    formatNumber(num) {
      return new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2,
      }).format(num);
    },
    formatDateTime(timestamp) {
      if (!timestamp) return 'N/A';
      const date = new Date(timestamp);
      const now = new Date();
      const diffMs = now - date;
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      const dayStr = date.toLocaleDateString("en-US", { weekday: "short" });
      const timeStr = date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      });
      
      if (diffDays === 0) {
        return `Today (${dayStr}) ${timeStr}`;
      }
      
      if (diffDays === 1) {
        return `Yesterday (${dayStr}) ${timeStr}`;
      }
      
      if (diffDays < 7) {
        return `${dayStr} ${timeStr}`;
      }
      
      if (date.getFullYear() === now.getFullYear()) {
        const dateStr = date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric"
        });
        return `${dayStr}, ${dateStr}, ${timeStr}`;
      }
      
      const dateStr = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
      return `${dayStr}, ${dateStr}, ${timeStr}`;
    },
    async refreshTrades() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.$emit('refresh-trades')
      } catch (error) {
        console.error('Error refreshing trades:', error)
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
      a.download = 'vault-trades.csv'
      a.click()
      window.URL.revokeObjectURL(url)
    },
    convertToCSV(data) {
      const headers = ['Symbol', 'Side', 'Duration', 'Size', 'Entry Time', 'Exit Time', 'Entry Price', 'Exit Price', 'Stop Loss', 'Take Profit', 'PNL (USDC)']
      const rows = data.map(trade => [
        trade.symbol,
        trade.type.toUpperCase(),
        trade.duration,
        trade.volume,
        this.formatDateTime(trade.openTime),
        this.formatDateTime(trade.closeTime),
        this.formatNumber(trade.openPrice),
        this.formatNumber(trade.closePrice),
        this.formatNumber(trade.stopLoss),
        this.formatNumber(trade.takeProfit),
        this.formatUsdTotal(trade.profit)
      ])
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    },
    clearAllFilters() {
      this.filters = {
        search: '',
        symbol: 'all',
        side: 'all',
        duration: 'all',
        pnl: 'all',
        minSize: '',
        maxSize: '',
        dateRange: 'all',
        sortBy: 'openTime',
        sortDesc: true
      }
      this.currentPage = 1
    },
    goToPage(page) {
      if (page >= 1 && page <= this.totalPages && page !== '...') {
        this.currentPage = page
      }
    }
  }
}
</script>

<style scoped>
.trade-animation-enter-active {
  transition: all 0.3s ease-out;
}

.trade-animation-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.trade-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>