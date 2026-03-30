<template>
    <div class=" px-3 flex flex-col items-center bg-theme-primary min-h-screen">
      <main class="w-full max-w-4xl space-y-6">
        <!-- Setup Tab -->
        <section v-if="currentTab === 'setup'" class="space-y-6 scale-up">
          <div class=" rounded-xl p-2 shadow-lg">
            <div class="space-y-4">
         
              <!-- Sliders -->
              <div class="space-y-2 lg:space-y-6">
                <div class=" rounded-xl lg:p-6 ">
            
            <div class="grid grid-cols-2 gap-6">
              <div>
                <label class="text-xs text-theme-secondary">Win Rate</label> <!-- Changed to text-xs -->
                <input
                  v-model.number="simulation.winRate"
                  type="range"
                  min="30"
                  max="70"
                  class="w-full accent-accent mt-2"
                />
                <span class="text-xs text-accent">{{ simulation.winRate }}%</span> <!-- Changed to text-xs -->
              </div>
              
              <div>
                <label class="text-xs text-theme-secondary">Number of Trades</label> <!-- Changed to text-xs -->
                <input
                  v-model.number="simulation.numberOfTrades"
                  type="range"
                  min="5"
                  max="50"
                  class="w-full accent-accent mt-2"
                />
                <span class="text-xs text-accent">{{ simulation.numberOfTrades }}</span> <!-- Changed to text-xs -->
              </div>
            </div>
  
            <!-- Trade Sequence Visualization -->
            <div class="flex flex-wrap gap-0.5 mb-6">
              <div 
                v-for="(trade, index) in simulatedTrades" 
                :key="index"
                :class="[
                  'w-4 h-4 rounded flex items-center justify-center text-white text-xs',
                  trade.profit > 0 ? 'bg-green-500' : 'bg-red-500'
                ]"
                :title="`Trade ${index + 1}: ${trade.profit > 0 ? '+' : ''}${trade.profit}`
              ">
              <!---  {{ trade.profit > 0 ? '✓' : '✗' }} -->
              </div>
            </div>

            <div>
                  <div class="flex justify-between text-xs mb-2"> <!-- Changed to text-xs -->
                    <span class="text-theme-secondary">Risk Per Trade</span>
                    <span class="text-success">{{ riskPerTrade }}%</span>
                  </div>
                  <input
                    v-model.number="riskPerTrade"
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    class="w-full accent-success"
                  />
                </div>
          </div>
  
              </div>
            </div>
          </div>
  
          <!-- Results Grid -->
          <div v-if="isValidInput" class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-theme-card rounded-xl p-4 shadow-lg">
              <span class="text-xs text-theme-tertiary">Profit Target</span> <!-- Changed to text-xs -->
              <p class="text-lg font-medium text-accent mt-1">${{ formatNumber(profitTargetAmount) }}</p>
            </div>
            
            <div class="bg-theme-card rounded-xl p-4 shadow-lg">
              <span class="text-xs text-theme-tertiary">Max Loss</span> <!-- Changed to text-xs -->
              <p class="text-lg font-medium text-error mt-1">${{ formatNumber(maxDrawdownAmount) }}</p>
            </div>
            
            <div class="bg-theme-card rounded-xl p-4 shadow-lg">
              <span class="text-xs text-theme-tertiary">Recommended Lot Size</span> <!-- Changed to text-xs -->
              <p class="text-lg font-medium text-success mt-1">{{ lotSize.toFixed(2) }} lots</p>
            </div>
            
            <div class="bg-theme-card rounded-xl p-4 shadow-lg">
              <span class="text-xs text-theme-tertiary">Min. Winning Trades</span> <!-- Changed to text-xs -->
              <p class="text-lg font-medium text-theme-primary mt-1">{{ tradesRequired }}</p>
            </div>
          </div>
  
          <!-- Trading Tips -->
          <div v-if="isValidInput" class="mt-6 bg-theme-card rounded-xl p-6 shadow-lg">
            <h3 class="text-sm font-semibold text-theme-primary mb-3">Trading Tips</h3> <!-- Changed to text-sm -->
            <ul class="space-y-2 text-xs text-theme-secondary"> <!-- Changed to text-xs -->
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
        </section>
  
    
      </main>
    </div>
  </template>
  
  <script>
  //import LineChart from './LineChart.vue'; // Ensure you have this component
  
  export default {
    name: 'PropFirmPlanner',
    components: {
      //LineChart
    },
    data() {
      return {
        currentTab: 'setup',
        tabs: [
          { id: 'setup', name: 'Setup' },
          { id: 'simulator', name: 'Simulator' },
         // { id: 'tracker', name: 'Tracker' }
        ],
        accountSize: 100000,
        profitTarget: 10,
        maxDrawdown: 5,
        riskPerTrade: 1,
        simulation: {
          winRate: 50,
          numberOfTrades: 20,
          riskRewardRatio: 1.5
        },
        tradeHistory: [],
        newTrade: {
          profit: null,
          lotSize: null
        }
      }
    },
    computed: {
      simulatedTrades() {
        return Array(this.simulation.numberOfTrades).fill().map(() => {
          const isWin = Math.random() * 100 < this.simulation.winRate;
          const baseAmount = this.riskPerTrade * this.accountSize / 100;
          const profit = isWin ? baseAmount * this.simulation.riskRewardRatio : -baseAmount;
          return { profit };
        });
      },
      equityCurveData() {
        let equity = this.accountSize;
        return this.simulatedTrades.map((trade, index) => {
          equity += trade.profit;
          return { x: index + 1, y: equity };
        });
      },
      simulationStats() {
        let maxDrawdown = 0;
        let currentDrawdown = 0;
        let peak = this.accountSize;
        let equity = this.accountSize;
        let wins = 0;
  
        this.simulatedTrades.forEach(trade => {
          equity += trade.profit;
          if (equity > peak) peak = equity;
          currentDrawdown = (peak - equity) / peak * 100;
          if (currentDrawdown > maxDrawdown) maxDrawdown = currentDrawdown;
          if (trade.profit > 0) wins++;
        });
  
        return {
          maxDrawdown: maxDrawdown.toFixed(2),
          totalProfit: (equity - this.accountSize).toFixed(2),
          actualWinRate: ((wins / this.simulatedTrades.length) * 100).toFixed(1)
        };
      },
      recommendations() {
        const recs = [];
        const performance = this.calculatePerformanceMetrics();
  
        if (performance.winRate < 40) {
          recs.push('Consider reducing position size to build confidence');
        }
        if (performance.avgLoss > Math.abs(this.maxDrawdown / 3)) {
          recs.push('Losses are too large - tighten stop losses');
        }
        if (performance.consecutiveLosses > 3) {
          recs.push('Take a short break to reset mentally');
        }
  
        return recs;
      },
      isValidInput() {
        return this.accountSize > 0 && this.profitTarget > 0 && this.maxDrawdown > 0 && this.riskPerTrade > 0;
      },
      profitTargetAmount() {
        return (this.profitTarget / 100) * this.accountSize;
      },
      maxDrawdownAmount() {
        return (this.maxDrawdown / 100) * this.accountSize;
      },
      lotSize() {
        const riskAmount = (this.riskPerTrade / 100) * this.accountSize;
        return riskAmount / 1000; // Assuming $1000 risk per lot
      },
      tradesRequired() {
        const avgWinAmount = ((this.riskPerTrade / 100) * this.accountSize) * 2; // Assuming 1:2 RR
        return Math.ceil(this.profitTargetAmount / avgWinAmount);
      },
      currentProgress() {
        return this.tradeHistory.reduce((acc, trade) => acc + trade.profit, 0);
      },
      isPlanAdjustmentNeeded() {
        return this.tradeHistory.length > 0 && this.tradeHistory.some(trade => trade.profit < 0);
      }
    },
    methods: {
      formatNumber(number) {
        return new Intl.NumberFormat('en-US').format(Math.round(number));
      },
      addTrade() {
        this.tradeHistory.push({ ...this.newTrade });
        this.newTrade = { profit: null, lotSize: null };
        this.updatePlan();
      },
      calculatePerformanceMetrics() {
        // Placeholder for performance metrics calculation
        return {
          winRate: 0,
          avgLoss: 0,
          consecutiveLosses: 0
        };
      },
      updatePlan() {
        // Update plan based on actual performance
      },
      getColorClass(value) {
        return value > 0 ? 'text-success' : 'text-error';
      }
    }
  }
  </script>
  
  <style scoped>
  :root {
    /* Include all the theme variables provided */
  }
  
  .scale-up {
    animation: scaleUp 0.3s ease-out;
  }
  
  @keyframes scaleUp {
    from {
      transform: scale(0.98);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
  
  input[type="range"] {
  height: 4px;
  border-radius: 4px;
  background-repeat: no-repeat;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  transition: transform 0.15s ease;
}

input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.1);
}
  </style>
  