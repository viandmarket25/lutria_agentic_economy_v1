<template>
    <div class="flex flex-col items-center bg-gradient-to-b from-gray-50 to-gray-100 p-6 min-h-screen">
      <!-- Header remains same -->
      
      <!-- Main Container with Tabs -->
      <div class="w-full max-w-4xl">
        <div class="flex space-x-4 mb-6">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            @click="currentTab = tab.id"
            :class="[
              'px-4 py-2 rounded-xl transition-all',
              currentTab === tab.id 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'bg-white text-gray-600'
            ]"
          >
            {{ tab.name }}
          </button>
        </div>
  
        <!-- Initial Plan Setup -->
        <div v-if="currentTab === 'setup'" class="grid grid-cols-1 md:grid-cols-1 gap-6">
          <!-- Left Column - Inputs -->
          <div class="bg-white rounded-2xl p-6 shadow-lg">
            <!-- Previous inputs here -->
              <!-- Input Section -->
      <div class="bg-white backdrop-blur-lg bg-opacity-90 rounded-2xl p-6 shadow-lg space-y-6 mb-6">
        <div class="flex flex-col space-y-2">
          <label class="text-sm font-medium text-gray-700">Account Size</label>
          <div class="relative">
            <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
            <input
              v-model.number="accountSize"
              type="number"
              class="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              placeholder="Enter amount"
            />
          </div>
        </div>

        <!-- Slider Inputs -->
        <div class="space-y-4">
          <div>
            <div class="flex justify-between">
              <label class="text-sm font-medium text-gray-700">Profit Target</label>
              <span class="text-sm text-blue-600">{{ profitTarget }}%</span>
            </div>
            <input
              v-model.number="profitTarget"
              type="range"
              min="0"
              max="30"
              class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <div class="flex justify-between">
              <label class="text-sm font-medium text-gray-700">Max Drawdown</label>
              <span class="text-sm text-red-600">{{ maxDrawdown }}%</span>
            </div>
            <input
              v-model.number="maxDrawdown"
              type="range"
              min="0"
              max="20"
              class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
          </div>

          <div>
            <div class="flex justify-between">
              <label class="text-sm font-medium text-gray-700">Risk Per Trade</label>
              <span class="text-sm text-green-600">{{ riskPerTrade }}%</span>
            </div>
            <input
              v-model.number="riskPerTrade"
              type="range"
              min="0"
              max="5"
              step="0.1"
              class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
            />
          </div>
        </div>
      </div>

      <!-- Results Cards -->
      <div v-if="isValidInput" class="grid grid-cols-2 gap-4">
        <div class="bg-white rounded-2xl p-4 shadow-lg">
          <div class="text-sm text-gray-500">Profit Target</div>
          <div class="text-lg font-bold text-blue-600">${{ formatNumber(profitTargetAmount) }}</div>
        </div>

        <div class="bg-white rounded-2xl p-4 shadow-lg">
          <div class="text-sm text-gray-500">Max Loss</div>
          <div class="text-lg font-bold text-red-600">${{ formatNumber(maxDrawdownAmount) }}</div>
        </div>

        <div class="bg-white rounded-2xl p-4 shadow-lg">
          <div class="text-sm text-gray-500">Recommended Lot Size</div>
          <div class="text-lg font-bold text-green-600">{{ lotSize.toFixed(2) }} lots</div>
        </div>

        <div class="bg-white rounded-2xl p-4 shadow-lg">
          <div class="text-sm text-gray-500">Min. Winning Trades</div>
          <div class="text-lg font-bold text-purple-600">{{ tradesRequired }}</div>
        </div>
      </div>
      <div v-if="isValidInput" class="mt-6 bg-white rounded-2xl p-6 shadow-lg">
        <h3 class="text-lg font-semibold text-gray-800 mb-3">Trading Tips</h3>
        <ul class="space-y-2 text-sm text-gray-600">
          <li class="flex items-center">
            <span class="mr-2">📈</span>
            Aim for {{ Math.ceil(tradesRequired * 1.5) }} trades to account for losses
          </li>
          <li class="flex items-center">
            <span class="mr-2">⚠️</span>
            Keep position sizes consistent at {{ lotSize.toFixed(2) }} lots
          </li>
          <li class="flex items-center">
            <span class="mr-2">🎯</span>
            Target minimum 1:2 risk-reward ratio
          </li>
        </ul>
      </div>
          </div>
  
      
        </div>
  
        <!-- Trade Simulator -->
        <div v-if="currentTab === 'simulator'" class="space-y-6">
          <div class="bg-white rounded-2xl p-6 shadow-lg">
            <h3 class="text-lg font-semibold mb-4">Trade Simulation</h3>
            
            <!-- Simulation Controls -->
            <div class="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label class="text-sm font-medium text-gray-700">Win Rate</label>
                <input
                  v-model.number="simulation.winRate"
                  type="range"
                  min="30"
                  max="70"
                  class="w-full"
                />
                <span class="text-sm text-blue-600">{{ simulation.winRate }}%</span>
              </div>
              
              <div>
                <label class="text-sm font-medium text-gray-700">Number of Trades</label>
                <input
                  v-model.number="simulation.numberOfTrades"
                  type="range"
                  min="5"
                  max="50"
                  class="w-full"
                />
                <span class="text-sm text-blue-600">{{ simulation.numberOfTrades }}</span>
              </div>
            </div>
  
            <!-- Trade Sequence Visualization -->
            <div class="flex flex-wrap gap-2 mb-6">
              <div 
                v-for="(trade, index) in simulatedTrades" 
                :key="index"
                :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm',
                  trade.profit > 0 ? 'bg-green-500' : 'bg-red-500'
                ]"
                :title="`Trade ${index + 1}: ${trade.profit > 0 ? '+' : ''}${trade.profit}$`"
              >
                {{ trade.profit > 0 ? '✓' : '✗' }}
              </div>
            </div>
  
            <!-- Equity Curve -->
            <div class="h-64 bg-gray-50 rounded-xl p-4">
              <LineChart :data="equityCurveData" />
            </div>
          </div>
  
          <!-- Statistics Panel -->
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-white rounded-2xl p-4 shadow-lg">
              <div class="text-sm text-gray-500">Max Drawdown</div>
              <div class="text-lg font-bold" :class="getColorClass(simulationStats.maxDrawdown)">
                {{ simulationStats.maxDrawdown }}%
              </div>
            </div>
  
            <div class="bg-white rounded-2xl p-4 shadow-lg">
              <div class="text-sm text-gray-500">Profit/Loss</div>
              <div class="text-lg font-bold" :class="getColorClass(simulationStats.totalProfit)">
                {{ simulationStats.totalProfit }}$
              </div>
            </div>
  
            <div class="bg-white rounded-2xl p-4 shadow-lg">
              <div class="text-sm text-gray-500">Success Rate</div>
              <div class="text-lg font-bold text-blue-600">
                {{ simulationStats.actualWinRate }}%
              </div>
            </div>
          </div>
        </div>
  
        <!-- Live Trading Tracker -->
        <div v-if="currentTab === 'tracker'" class="space-y-6">
          <div class="bg-white rounded-2xl p-6 shadow-lg">
            <h3 class="text-lg font-semibold mb-4">Trade Tracker</h3>
            
            <!-- Add Trade Form -->
            <form @submit.prevent="addTrade" class="grid grid-cols-3 gap-4 mb-6">
              <div>
                <label class="text-sm font-medium text-gray-700">Result</label>
                <input 
                  v-model.number="newTrade.profit"
                  type="number" 
                  class="w-full rounded-xl border p-2"
                  placeholder="Profit/Loss in $"
                />
              </div>
              <div>
                <label class="text-sm font-medium text-gray-700">Lot Size</label>
                <input 
                  v-model.number="newTrade.lotSize"
                  type="number" 
                  class="w-full rounded-xl border p-2"
                  placeholder="Lot size"
                />
              </div>
              <button 
                type="submit"
                class="self-end px-4 py-2 bg-blue-600 text-white rounded-xl"
              >
                Add Trade
              </button>
            </form>
  
            <!-- Progress Visualization -->
            <div class="relative h-8 bg-gray-200 rounded-full overflow-hidden mb-4">
              <div 
                class="absolute h-full bg-blue-600 transition-all"
                :style="{ width: `${(currentProgress / profitTarget) * 100}%` }"
              ></div>
            </div>
  
            <!-- Trade History -->
            <div class="space-y-2">
              <div 
                v-for="(trade, index) in tradeHistory"
                :key="index"
                class="flex justify-between items-center p-3 bg-gray-50 rounded-xl"
              >
                <span>Trade #{{ index + 1 }}</span>
                <span :class="trade.profit > 0 ? 'text-green-600' : 'text-red-600'">
                  {{ trade.profit > 0 ? '+' : ''}}{{ trade.profit }}$
                </span>
              </div>
            </div>
          </div>
  
          <!-- Adjusted Plan Based on Performance -->
          <div v-if="tradeHistory.length > 0" class="bg-white rounded-2xl p-6 shadow-lg">
            <h3 class="text-lg font-semibold mb-4">Adjusted Plan</h3>
            <div class="space-y-4">
              <div v-if="isPlanAdjustmentNeeded" class="text-red-600">
                ⚠️ Plan adjustment recommended
              </div>
              <!-- Dynamic recommendations based on performance -->
              <ul class="space-y-2">
                <li v-for="(rec, index) in recommendations" :key="index" class="flex items-center">
                  <span class="mr-2">📌</span>
                  {{ rec }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  
  <script>
  export default {
    name: 'PropFirmPlanner',
    data() {
      return {
        currentTab: 'setup',
      tabs: [
        { id: 'setup', name: 'Initial Setup' },
        { id: 'simulator', name: 'Trade Simulator' },
        { id: 'tracker', name: 'Live Tracker' }
      ],
      simulation: {
        winRate: 50,
        numberOfTrades: 20,
        riskRewardRatio: 1.5
      },
      tradeHistory: [],
      newTrade: {
        profit: null,
        lotSize: null
      },
        accountSize: 100000,
        profitTarget: 10,
        maxDrawdown: 5,
        riskPerTrade: 1,
      }
    },
    computed: {
        simulatedTrades() {
      // Generate random trades based on win rate
      return Array(this.simulation.numberOfTrades).fill().map(() => {
        const isWin = Math.random() * 100 < this.simulation.winRate
        const baseAmount = this.riskPerTrade * this.accountSize / 100
        const profit = isWin ? baseAmount * this.simulation.riskRewardRatio : -baseAmount
        return { profit }
      })
    },
    equityCurveData() {
      let equity = this.accountSize
      return this.simulatedTrades.map((trade, index) => {
        equity += trade.profit
        return { x: index + 1, y: equity }
      })
    },
    simulationStats() {
      // Calculate various statistics from simulated trades
      let maxDrawdown = 0
      let currentDrawdown = 0
      let peak = this.accountSize
      let equity = this.accountSize
      let wins = 0

      this.simulatedTrades.forEach(trade => {
        equity += trade.profit
        if (equity > peak) peak = equity
        currentDrawdown = (peak - equity) / peak * 100
        if (currentDrawdown > maxDrawdown) maxDrawdown = currentDrawdown
        if (trade.profit > 0) wins++
      })

      return {
        maxDrawdown: maxDrawdown.toFixed(2),
        totalProfit: (equity - this.accountSize).toFixed(2),
        actualWinRate: ((wins / this.simulatedTrades.length) * 100).toFixed(1)
      }
    },
    recommendations() {
      // Generate dynamic recommendations based on performance
      const recs = []
      const performance = this.calculatePerformanceMetrics()

      if (performance.winRate < 40) {
        recs.push('Consider reducing position size to build confidence')
      }
      if (performance.avgLoss > Math.abs(this.maxDrawdown / 3)) {
        recs.push('Losses are too large - tighten stop losses')
      }
      if (performance.consecutiveLosses > 3) {
        recs.push('Take a short break to reset mentally')
      }

      return recs
    },
      isValidInput() {
        return this.accountSize > 0 && this.profitTarget > 0 && this.maxDrawdown > 0 && this.riskPerTrade > 0
      },
      profitTargetAmount() {
        return (this.profitTarget / 100) * this.accountSize
      },
      maxDrawdownAmount() {
        return (this.maxDrawdown / 100) * this.accountSize
      },
      lotSize() {
        const riskAmount = (this.riskPerTrade / 100) * this.accountSize
        return riskAmount / 1000 // Assuming $1000 risk per lot
      },
      tradesRequired() {
        const avgWinAmount = ((this.riskPerTrade / 100) * this.accountSize) * 2 // Assuming 1:2 RR
        return Math.ceil(this.profitTargetAmount / avgWinAmount)
      }
    },
    methods: {
      formatNumber(number) {
        return new Intl.NumberFormat('en-US').format(Math.round(number))
      },
      addTrade(trade) {
    this.tradeHistory.push({ ...this.newTrade })
    this.newTrade = { profit: null, lotSize: null }
    this.updatePlan()
    },
    calculatePerformanceMetrics() {
    // Calculate various performance metrics
    return {
        winRate: 0,
        avgLoss: 0,
        consecutiveLosses: 0
        // Add more metrics as needed
    }
    },
    updatePlan() {
    // Update plan based on actual performance
    },
    getColorClass(value) {
    return value > 0 ? 'text-green-600' : 'text-red-600'
    }
    
    }
  }
  </script>
  
  <style scoped>
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
  
  input[type="range"] {
    height: 4px;
    background: #e5e7eb;
    border-radius: 5px;
    background-image: linear-gradient(#3b82f6, #3b82f6);
    background-repeat: no-repeat;
  }
  
  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    height: 20px;
    width: 20px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 2px 0 #555;
    transition: background .3s ease-in-out;
  }
  </style>