<template>
  <div class="px-0 w-full h-screen overflow-scroll pb-[400px] mt-0.5">
    <!-- Filters & Actions Bar -->
    <div class="mb-0.5 p-1 px-0">
      <!-- First Row of Filters -->
      <div class="px-0.5 lg:px-0 flex flex-col gap-2">
        <div class="flex flex-wrap gap-1.5 ">
          <!-- Search -->
          <div class="ml-1 relative flex-1 min-w-[200px] max-w-md">
            <input v-model="filters.search" type="text" placeholder="Search by hash, address, or amount..."
              class="w-full h-7 pl-9 pr-4 bg-theme-secondary rounded-md text-[12px] text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none" />
            <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <!-- Type Filter -->
          <div class="relative">
            <select v-model="filters.type"
              class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
              <option value="all">All Types</option>
              <option value="deposit">Deposit</option>
              <option value="withdraw">Withdraw</option>
              <option value="fee">Fee</option>
              <option value="profit">Profit</option>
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
              <option value="confirmed">Confirmed</option>
              <option value="failed">Failed</option>
            </select>
            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <!-- Amount Range Filter -->
          <div class="flex items-center gap-2">
            <span class="text-[11px] text-theme-muted">Amount:</span>
            <input v-model="filters.minAmount" type="number" placeholder="Min"
              class="w-20 h-6 px-2 bg-theme-secondary rounded text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
            <span class="text-[11px] text-theme-muted">-</span>
            <input v-model="filters.maxAmount" type="number" placeholder="Max"
              class="w-20 h-6 px-2 bg-theme-secondary rounded text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
          </div>
        </div>
      </div>
    </div>

    <div class="flex mb-1 p-1 px-0">
      <!-- Second Row of Filters -->
      <div class="pl-2 w-full flex gap-2 items-center">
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
          {{ filteredTransactions.length }} of {{ transactions.length }} transactions
        </span>
      </div>

      <!-- Actions -->
      <div class="flex mt-2 lg:mt-0 gap-2 pr-1.5">
        <button @click="exportTransactions"
          class="inline-flex items-center h-[26px] px-4 text-[12px] text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover">
          <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15Zm-6.75-10.5a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V10.5Z" clip-rule="evenodd" />
          </svg>
          Export
        </button>
        <button @click="refreshTransactions"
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
      <div v-if="filteredTransactions.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
        <table class="w-full text-xs">
          <tr>
            <td colspan="8" class="px-4 py-8 text-center text-theme-muted">
              <div class="flex flex-col items-center">
                <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p>No transactions found</p>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Header -->
      <div v-if="filteredTransactions.length > 0" :class="gridCols"
        class="grid divide-x-theme-layout items-center bg-theme-tertiary font-normal text-[10px] text-theme-tertiary border-b border-theme-layout ">
        <div v-for="header in headers" :key="header" :class="[
          'py-1',
          header === 'Hash' ? 'pl-4 pr-2 text-left' :
          header === 'Type' ? 'px-2 text-left' :
          ['Amount', 'Fee'].includes(header) ? 'px-2 text-right' :
          ['Date', 'From', 'To', 'Status'].includes(header) ? 'px-2 text-left' :
          'px-2 text-left']">
          <span>{{ header }}</span>
          <span class="opacity-80" v-if="header === 'Amount'">(USDC)</span>
        </div>
      </div>

      <!-- Loading State -->
      <template v-if="loading && filteredTransactions.length > 0">
        <div v-for="i in 5" :key="i" :class="gridCols" class="grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
          <div v-for="j in headers.length" :key="j" class="px-2 py-3">
            <div class="h-4 bg-theme-tertiary rounded"></div>
          </div>
        </div>
      </template>

      <!-- Rows -->
      <transition-group name="transaction-animation" v-if="!loading">
        <div v-for="(transaction, index) in paginatedTransactions" :key="index" :class="gridCols"
          class=" grid divide-x-theme-layout text-theme-secondary items-center text-xs border-b border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
          <div class="pl-4 pr-2 py-1 text-left">
            <div class="font-mono text-[11px] text-theme-primary">{{ shortenHash(transaction.hash) }}</div>
          </div>
          <div class="px-2 py-1 text-left">
            <span :class="getTypeColor(transaction.type)" class="rounded px-1 py-0.5 font-medium text-[10px]">
              {{ transaction.type.toUpperCase() }}
            </span>
          </div>
          <div class="px-2 py-1 text-left">
            <div class="text-xs leading-tight">{{ formatDateTime(transaction.timestamp) }}</div>
          </div>
          <div class="px-2 py-1 text-left">
            <div class="font-mono text-[11px]">{{ shortenAddress(transaction.from) }}</div>
          </div>
          <div class="px-2 py-1 text-left">
            <div class="font-mono text-[11px]">{{ shortenAddress(transaction.to) }}</div>
          </div>
          <div class="px-2 py-1 text-right">
            <span :class="transaction.amount > 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
              {{ formatUsdTotal(transaction.amount) }}
            </span>
          </div>
          <div class="px-2 py-1 text-right">{{ formatUsdTotal(transaction.fee) }}</div>
          <div class="px-2 py-1 text-left">
            <span :class="getStatusColor(transaction.status)" class="rounded px-1 py-0.5 font-medium text-[10px]">
              {{ transaction.status.toUpperCase() }}
            </span>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- Pagination -->
    <div v-if="filteredTransactions.length > 0" class=" z-50 bg-layout w-full fixed bottom-1 right-1 flex items-center justify-between px-4 py-1 border-t border-theme-layout">
      <div class="flex items-center text-[11px] text-theme-muted">
        <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredTransactions.length) }} of {{ filteredTransactions.length }} transactions</span>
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
  name: 'VaultTransactions',
  props: {
    vault: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      loading: false,
      gridCols: 'grid-cols-[320px_160px_180px_160px_160px_160px_80px_100px]',
      headers: ['Hash', 'Type', 'Date', 'From', 'To', 'Amount', 'Fee', 'Status'],
      currentPage: 1,
      itemsPerPage: 25,
      filters: {
        search: '',
        type: 'all',
        status: 'all',
        minAmount: '',
        maxAmount: '',
        dateRange: 'all',
        sortBy: 'timestamp',
        sortDesc: true
      },
      transactions: [
        {
          id: 1,
          hash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef12',
          type: 'deposit',
          timestamp: Date.now() - 3600000 * 2,
          from: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
          to: this.vault?.address || '0x8f3CF7ad23Cd3CaDbD9735AFf958023239c6A063',
          amount: 5000,
          fee: 2.5,
          status: 'confirmed'
        },
        {
          id: 2,
          hash: '0x2b3c4d5e6f7890abcdef1234567890abcdef1234',
          type: 'withdraw',
          timestamp: Date.now() - 3600000 * 6,
          from: this.vault?.address || '0x8f3CF7ad23Cd3CaDbD9735AFf958023239c6A063',
          to: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
          amount: -1500,
          fee: 1.8,
          status: 'confirmed'
        },
        {
          id: 3,
          hash: '0x3c4d5e6f7890abcdef1234567890abcdef123456',
          type: 'profit',
          timestamp: Date.now() - 3600000 * 12,
          from: '0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6',
          to: this.vault?.address || '0x8f3CF7ad23Cd3CaDbD9735AFf958023239c6A063',
          amount: 789.12,
          fee: 0,
          status: 'confirmed'
        }
      ]
    }
  },
  computed: {
    hasActiveFilters() {
      return this.filters.search !== '' ||
        this.filters.type !== 'all' ||
        this.filters.status !== 'all' ||
        this.filters.minAmount !== '' ||
        this.filters.maxAmount !== '' ||
        this.filters.dateRange !== 'all'
    },
    filteredTransactions() {
      let filtered = [...this.transactions]

      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(tx =>
          tx.hash?.toLowerCase().includes(searchTerm) ||
          tx.from?.toLowerCase().includes(searchTerm) ||
          tx.to?.toLowerCase().includes(searchTerm) ||
          tx.amount?.toString().includes(searchTerm)
        )
      }

      // Apply type filter
      if (this.filters.type !== 'all') {
        filtered = filtered.filter(tx => tx.type === this.filters.type)
      }

      // Apply status filter
      if (this.filters.status !== 'all') {
        filtered = filtered.filter(tx => tx.status === this.filters.status)
      }

      // Apply amount range filter
      if (this.filters.minAmount !== '') {
        const minAmount = parseFloat(this.filters.minAmount)
        if (!isNaN(minAmount)) {
          filtered = filtered.filter(tx => Math.abs(tx.amount) >= minAmount)
        }
      }
      if (this.filters.maxAmount !== '') {
        const maxAmount = parseFloat(this.filters.maxAmount)
        if (!isNaN(maxAmount)) {
          filtered = filtered.filter(tx => Math.abs(tx.amount) <= maxAmount)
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
          filtered = filtered.filter(tx => new Date(tx.timestamp) >= cutoffDate)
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
    paginatedTransactions() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredTransactions.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredTransactions.length / this.itemsPerPage)
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage
    },
    endIndex() {
      return Math.min(this.startIndex + this.itemsPerPage, this.filteredTransactions.length)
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
        deposit: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        withdraw: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        fee: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
        profit: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300'
      }
      return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300'
    },
    getStatusColor(status) {
      const colors = {
        confirmed: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        failed: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
      }
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300'
    },
    shortenHash(hash) {
      if (!hash) return ''
      return `${hash.slice(0, 8)}...${hash.slice(-6)}`
    },
    shortenAddress(address) {
      if (!address) return ''
      return `${address.slice(0, 6)}...${address.slice(-4)}`
    },
    formatUsdTotal(amount) {
      if (isNaN(amount) || amount == null) return 'N/A'
      const formatted = Math.abs(amount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
      return amount >= 0 ? `+${formatted}` : `-${formatted}`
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
    async refreshTransactions() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.$emit('refresh-transactions')
      } catch (error) {
        console.error('Error refreshing transactions:', error)
      } finally {
        this.loading = false
      }
    },
    exportTransactions() {
      const csv = this.convertToCSV(this.filteredTransactions)
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'vault-transactions.csv'
      a.click()
      window.URL.revokeObjectURL(url)
    },
    convertToCSV(data) {
      const headers = ['Hash', 'Type', 'Date', 'From', 'To', 'Amount (USDC)', 'Fee (USDC)', 'Status']
      const rows = data.map(tx => [
        tx.hash,
        tx.type.toUpperCase(),
        this.formatDateTime(tx.timestamp),
        tx.from,
        tx.to,
        this.formatUsdTotal(tx.amount),
        this.formatUsdTotal(tx.fee),
        tx.status.toUpperCase()
      ])
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    },
    clearAllFilters() {
      this.filters = {
        search: '',
        type: 'all',
        status: 'all',
        minAmount: '',
        maxAmount: '',
        dateRange: 'all',
        sortBy: 'timestamp',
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
.transaction-animation-enter-active {
  transition: all 0.3s ease-out;
}

.transaction-animation-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.transaction-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>