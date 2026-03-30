<template>
  <div class="h-full overflow-hidden">
    <!-- Mini Time Grid -->
    <div class="grid grid-cols-8 gap-0.5 h-full">
      <div v-for="hour in hourlyStats.slice(0, 24)" :key="hour.hour" 
           :class="[
             'flex flex-col items-center justify-end p-0.5 rounded-sm transition-colors relative group cursor-pointer',
             getHourClass(hour)
           ]">
        
        <!-- Activity Bar -->
        <div class="w-full bg-theme-lux/10 rounded-sm flex-1 relative">
          <div :style="`height: ${getActivityHeight(hour)}%`"
               :class="[
                 'absolute bottom-0 w-full rounded-sm transition-all',
                 hour.profit >= 0 ? 'bg-emerald-500/30' : 'bg-rose-500/30'
               ]">
          </div>
        </div>

        <!-- Hour Label -->
        <span class="text-[8px] text-theme-secondary mt-0.5">
          {{ String(hour.hour).padStart(2, '0') }}
        </span>

        <!-- Mini Tooltip -->
        <div class="absolute hidden group-hover:block bottom-full left-1/2 -translate-x-1/2 mb-1 z-50
                    bg-theme-secondary border border-theme-lux rounded p-2 w-32 text-[10px]">
          <div class="space-y-1">
            <div class="flex justify-between">
              <span class="text-theme-secondary">{{ String(hour.hour).padStart(2, '0') }}:00</span>
              <span class="text-theme-primary">{{ hour.trades }} trades</span>
            </div>
            <div class="flex justify-between">
              <span class="text-theme-secondary">P&L</span>
              <span :class="hour.profit >= 0 ? 'text-emerald-400' : 'text-rose-400'">
                ${{ hour.profit.toFixed(2) }}
              </span>
            </div>
            <div class="flex justify-between">
              <span class="text-theme-secondary">Win Rate</span>
              <span class="text-theme-primary">{{ ((hour.wins / hour.trades) * 100 || 0).toFixed(0) }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TimeAnalysisMini',
  props: {
    trades: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      hourlyStats: []
    }
  },
  mounted() {
    this.calculateHourlyStats();
  },
  watch: {
    trades() {
      this.calculateHourlyStats();
    }
  },
  methods: {
    calculateHourlyStats() {
      const hours = Array.from({ length: 24 }, (_, i) => ({
        hour: i,
        trades: 0,
        profit: 0,
        wins: 0,
        volume: 0
      }));

      this.trades.forEach(trade => {
        const exitHour = new Date(trade.closeTime).getUTCHours();
        hours[exitHour].trades++;
        hours[exitHour].profit += trade.profit;
        if (trade.profit > 0) hours[exitHour].wins++;
        hours[exitHour].volume += Math.abs(trade.profit);
      });

      this.hourlyStats = hours;
    },

    getHourClass(hour) {
      if (hour.trades === 0) return 'bg-theme-card-dark/10';
      return 'bg-theme-card-dark/20 hover:bg-theme-card-dark/40';
    },

    getActivityHeight(hour) {
      const maxTrades = Math.max(...this.hourlyStats.map(h => h.trades));
      return maxTrades > 0 ? (hour.trades / maxTrades) * 100 : 0;
    }
  }
}
</script>

<style scoped>
.bg-theme-card-dark {
  background-color: rgba(26, 27, 38, 0.8);
}
</style>
