<template>
  <div class=" px-0 w-full h-screen overflow-scroll pb-[400px] mt-0.5">
    <!-- Filters & Actions Bar -->
    <div class="mb-0.5 p-1 px-0">
      <!-- First Row of Filters -->
      <div class="px-0.5 lg:px-0 flex flex-col gap-2">
        <span class=" border-theme-layout flex justify-between ">

          <div class="  flex flex-wrap gap-1 ">
            <!-- Search -->
            <div class="ml-1 relative flex-1 min-w-[250px] max-w-md">
              <input v-model="filters.search" type="text" placeholder="Search by symbol, side, or size..."
                class="w-full h-7 pl-9 pr-4 bg-theme-secondary rounded-md text-[12px] text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none" />
              <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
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
              <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
              </svg>
            </div>

            <!-- Side Filter -->
            <div class="relative">
              <select v-model="filters.side"
                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[100px]">
                <option value="all">All Sides</option>
                <option value="long">Long</option>
                <option value="short">Short</option>
              </select>
              <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>


            <!-- PNL Filter -->
            <div class="relative">
              <select v-model="filters.pnl"
                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[100px]">
                <option value="all">All P&L</option>
                <option value="profit">Profit</option>
                <option value="loss">Loss</option>
              </select>
              <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          </div>
          <!-- Actions -->
          <div class=" ml-4 flex mt-2 lg:mt-0 gap-2 pr-1.5">

            <button @click="refreshPositions"
              class="inline-flex items-center h-[26px] px-1.5 text-[12px]  text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover"
              :disabled="loading">
              <svg class="w-4 h-4 text-theme-tertiary  " :class="{ 'animate-spin': loading }" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>

        </span>


      </div>
    </div>

    <div class="flex mb-1 p-1 px-0">
      <!-- Second Row of Filters -->
      <div class="pl-2 w-full flex gap-2 items-center">
        <!-- Size Range Filter -->
        <div class="flex items-center gap-2">
          <span class="text-[11px] text-theme-muted">Size:</span>
          <input v-model="filters.minSize" type="number" placeholder="Min"
            class="w-16 h-6 px-2 bg-theme-primary rounded-md text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
          <span class="text-[11px] text-theme-muted">-</span>
          <input v-model="filters.maxSize" type="number" placeholder="Max"
            class="w-16 h-6 px-2 bg-theme-primary rounded-md text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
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
          {{ filteredPositions.length }} of {{ positions.length }} positions
        </span>

      </div>


    </div>

    <div class="w-full border-theme-lux overflow-hidden">
      <!-- Empty State -->
      <div v-if="filteredPositions.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
        <table class="w-full text-xs">
          <tr>
            <td colspan="10" class="px-4 py-8 text-center text-theme-muted">
              <div class="flex flex-col items-center">
                <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p>No positions found</p>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Header -->
      <div v-if="filteredPositions.length > 0" :class="gridCols"
        class="grid divide-x-theme-layout divide-y-theme-layout items-center bg-theme-tertiary font-normal text-[10px] text-theme-tertiary border-b border-theme-layout ">
        <div v-for="header in headers" :key="header" :class="[
          'py-1',
          header === 'Symbol' ? 'pl-4 pr-2 text-left' :
            header === 'Side' ? 'px-2 text-left' :
              ['Size', 'Entry Price', 'Current Price', 'Unrealized P&L', 'Realized P&L'].includes(header) ? 'px-2 text-right' :
                ['Open Time', 'Status'].includes(header) ? 'px-2 text-left' :
                  'px-2 text-left']">
          <span>{{ header }}</span>
          <span class="opacity-80" v-if="header.includes('P&L')">(USDC)</span>
        </div>
      </div>

      <!-- Loading State -->
      <template v-if="loading && filteredPositions.length > 0">
        <div v-for="i in 25" :key="i" :class="gridCols"
          class="grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
          <div v-for="j in headers.length" :key="j" class="px-0.5 py-0.5">
            <div class="h-4 bg-theme-tertiary "></div>
          </div>
        </div>
      </template>

      <!-- Rows bg-columns  -->
      <transition-group name="position-animation" v-if="!loading">
        <div v-for="(position, index) in paginatedPositions" :key="index" :class="gridCols"
          class="grid divide-x-theme-layout text-theme-secondary items-center text-xs border-b border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
          <div class="pl-4 pr-2 py-1 text-left font-medium text-theme-primary">{{ position.symbol }}</div>
          <div class="px-2 py-1 text-left">
            <span :class="position.side === 'long' ? 'text-[#329a75]' : 'text-[#b04b48]'"
              class="rounded px-0 py-0.5 font-medium text-xs">
              {{ position.side.toUpperCase() }}
            </span>
          </div>
          <div class="px-2 py-1 text-right">{{ position.size }}</div>
          <div class="px-2 py-1 text-right">{{ formatNumber(position.entryPrice) }}</div>
          <div class="px-2 py-1 text-right">{{ formatNumber(position.currentPrice) }}</div>
          <div class="px-2 py-1 text-left">
            <div class="text-xs leading-tight">{{ formatDateTime(position.openTime) }}</div>
          </div>
          <div class="px-2 py-1 text-right">
            <span :class="position.unrealizedPnL >= 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
              {{ formatUsdTotal(position.unrealizedPnL) }}
            </span>
          </div>
          <div class="px-2 py-1 text-right">
            <span :class="position.realizedPnL >= 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
              {{ formatUsdTotal(position.realizedPnL) }}
            </span>
          </div>
          <div class="px-2 py-1 text-left">
            <span :class="getStatusColor(position.status)" class="rounded px-1 py-0.5 font-medium text-[10px]">
              {{ position.status.toUpperCase() }}
            </span>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- Pagination -->
    <div v-if="filteredPositions.length > 0" class=" z-50 bg-layout w-full fixed bottom-1 right-1 flex items-center justify-between px-4 py-1 border-t border-theme-layout">
      <div class="flex items-center text-[11px] text-theme-muted">
        <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredPositions.length) }} of {{ filteredPositions.length }} positions</span>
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
  name: 'VaultPositions',
  props: {
    vault: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      loading: false,
      gridCols: 'grid-cols-[260px_80px_80px_150px_150px_240px_180px_160px_80px]',
      headers: ['Symbol', 'Side', 'Size', 'Entry Price', 'Current Price', 'Open Time', 'Unrealized P&L', 'Realized P&L', 'Status'],
      currentPage: 1,
      itemsPerPage: 25,
      filters: {
        search: '',
        symbol: 'all',
        side: 'all',
        status: 'all',
        pnl: 'all',
        minSize: '',
        maxSize: '',
        sortBy: 'openTime',
        sortDesc: true
      },
      positions: [
        {
          id: 1,
          symbol: 'BTCUSD',
          side: 'long',
          size: 0.5,
          entryPrice: 67234.50,
          currentPrice: 68456.78,
          openTime: Date.now() - 3600000 * 4,
          unrealizedPnL: 611.14,
          realizedPnL: 0,
          status: 'open'
        },
        {
          id: 2,
          symbol: 'ETHUSD',
          side: 'short',
          size: 2.3,
          entryPrice: 3456.78,
          currentPrice: 3398.45,
          openTime: Date.now() - 3600000 * 8,
          unrealizedPnL: 134.16,
          realizedPnL: 0,
          status: 'open'
        },
        {
          id: 3,
          symbol: 'XRPUSD',
          side: 'long',
          size: 1000,
          entryPrice: 0.5234,
          currentPrice: 0.5189,
          openTime: Date.now() - 3600000 * 18,
          unrealizedPnL: -45.00,
          realizedPnL: 0,
          status: 'open'
        }
      ]
    }
  },
  computed: {
    uniqueSymbols() {
      return [...new Set(this.positions.map(position => position.symbol))].sort()
    },
    hasActiveFilters() {
      return this.filters.search !== '' ||
        this.filters.symbol !== 'all' ||
        this.filters.side !== 'all' ||
        this.filters.status !== 'all' ||
        this.filters.pnl !== 'all' ||
        this.filters.minSize !== '' ||
        this.filters.maxSize !== ''
    },
    filteredPositions() {
      let filtered = [...this.positions]

      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(position =>
          position.symbol?.toLowerCase().includes(searchTerm) ||
          position.side?.toLowerCase().includes(searchTerm) ||
          position.size?.toString().includes(searchTerm)
        )
      }

      // Apply symbol filter
      if (this.filters.symbol !== 'all') {
        filtered = filtered.filter(position => position.symbol === this.filters.symbol)
      }

      // Apply side filter
      if (this.filters.side !== 'all') {
        filtered = filtered.filter(position => position.side === this.filters.side)
      }

      // Apply status filter
      if (this.filters.status !== 'all') {
        filtered = filtered.filter(position => position.status === this.filters.status)
      }

      // Apply PNL filter
      if (this.filters.pnl !== 'all') {
        if (this.filters.pnl === 'profit') {
          filtered = filtered.filter(position => (position.unrealizedPnL + position.realizedPnL) > 0)
        } else if (this.filters.pnl === 'loss') {
          filtered = filtered.filter(position => (position.unrealizedPnL + position.realizedPnL) < 0)
        }
      }

      // Apply size range filter
      if (this.filters.minSize !== '') {
        const minSize = parseFloat(this.filters.minSize)
        if (!isNaN(minSize)) {
          filtered = filtered.filter(position => position.size >= minSize)
        }
      }
      if (this.filters.maxSize !== '') {
        const maxSize = parseFloat(this.filters.maxSize)
        if (!isNaN(maxSize)) {
          filtered = filtered.filter(position => position.size <= maxSize)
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
    openPositions() {
      return this.filteredPositions.filter(position => position.status === 'open').length
    },
    totalPnL() {
      return this.filteredPositions.reduce((sum, position) => sum + position.unrealizedPnL + position.realizedPnL, 0)
    },
    paginatedPositions() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredPositions.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredPositions.length / this.itemsPerPage)
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage
    },
    endIndex() {
      return Math.min(this.startIndex + this.itemsPerPage, this.filteredPositions.length)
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
    getStatusColor(status) {
      const colors = {
        open: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        closed: 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300'
      }
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300'
    },
    formatUsdTotal(amount) {
      if (isNaN(amount) || amount == null) return 'N/A'
      const formatted = Math.abs(amount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
      return amount >= 0 ? `+${formatted}` : `-${formatted}`
    },
    formatNumber(num) {
      return new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 2,
      }).format(num)
    },
    formatDateTime(timestamp) {
      if (!timestamp) return 'N/A'
      const date = new Date(timestamp)
      const now = new Date()
      const diffMs = now - date
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

      const dayStr = date.toLocaleDateString('en-US', { weekday: 'short' })
      const timeStr = date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })

      if (diffDays === 0) {
        return `Today (${dayStr}) ${timeStr}`
      }

      if (diffDays === 1) {
        return `Yesterday (${dayStr}) ${timeStr}`
      }

      if (diffDays < 7) {
        return `${dayStr} ${timeStr}`
      }

      const dateStr = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      })
      return `${dayStr}, ${dateStr}, ${timeStr}`
    },
    async refreshPositions() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.$emit('refresh-positions')
      } catch (error) {
        console.error('Error refreshing positions:', error)
      } finally {
        this.loading = false
      }
    },
    exportPositions() {
      const csv = this.convertToCSV(this.filteredPositions)
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'vault-positions.csv'
      a.click()
      window.URL.revokeObjectURL(url)
    },
    convertToCSV(data) {
      const headers = ['Symbol', 'Side', 'Size', 'Entry Price', 'Current Price', 'Open Time', 'Unrealized P&L (USDC)', 'Realized P&L (USDC)', 'Status']
      const rows = data.map(position => [
        position.symbol,
        position.side.toUpperCase(),
        position.size,
        this.formatNumber(position.entryPrice),
        this.formatNumber(position.currentPrice),
        this.formatDateTime(position.openTime),
        this.formatUsdTotal(position.unrealizedPnL),
        this.formatUsdTotal(position.realizedPnL),
        position.status.toUpperCase()
      ])
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    },
    clearAllFilters() {
      this.filters = {
        search: '',
        symbol: 'all',
        side: 'all',
        status: 'all',
        pnl: 'all',
        minSize: '',
        maxSize: '',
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
.position-animation-enter-active {
  transition: all 0.3s ease-out;
}

.position-animation-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.position-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>