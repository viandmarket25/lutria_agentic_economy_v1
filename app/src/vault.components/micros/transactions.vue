<template>
  <div class=" border unperp-tdata-c  border-theme-layout  lg:px-2 rounded-lg overflow-scroll ">
    <!-- Filters & Actions Bar  lg:border border-theme-lux  -->
    <div class="p-1 px-0">
      <div class="px-0.5 lg:px-0 flex flex-col md:flex-row gap-0">
        <div class="flex-1 flex gap-3">
          <!-- Search -->
          <div class="relative flex-1 max-w-md">
            <input
              v-model="filters.search"
              type="text" 
              placeholder="Search by amount or transaction hash..."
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
              <option value="deposit">Deposit</option>
              <option value="withdrawal">Withdrawal</option>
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

    <div class="  overflow-x-auto lg:rounded-lg mt-1 ">
        <table class="w-full text-xs">
    <template v-if="filteredTrades.length === 0">
            <tr>
              <td colspan="8" class="px-4 py-8 text-center text-theme-muted">
                <div class="flex flex-col items-center">
                  <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p>No transactions found</p>
                </div>
              </td>
            </tr>
          </template>
          </table>
          </div>
    <!-- Trades Table -->
    <div v-if="filteredTrades.length !== 0" class="   overflow-x-auto  mt-2">
      <table class="w-full text-xs">
        <thead class=" unperp-th ">
            <!-- divide-x-theme-lux -->
          <tr class=" rounded-lg mb-2 overflow-hidden  ">
            <th class=" unperp-th h-7 w-[150px]  text-theme-muted tracking-wider">Transaction ID</th>
            <th class=" unperp-th h-7  text-theme-muted tracking-wider">Time</th>
            <th class="unperp-th h-7 w-[120px]  text-theme-muted tracking-wider">Type</th>
            <th class=" unperp-th h-7 w-[90px]  text-theme-muted tracking-wider">Amount</th>
            <th class=" unperp-th h-7  text-theme-muted tracking-wider">Currency</th>
            <th class="h-7 unperp-th text-theme-muted tracking-wider">Status</th>
            <th class="h-7 unperp-th text-theme-muted tracking-wider">Fee</th>
            <th class="h-7 unperp-th text-theme-muted tracking-wider">Net Amount</th>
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
     
          <!--- border-theme-lux divide-x-theme-lux  -->
          <tr v-for="transaction in filteredTrades" 
              :key="transaction.id"
              class="    hover:bg-theme-secondary cursor-pointer">
            <td class=" unperp-td text-theme-secondary">{{ transaction.txId }}</td>
            <td class=" unperp-td min-w-[160px] text-theme-primary">{{ formatDate(transaction.timestamp) }}</td>
            <td class=" unperp-td ">
              <span :class="[
                ' py-1 font-medium rounded-md text-[11px]',
                transaction.type === 'deposit' ? 'text-green-800 ' 
                                               : 'text-red-800 '
              ]">
                {{ transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1) }}
              </span>
            </td>
            <td class=" unperp-td text-theme-primary font-medium">${{ transaction.amount.toFixed(2) }}</td>
            <td class=" unperp-td text-theme-primary">{{ transaction.currency }}</td>
            <td class=" unperp-td ">
              <span :class="[
                ' py-1 font-medium rounded-md text-[11px]',
                transaction.status === 'completed' ? ' text-green-800 ' :
                transaction.status === 'pending' ? ' text-yellow-800 ' :
                '  text-red-800 '
              ]">
                {{ transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1) }}
              </span>
            </td>
            <td class=" unperp-td text-theme-primary">${{ transaction.fee.toFixed(2) }}</td>
            <td class=" unperp-td text-theme-primary font-medium">${{ transaction.netAmount.toFixed(2) }}</td>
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
      trades: this.generateMockTransactions() // Initialize with mock data
    }
  },

  computed: {
    filteredTrades() {
      let filtered = [...this.trades]
      
      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(transaction => 
          transaction.amount.toString().includes(searchTerm) ||
          transaction.txId?.toLowerCase().includes(searchTerm) ||
          transaction.currency.toLowerCase().includes(searchTerm)
        )
      }

      // Apply type filter
      if (this.filters.type !== 'all') {
        filtered = filtered.filter(transaction => transaction.type === this.filters.type)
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
    generateMockTransactions() {
      const currencies = ['USDT', 'BTC', 'ETH', 'SOL', 'USDC']
      const statuses = ['completed', 'pending', 'failed']
      const types = ['deposit', 'withdrawal']
      
      const now = Date.now()
      const transactions = []
      
      for (let i = 0; i < 25; i++) {
        const type = types[Math.floor(Math.random() * types.length)]
        const currency = currencies[Math.floor(Math.random() * currencies.length)]
        const amount = Math.random() * 5000 + 10 // Between $10 - $5010
        const fee = amount * (Math.random() * 0.005 + 0.001) // 0.1% - 0.6% fee
        const status = statuses[Math.floor(Math.random() * statuses.length)]
        
        // Generate realistic transaction ID
        const txId = Math.random().toString(36).substring(2, 10).toUpperCase()
        
        transactions.push({
          id: i + 1,
          txId: txId,
          timestamp: now - (Math.random() * 86400000 * 30), // Last 30 days
          type: type,
          amount: amount,
          currency: currency,
          status: status,
          fee: fee,
          netAmount: type === 'deposit' ? amount - fee : amount + fee
        })
      }
      
      return transactions.sort((a, b) => b.timestamp - a.timestamp)
    },

    formatDate(timestamp) {
      return new Date(timestamp).toLocaleString()
    },

    async refreshTrades() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.trades = this.generateMockTransactions() // Refresh with new mock data
      } catch (error) {
        console.error('Error fetching transactions:', error)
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
      a.download = 'transactions.csv'
      a.click()
    },

    convertToCSV(data) {
      const headers = ['Transaction ID', 'Time', 'Type', 'Amount', 'Currency', 'Status', 'Fee', 'Net Amount']
      const rows = data.map(t => [
        t.txId,
        this.formatDate(t.timestamp),
        t.type,
        t.amount,
        t.currency,
        t.status,
        t.fee,
        t.netAmount
      ])
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    },

    viewTransaction(transaction) {
      // Implement transaction details view
      console.log('View transaction:', transaction)
    }
  },

  mounted() {
    this.refreshTrades()
  }
}
</script>