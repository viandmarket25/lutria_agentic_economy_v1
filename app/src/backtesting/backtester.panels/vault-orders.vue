<template>
  <div class="px-0 w-full h-screen overflow-scroll pb-[400px] mt-0.5">
    <!-- Filters & Actions Bar -->
    <div class="mb-0.5 p-1 px-0">
      <!-- First Row of Filters -->
      <div class="px-0.5 lg:px-0 flex flex-col gap-2">
        <div class="flex flex-wrap gap-1.5 ">
          <!-- Search -->
          <div class="ml-1 relative flex-1 min-w-[200px] max-w-md">
            <input v-model="filters.search" type="text" placeholder="Search by symbol, type, or order ID..."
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

          <!-- Type Filter -->
          <div class="relative">
            <select v-model="filters.type"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
              <option value="all">All Types</option>
              <option value="market">Market</option>
              <option value="limit">Limit</option>
              <option value="stop">Stop</option>
              <option value="stop-limit">Stop Limit</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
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

          <!-- Status Filter -->
          <div class="relative">
            <select v-model="filters.status"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="filled">Filled</option>
              <option value="cancelled">Cancelled</option>
              <option value="rejected">Rejected</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
          {{ filteredOrders.length }} of {{ orders.length }} orders
        </span>

        <!-- Summary Stats -->
        <div class="flex items-center gap-4 ml-auto">
          <div class="text-[11px] text-theme-muted">
            Pending: <span class="text-yellow-400 font-medium">{{ pendingOrders }}</span>
          </div>
          <div class="text-[11px] text-theme-muted">
            Filled: <span class="text-green-400 font-medium">{{ filledOrders }}</span>
          </div>
          <div class="text-[11px] text-theme-muted">
            Fill Rate: <span class="text-theme-primary font-medium">{{ fillRate }}%</span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex mt-2 lg:mt-0 gap-2 pr-1.5">
        <button @click="exportOrders"
          class="inline-flex items-center h-[26px] px-4 text-[12px] text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover">
          <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15Zm-6.75-10.5a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V10.5Z" clip-rule="evenodd" />
          </svg>
          Export
        </button>
        <button @click="refreshOrders"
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
      <div v-if="filteredOrders.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
        <table class="w-full text-xs">
          <tr>
            <td colspan="10" class="px-4 py-8 text-center text-theme-muted">
              <div class="flex flex-col items-center">
                <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                <p>No orders found</p>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Header -->
      <div v-if="filteredOrders.length > 0" :class="gridCols"
        class="grid divide-x-theme-layout items-center bg-theme-tertiary font-normal text-[10px] text-theme-tertiary border-b border-theme-layout ">
        <div v-for="header in headers" :key="header" :class="[
          'py-1',
          header === 'Order ID' ? 'pl-4 pr-2 text-left' :
          header === 'Symbol' ? 'px-2 text-left' :
          header === 'Type' ? 'px-2 text-left' :
          header === 'Side' ? 'px-2 text-left' :
          ['Size', 'Price', 'Filled'].includes(header) ? 'px-2 text-right' :
          ['Created', 'Status'].includes(header) ? 'px-2 text-left' :
          'px-2 text-left']">
          <span>{{ header }}</span>
        </div>
      </div>

      <!-- Loading State -->
      <template v-if="loading && filteredOrders.length > 0">
        <div v-for="i in 5" :key="i" :class="gridCols" class="grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
          <div v-for="j in headers.length" :key="j" class="px-2 py-3">
            <div class="h-4 bg-theme-tertiary rounded"></div>
          </div>
        </div>
      </template>

      <!-- Rows -->
      <transition-group name="order-animation" v-if="!loading">
        <div v-for="(order, index) in paginatedOrders" :key="index" :class="gridCols"
          class=" grid divide-x-theme-layout text-theme-secondary items-center text-xs border-b border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
          <div class="pl-4 pr-2 py-1 text-left">
            <div class="font-mono text-[11px] text-theme-primary">{{ order.orderId }}</div>
          </div>
          <div class="px-2 py-1 text-left font-medium text-theme-primary">{{ order.symbol }}</div>
          <div class="px-2 py-1 text-left">
            <span :class="getTypeColor(order.type)" class="rounded px-1 py-0.5 font-medium text-[10px]">
              {{ order.type.toUpperCase() }}
            </span>
          </div>
          <div class="px-2 py-1 text-left">
            <span :class="order.side === 'buy' ? 'text-[#329a75]' : 'text-[#b04b48]'" class="rounded px-0 py-0.5 font-medium text-xs">
              {{ order.side.toUpperCase() }}
            </span>
          </div>
          <div class="px-2 py-1 text-right">{{ order.size }}</div>
          <div class="px-2 py-1 text-right">{{ formatNumber(order.price) }}</div>
          <div class="px-2 py-1 text-right">
            <div class="flex items-center justify-end space-x-1">
              <span>{{ order.filled }}</span>
              <div class="w-8 bg-theme-primary/20 rounded-full h-1">
                <div class="bg-blue-500 h-1 rounded-full transition-all duration-300"
                     :style="`width: ${(order.filled / order.size) * 100}%`"></div>
              </div>
            </div>
          </div>
          <div class="px-2 py-1 text-left">
            <div class="text-xs leading-tight">{{ formatDateTime(order.createdAt) }}</div>
          </div>
          <div class="px-2 py-1 text-left">
            <span :class="getStatusColor(order.status)" class="rounded px-1 py-0.5 font-medium text-[10px]">
              {{ order.status.toUpperCase() }}
            </span>
          </div>
          <div class="  px-2 py-1 text-center">
            <span v-if="order.status === 'pending'" @click="cancelOrder(order)"
           class="  inline-flex text-red-400 border-theme-layout  border rounded px-0.5 py-0.5  text-[10px]">
               <svg class=" w-3 h-3 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
</svg>
            </span>
            <span v-else class="text-theme-muted text-[10px]">-</span>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- Pagination -->
    <div v-if="filteredOrders.length > 0" class=" z-50 bg-layout w-full fixed bottom-1 right-1 flex items-center justify-between px-4 py-1 border-t border-theme-layout">
      <div class="flex items-center text-[11px] text-theme-muted">
        <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredOrders.length) }} of {{ filteredOrders.length }} orders</span>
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
  name: 'VaultOrders',
  props: {
    vault: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      loading: false,
      gridCols: 'grid-cols-[300px_140px_140px_80px_80px_100px_100px_240px_160px_80px]',
      headers: ['Order ID', 'Symbol', 'Type', 'Side', 'Size', 'Price', 'Filled', 'Created', 'Status', 'Action'],
      currentPage: 1,
      itemsPerPage: 25,
      filters: {
        search: '',
        symbol: 'all',
        type: 'all',
        side: 'all',
        status: 'all',
        minSize: '',
        maxSize: '',
        dateRange: 'all',
        sortBy: 'createdAt',
        sortDesc: true
      },
      orders: [
        {
          id: 1,
          orderId: 'ORD001234',
          symbol: 'BTCUSD',
          type: 'limit',
          side: 'buy',
          size: 0.5,
          price: 67000.00,
          filled: 0.5,
          createdAt: Date.now() - 3600000 * 2,
          status: 'filled'
        },
        {
          id: 2,
          orderId: 'ORD001235',
          symbol: 'ETHUSD',
          type: 'market',
          side: 'sell',
          size: 2.3,
          price: 3456.78,
          filled: 2.3,
          createdAt: Date.now() - 3600000 * 4,
          status: 'filled'
        },
        {
          id: 3,
          orderId: 'ORD001236',
          symbol: 'BTCUSD',
          type: 'limit',
          side: 'buy',
          size: 0.25,
          price: 66500.00,
          filled: 0,
          createdAt: Date.now() - 3600000 * 1,
          status: 'pending'
        }
      ]
    }
  },
  computed: {
    uniqueSymbols() {
      return [...new Set(this.orders.map(order => order.symbol))].sort()
    },
    hasActiveFilters() {
      return this.filters.search !== '' ||
        this.filters.symbol !== 'all' ||
        this.filters.type !== 'all' ||
        this.filters.side !== 'all' ||
        this.filters.status !== 'all' ||
        this.filters.minSize !== '' ||
        this.filters.maxSize !== '' ||
        this.filters.dateRange !== 'all'
    },
    filteredOrders() {
      let filtered = [...this.orders]

      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(order =>
          order.orderId?.toLowerCase().includes(searchTerm) ||
          order.symbol?.toLowerCase().includes(searchTerm) ||
          order.type?.toLowerCase().includes(searchTerm) ||
          order.side?.toLowerCase().includes(searchTerm)
        )
      }

      // Apply symbol filter
      if (this.filters.symbol !== 'all') {
        filtered = filtered.filter(order => order.symbol === this.filters.symbol)
      }

      // Apply type filter
      if (this.filters.type !== 'all') {
        filtered = filtered.filter(order => order.type === this.filters.type)
      }

      // Apply side filter
      if (this.filters.side !== 'all') {
        filtered = filtered.filter(order => order.side === this.filters.side)
      }

      // Apply status filter
      if (this.filters.status !== 'all') {
        filtered = filtered.filter(order => order.status === this.filters.status)
      }

      // Apply size range filter
      if (this.filters.minSize !== '') {
        const minSize = parseFloat(this.filters.minSize)
        if (!isNaN(minSize)) {
          filtered = filtered.filter(order => order.size >= minSize)
        }
      }
      if (this.filters.maxSize !== '') {
        const maxSize = parseFloat(this.filters.maxSize)
        if (!isNaN(maxSize)) {
          filtered = filtered.filter(order => order.size <= maxSize)
        }
      }

      // Apply date range filter
      if (this.filters.dateRange !== 'all') {
        const now = new Date()
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const startOfWeek = new Date(startOfDay)
        startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay())
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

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
        }

        if (cutoffDate) {
          filtered = filtered.filter(order => new Date(order.createdAt) >= cutoffDate)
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
    pendingOrders() {
      return this.filteredOrders.filter(order => order.status === 'pending').length
    },
    filledOrders() {
      return this.filteredOrders.filter(order => order.status === 'filled').length
    },
    fillRate() {
      const totalOrders = this.filteredOrders.length
      return totalOrders > 0 ? ((this.filledOrders / totalOrders) * 100).toFixed(1) : 0
    },
    paginatedOrders() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredOrders.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredOrders.length / this.itemsPerPage)
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage
    },
    endIndex() {
      return Math.min(this.startIndex + this.itemsPerPage, this.filteredOrders.length)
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
    getTypeColor(type) {
      const colors = {
        market: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
        limit: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        stop: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
        'stop-limit': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300'
      }
      return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300'
    },
    getStatusColor(status) {
      const colors = {
        pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        filled: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        cancelled: 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300',
        rejected: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
      }
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300'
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
    cancelOrder(order) {
      // Simulate order cancellation
      order.status = 'cancelled'
      this.$emit('order-cancelled', order)
    },
    async refreshOrders() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.$emit('refresh-orders')
      } catch (error) {
        console.error('Error refreshing orders:', error)
      } finally {
        this.loading = false
      }
    },
    exportOrders() {
      const csv = this.convertToCSV(this.filteredOrders)
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'vault-orders.csv'
      a.click()
      window.URL.revokeObjectURL(url)
    },
    convertToCSV(data) {
      const headers = ['Order ID', 'Symbol', 'Type', 'Side', 'Size', 'Price', 'Filled', 'Created', 'Status']
      const rows = data.map(order => [
        order.orderId,
        order.symbol,
        order.type.toUpperCase(),
        order.side.toUpperCase(),
        order.size,
        this.formatNumber(order.price),
        order.filled,
        this.formatDateTime(order.createdAt),
        order.status.toUpperCase()
      ])
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    },
    clearAllFilters() {
      this.filters = {
        search: '',
        symbol: 'all',
        type: 'all',
        side: 'all',
        status: 'all',
        minSize: '',
        maxSize: '',
        dateRange: 'all',
        sortBy: 'createdAt',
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
.order-animation-enter-active {
  transition: all 0.3s ease-out;
}

.order-animation-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.order-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>