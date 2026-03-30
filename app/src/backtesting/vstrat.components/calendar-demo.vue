<template>
  <div class="p-4 space-y-4">
    <div class="text-center">
      <h2 class="text-xl font-bold text-theme-primary mb-2">Trading Calendar Views</h2>
      <p class="text-sm text-theme-secondary">Compare monthly vs yearly performance overview</p>
    </div>

    <!-- View Toggle -->
    <div class="flex justify-center">
      <div class="flex items-center gap-1 bg-theme-secondary/10 rounded-lg p-1">
        <button 
          @click="currentView = 'monthly'"
          :class="[
            'px-4 py-2 text-sm rounded transition-colors font-medium',
            currentView === 'monthly' 
              ? 'bg-blue-500/20 text-blue-400' 
              : 'text-theme-secondary hover:text-theme-primary'
          ]">
          Monthly View
        </button>
        <button 
          @click="currentView = 'yearly'"
          :class="[
            'px-4 py-2 text-sm rounded transition-colors font-medium',
            currentView === 'yearly' 
              ? 'bg-blue-500/20 text-blue-400' 
              : 'text-theme-secondary hover:text-theme-primary'
          ]">
          Yearly Overview
        </button>
      </div>
    </div>

    <!-- Calendar Container -->
    <div class="bg-theme-card/60 rounded-lg p-4 min-h-[500px]">
      <calendar-view-mini v-if="currentView === 'monthly'" :trades="sampleTrades" />
      <calendar-view-yearly v-if="currentView === 'yearly'" :trades="sampleTrades" @month-selected="handleMonthSelected" />
    </div>

    <!-- Color Intensity Info Panel -->
    <div class="bg-theme-secondary/10 rounded-lg p-4">
      <h3 class="text-sm font-medium text-theme-primary mb-3 flex items-center gap-2">
        <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3H5a2 2 0 00-2 2v12a4 4 0 004 4h2M9 3h6a2 2 0 012 2v12a4 4 0 01-4 4H9" />
        </svg>
        Color Intensity Features
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="space-y-2">
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-emerald-400 rounded-full mt-1"></div>
            <div>
              <strong class="text-theme-primary">Dynamic Intensity:</strong>
              <span class="text-theme-secondary"> Background opacity reflects profit/loss magnitude</span>
            </div>
          </div>
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-blue-400 rounded-full mt-1"></div>
            <div>
              <strong class="text-theme-primary">Relative Scaling:</strong>
              <span class="text-theme-secondary"> Colors scale relative to highest performing month</span>
            </div>
          </div>
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-purple-400 rounded-full mt-1"></div>
            <div>
              <strong class="text-theme-primary">Visual Legend:</strong>
              <span class="text-theme-secondary"> Intensity scale shows color progression</span>
            </div>
          </div>
        </div>
        <div class="space-y-2">
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-rose-400 rounded-full mt-1"></div>
            <div>
              <strong class="text-theme-primary">Intensity Metrics:</strong>
              <span class="text-theme-secondary"> Tooltips show exact intensity percentages</span>
            </div>
          </div>
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-yellow-400 rounded-full mt-1"></div>
            <div>
              <strong class="text-theme-primary">Smart Visibility:</strong>
              <span class="text-theme-secondary"> Minimum 10% opacity ensures visibility</span>
            </div>
          </div>
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-cyan-400 rounded-full mt-1"></div>
            <div>
              <strong class="text-theme-primary">Hover Effects:</strong>
              <span class="text-theme-secondary"> Enhanced shadows and borders on interaction</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CalendarViewMini from './calendar-view-mini.vue';
import CalendarViewYearly from './calendar-view-yearly.vue';

export default {
  name: 'CalendarDemo',
  components: {
    CalendarViewMini,
    CalendarViewYearly
  },
  data() {
    return {
      currentView: 'yearly',
      sampleTrades: this.generateSampleTrades()
    }
  },
  methods: {
    handleMonthSelected(monthData) {
      console.log('Month selected:', monthData);
      this.currentView = 'monthly';
      // Here you could navigate to the specific month
    },

    generateSampleTrades() {
      const trades = [];
      const symbols = ['BTCUSD', 'ETHUSD', 'SOLUSD', 'XRPUSD', 'ADAUSD', 'DOTUSD'];
      const currentDate = new Date();
      
      // Generate trades for the last 2 years
      for (let yearOffset = 0; yearOffset < 2; yearOffset++) {
        for (let month = 0; month < 12; month++) {
          const year = currentDate.getFullYear() - yearOffset;
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          
          // Generate 5-20 trades per month with varying performance
          const tradesThisMonth = Math.floor(Math.random() * 16) + 5;
          
          for (let i = 0; i < tradesThisMonth; i++) {
            const day = Math.floor(Math.random() * daysInMonth) + 1;
            const hour = Math.floor(Math.random() * 24);
            const minute = Math.floor(Math.random() * 60);
            
            const closeTime = new Date(year, month, day, hour, minute);
            const openTime = new Date(closeTime.getTime() - (Math.random() * 3600000)); // 0-1 hour earlier
            
            // Create realistic profit distribution (60% win rate)
            const isWin = Math.random() < 0.6;
            const baseProfit = Math.random() * 200 + 10; // $10-$210
            const profit = isWin ? baseProfit : -baseProfit * 0.7; // Losses are typically smaller
            
            trades.push({
              symbol: symbols[Math.floor(Math.random() * symbols.length)],
              type: Math.random() < 0.5 ? 'buy' : 'sell',
              profit: Math.round(profit * 100) / 100,
              volume: Math.random() * 10 + 0.1,
              openTime: openTime.getTime(),
              closeTime: closeTime.getTime()
            });
          }
        }
      }
      
      return trades.sort((a, b) => a.closeTime - b.closeTime);
    }
  }
}
</script>