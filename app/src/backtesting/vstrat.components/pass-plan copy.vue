<template>
    <div class="flex flex-col items-center  p-6 min-h-screen">
      
  
      <!-- Main Card -->
      <div class="w-full max-w-lg">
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
  
        <!-- Tips Section -->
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
  </template>
  
  <script>
  export default {
    name: 'PropFirmPlanner',
    data() {
      return {
        accountSize: 100000,
        profitTarget: 10,
        maxDrawdown: 5,
        riskPerTrade: 1,
      }
    },
    computed: {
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