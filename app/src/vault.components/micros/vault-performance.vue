<template>
  <!---   border border-theme-layout -->
  <div class=" rounded  py-3  gap-x-3 divide-x flex justify-between w-full h-[280px]">

    <!-- Vault Portfolio Overview Section -->
    <div class="w-[380px] my-1 p-1 mb-2 border-theme-lux">
      <div class="text-xs font-medium text-theme-primary mb-3">Vault Portfolio Overview</div>
      <div class=" py-0.5 mb-1.5 border-b border-theme-lux grid grid-cols-2 gap-1 text-[11.6px]">
        <div class="text-theme-tertiary">Total Balance</div>
        <div class=" relative -top-[4px] text-[18px] text-right text-theme-primary">${{
          formatCompactNumber(totalBalance) }}</div>

      </div>

      <div class="grid grid-cols-2 gap-1 text-[11px]">

        <div class="text-theme-tertiary">Daily P&L</div>
        <div class="text-right" :class="totalDailyPnL >= 0 ? 'text-green-400' : 'text-red-400'">
          {{ formatCurrency(totalDailyPnL) }}
        </div>

        <div class="text-theme-tertiary">Total P&L</div>
        <div class="text-right" :class="totalPnL >= 0 ? 'text-green-400' : 'text-red-400'">
          {{ formatCurrency(totalPnL) }}
        </div>

        <div class="text-theme-tertiary">Active Vaults</div>
        <div class="text-right text-theme-primary">{{ activeVaults }}</div>

        <div class="text-theme-tertiary">Average ROI</div>
        <div class="text-right text-theme-primary flex items-center justify-end">
          <span :class="avgROI >= 0 ? 'text-green-400' : 'text-red-400'">
            {{ avgROI >= 0 ? '+' : '' }}{{ avgROI.toFixed(1) }}%
          </span>
          <button class="ml-1 text-[10px] bg-theme-lux rounded px-1 py-0.5">Optimize</button>
        </div>

        <div class="text-theme-tertiary">Best Performer</div>
        <div class="text-right text-theme-primary">{{ bestPerformer?.name || 'N/A' }}</div>

        <div class="text-theme-tertiary">Worst Performer</div>
        <div class="text-right text-theme-primary">{{ worstPerformer?.name || 'N/A' }}</div>

        <div class="text-theme-tertiary">Risk Score</div>
        <div class="text-right text-theme-primary">{{ riskScore }}/10</div>
      </div>


    </div>

    <!-- Performance & Strategy Analytics -->
    <div class=" border-theme-layout px-2 w-[420px] space-y-2">
      <!-- Top Performing Vaults -->
      <div class="p-2">
        <div class="text-xs font-medium text-theme-primary mb-2">Best Performing Vaults</div>
        <div class="space-y-1">
          <div v-for="(vault, index) in topPerformingVaults" :key="vault.id"
            class="flex items-center justify-between hover:bg-theme-secondary/20 rounded-md px-0.5 py-1 transition-colors">
            <!-- Left: Rank + Avatar + Info -->
            <div class="flex items-center space-x-2 flex-1 min-w-0">
              <div class="relative flex-shrink-0">
                <div :class="getVaultAvatarGradient(vault.strategy)"
                  class="w-4 h-4 rounded flex items-center justify-center">
                  <span class="text-white text-[8px] font-bold">{{ vault.name.charAt(0) }}</span>
                </div>
                <div v-if="index === 0" class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-yellow-400 rounded-full">
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center space-x-1">
                  <span class="text-[11px] text-theme-primary font-medium truncate">{{ vault.name }}</span>
                  <span class="text-[9px] text-theme-tertiary">•</span>
                  <span class="text-[9px] text-theme-tertiary">${{ formatCompactNumber(vault.balance) }}</span>
                </div>
              </div>
            </div>

            <!-- Right: Performance -->
            <div class="flex items-center space-x-1.5 flex-shrink-0">
              <div class="w-10 bg-theme-primary/8 rounded-full h-1.5">
                <div :class="getPerformanceGradient(vault.roi)" class="h-1.5 rounded-full transition-all duration-300"
                  :style="`width: ${Math.min(Math.abs(vault.roi) * 4, 100)}%`"></div>
              </div>
              <div class="text-[11px] font-semibold min-w-[28px] text-right"
                :class="vault.roi >= 0 ? 'text-green-400' : 'text-red-400'">
                {{ vault.roi >= 0 ? '+' : '' }}{{ vault.roi.toFixed(1) }}%
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class=" px-3 mt-4 pt-2 border-t border-theme-lux">
        <!-- Portfolio Allocation Bar -->
        <div class="mb-2">
          <div class="flex justify-between text-[11px] mb-1">
            <span class="text-theme-tertiary">Portfolio Allocation</span>
            <span class="text-theme-primary">${{ formatCompactNumber(totalBalance) }}</span>
          </div>
          <div class=" space-x-[3.4px] w-full h-2 bg-theme-primary/10  overflow-hidden flex">
            <div v-for="(strategy, index) in strategyAllocation.slice(0, 4)" :key="strategy.name"
              :class="getStrategyGradient(strategy.name)"
              class=" rounded-[2px] text-[11px] h-full transition-all duration-500"
              :style="`width: ${strategy.percentage}%`" :title="`${strategy.name}: ${strategy.percentage.toFixed(1)}%`">
            </div>
          </div>
          <div class="flex justify-between items-center mt-1">
            <div class="flex space-x-2">
              <div v-for="(strategy, index) in strategyAllocation.slice(0, 3)" :key="strategy.name"
                class="flex items-center space-x-1">
                <div :class="getStrategyGradient(strategy.name)" class="w-2 h-2 rounded-[1.8px]"></div>
                <span class="text-[9px] text-theme-tertiary">{{ strategy.name.split(' ')[0] }}</span>
                <span class="text-[9px] text-theme-primary">{{ strategy.percentage.toFixed(0) }}%</span>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-between text-[11px]">
          <span class="text-theme-tertiary">Rebalancing</span>
          <span class="text-theme-primary">Auto-enabled ({{ rebalanceFrequency }})</span>
        </div>
      </div>

    </div>

    <!-- Performance Chart Section -->
    <div class=" px-2 flex-1 my-1 p-1 mb-2 border-theme-lux">
      <!-- Header with Vault Selection -->
      <div class="flex items-center justify-between mb-2">
        <div class="text-xs font-medium text-theme-primary">Performance</div>
        <div class="relative">
          <select v-model="selectedVaultId"
            class="text-[10px] bg-theme-tertiary border border-theme-lux rounded px-2 py-0.5 text-theme-primary focus:ring-1 focus:ring-gray-600 outline-none appearance-none pr-5">
            <option value="all">All Vaults</option>
            <option v-for="vault in activeVaultsList" :key="vault.id" :value="vault.id">
              {{ vault.name }}
            </option>
          </select>
          <svg class="absolute right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 text-theme-muted pointer-events-none"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <!-- Period Selection -->
      <div class="flex gap-0.5 mb-2">
        <button v-for="period in periods" :key="period" @click="selectedPeriod = period"
          class="px-1.5 py-0.5 text-[9px] rounded transition-colors" :class="selectedPeriod === period
            ? 'bg-theme-lux text-theme-primary'
            : 'text-theme-tertiary hover:text-theme-primary hover:bg-theme-secondary'">
          {{ period }}
        </button>
      </div>

      <!-- Chart -->
      <div class="h-[160px] mb-2">
        <VaultPerformanceChart :data="currentChartData" :selectedVault="selectedVault" :period="selectedPeriod"
          @tooltip="handleTooltip" />
      </div>

      <!-- Performance Metrics -->


    </div>

  </div>
</template>

<script>
import VaultPerformanceChart from "@/components/VaultPerformanceChart.vue"

export default {
  name: "VaultPerformance",
  components: {
    VaultPerformanceChart
  },
  props: {
    vaults: {
      type: Array,
      required: true,
      default: () => []
    }
  },
  data() {
    return {
      selectedVaultId: 'all',
      selectedPeriod: '1D',
      periods: ['1H', '4H', '1D', '1W', '1M', '3M'],
      tooltipData: null
    }
  },
  computed: {
    totalBalance() {
      return this.vaults.reduce((sum, vault) => sum + vault.balance, 0)
    },
    totalDailyPnL() {
      return this.vaults.reduce((sum, vault) => sum + vault.dailyPnL, 0)
    },
    totalPnL() {
      return this.vaults.reduce((sum, vault) => sum + vault.totalPnL, 0)
    },
    activeVaults() {
      return this.vaults.filter(vault => vault.status === 'active').length
    },
    avgROI() {
      const activeVaults = this.vaults.filter(vault => vault.status === 'active')
      if (activeVaults.length === 0) return 0
      const totalROI = activeVaults.reduce((sum, vault) => sum + vault.roi, 0)
      return totalROI / activeVaults.length
    },
    bestPerformer() {
      const activeVaults = this.vaults.filter(vault => vault.status === 'active')
      if (activeVaults.length === 0) return null
      return activeVaults.reduce((best, vault) =>
        vault.roi > (best?.roi || -Infinity) ? vault : best
      )
    },
    worstPerformer() {
      const activeVaults = this.vaults.filter(vault => vault.status === 'active')
      if (activeVaults.length === 0) return null
      return activeVaults.reduce((worst, vault) =>
        vault.roi < (worst?.roi || Infinity) ? vault : worst
      )
    },
    topPerformingVaults() {
      return this.vaults
        .filter(vault => vault.status === 'active')
        .sort((a, b) => b.roi - a.roi)
        .slice(0, 3)
    },
    strategyAllocation() {
      const strategies = {}
      this.vaults.forEach(vault => {
        if (vault.status === 'active') {
          if (!strategies[vault.strategy]) {
            strategies[vault.strategy] = { count: 0, balance: 0 }
          }
          strategies[vault.strategy].count++
          strategies[vault.strategy].balance += vault.balance
        }
      })

      const totalBalance = this.totalBalance
      return Object.entries(strategies).map(([name, data]) => ({
        name,
        count: data.count,
        percentage: totalBalance > 0 ? (data.balance / totalBalance) * 100 : 0
      })).sort((a, b) => b.percentage - a.percentage)
    },
    riskScore() {
      // Calculate risk score based on volatility and drawdown
      const volatility = this.calculateVolatility()
      return Math.min(Math.max(Math.round(volatility * 10), 1), 10)
    },
    riskLevel() {
      if (this.riskScore <= 3) return 'Low'
      if (this.riskScore <= 6) return 'Medium'
      return 'High'
    },
    sharpeRatio() {
      // Simplified Sharpe ratio calculation
      const avgReturn = this.avgROI / 100
      const volatility = this.calculateVolatility()
      return volatility > 0 ? (avgReturn / volatility).toFixed(2) : '0.00'
    },
    balancedAllocation() {
      // Calculate how balanced the allocation is
      const allocations = this.strategyAllocation.map(s => s.percentage)
      const idealAllocation = 100 / allocations.length
      const variance = allocations.reduce((sum, alloc) => sum + Math.pow(alloc - idealAllocation, 2), 0) / allocations.length
      return Math.max(0, 100 - Math.sqrt(variance)).toFixed(0)
    },
    rebalanceFrequency() {
      return 'Weekly'
    },
    performanceStatus() {
      if (this.totalDailyPnL > 0) return 'Outperforming'
      if (this.totalDailyPnL < 0) return 'Underperforming'
      return 'Stable performance'
    },
    lastRebalance() {
      return new Date(Date.now() - 86400000 * 2).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    },
    performanceChartData() {
      // Generate mock performance data for the chart
      const days = 30
      const data = []
      let baseValue = this.totalBalance - this.totalPnL

      for (let i = days; i >= 0; i--) {
        const date = new Date(Date.now() - i * 86400000)
        const randomChange = (Math.random() - 0.5) * 0.02 // ±1% daily change
        baseValue *= (1 + randomChange)
        data.push({
          date: date.toISOString().split('T')[0],
          value: baseValue,
          pnl: baseValue - (this.totalBalance - this.totalPnL)
        })
      }

      return data
    },
    activeVaultsList() {
      return this.vaults.filter(vault => vault.status === 'active')
    },
    selectedVault() {
      if (this.selectedVaultId === 'all') return null
      return this.vaults.find(vault => vault.id === this.selectedVaultId)
    },
    currentChartData() {
      if (this.selectedVault) {
        return this.generateVaultData(this.selectedVault)
      }
      return this.performanceChartData
    },
    currentBalance() {
      return this.selectedVault ? this.selectedVault.balance : this.totalBalance
    },
    currentDailyChange() {
      if (this.selectedVault) {
        return (this.selectedVault.dailyPnL / this.selectedVault.balance) * 100
      }
      return (this.totalDailyPnL / this.totalBalance) * 100
    },
    currentTotalReturn() {
      if (this.selectedVault) {
        return this.selectedVault.roi
      }
      return (this.totalPnL / (this.totalBalance - this.totalPnL)) * 100
    },
    currentSharpe() {
      if (this.selectedVault) {
        return (this.selectedVault.roi / 10).toFixed(2) // Mock calculation
      }
      return this.sharpeRatio
    },
    currentVaultName() {
      return this.selectedVault ? this.selectedVault.name : 'Portfolio'
    }
  },
  methods: {
    calculateVolatility() {
      // Simplified volatility calculation based on ROI spread
      if (this.vaults.length < 2) return 0.1
      const rois = this.vaults.filter(v => v.status === 'active').map(v => v.roi)
      const mean = rois.reduce((sum, roi) => sum + roi, 0) / rois.length
      const variance = rois.reduce((sum, roi) => sum + Math.pow(roi - mean, 2), 0) / rois.length
      return Math.sqrt(variance) / 100
    },
    getPerformanceGradient(roi) {
      if (roi >= 10) return 'bg-gradient-to-r from-emerald-400 to-teal-500'
      if (roi >= 5) return 'bg-gradient-to-r from-blue-400 to-cyan-500'
      if (roi >= 0) return 'bg-gradient-to-r from-green-400 to-emerald-500'
      if (roi >= -5) return 'bg-gradient-to-r from-yellow-400 to-orange-500'
      return 'bg-gradient-to-r from-red-400 to-pink-500'
    },
    getStrategyGradient(strategy) {
      const gradients = {
        'MA Crossover': 'bg-gradient-to-r from-orange-400 to-yellow-500',
        'RSI Scalper': 'bg-gradient-to-r from-blue-400 to-purple-500',
        'Grid Bot': 'bg-gradient-to-r from-emerald-400 to-teal-500',
        'Momentum': 'bg-gradient-to-r from-purple-400 to-pink-500',
        'Mean Reversion': 'bg-gradient-to-r from-cyan-400 to-blue-500'
      }
      return gradients[strategy] || 'bg-gradient-to-r from-gray-400 to-gray-500'
    },
    getStrategyColor(strategy) {
      const colors = {
        'MA Crossover': 'text-orange-400',
        'RSI Scalper': 'text-blue-400',
        'Grid Bot': 'text-emerald-400',
        'Momentum': 'text-purple-400',
        'Mean Reversion': 'text-cyan-400'
      }
      return colors[strategy] || 'text-gray-400'
    },
    getVaultAvatarGradient(strategy) {
      const gradients = {
        'MA Crossover': 'bg-gradient-to-br from-orange-500 to-yellow-600',
        'RSI Scalper': 'bg-gradient-to-br from-blue-500 to-purple-600',
        'Grid Bot': 'bg-gradient-to-br from-emerald-500 to-teal-600',
        'Momentum': 'bg-gradient-to-br from-purple-500 to-pink-600',
        'Mean Reversion': 'bg-gradient-to-br from-cyan-500 to-blue-600'
      }
      return gradients[strategy] || 'bg-gradient-to-br from-gray-500 to-gray-600'
    },
    getStrategyIcon(strategy) {
      const icons = {
        'MA Crossover': 'bg-gradient-to-br from-orange-400/20 to-yellow-500/20 border border-orange-400/30',
        'RSI Scalper': 'bg-gradient-to-br from-blue-400/20 to-purple-500/20 border border-blue-400/30',
        'Grid Bot': 'bg-gradient-to-br from-emerald-400/20 to-teal-500/20 border border-emerald-400/30',
        'Momentum': 'bg-gradient-to-br from-purple-400/20 to-pink-500/20 border border-purple-400/30',
        'Mean Reversion': 'bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/30'
      }
      return icons[strategy] || 'bg-gradient-to-br from-gray-400/20 to-gray-500/20 border border-gray-400/30'
    },
    formatCurrency(amount) {
      const sign = amount >= 0 ? '+' : ''
      return `${sign}$${Math.abs(amount).toFixed(2)}`
    },
    formatCompactNumber(num) {
      if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
      } else if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K'
      }
      return num.toFixed(2)
    },
    formatNumber(num) {
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2
      }).format(num)
    },
    generateVaultData(vault) {
      const periodDays = {
        '1H': 1 / 24,
        '4H': 1 / 6,
        '1D': 1,
        '1W': 7,
        '1M': 30,
        '3M': 90
      }

      const days = Math.ceil(periodDays[this.selectedPeriod] * 30) // More data points for shorter periods
      const data = []
      let baseValue = vault.balance - vault.totalPnL

      for (let i = days; i >= 0; i--) {
        const date = new Date(Date.now() - i * 86400000 * (periodDays[this.selectedPeriod] / days))
        const randomChange = (Math.random() - 0.5) * 0.015 // Slightly less volatile for individual vaults
        baseValue *= (1 + randomChange)
        data.push({
          date: date.toISOString().split('T')[0],
          value: baseValue,
          pnl: baseValue - (vault.balance - vault.totalPnL),
          vault: vault.name
        })
      }

      return data
    },
    handleTooltip(data) {
      this.tooltipData = data
    }
  }
};
</script>