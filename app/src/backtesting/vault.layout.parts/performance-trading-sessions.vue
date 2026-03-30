<template>
  <div class=" pb-[150px] grid grid-cols-1 gap-1">
   



    <!-- Trading Sessions -->
    <div  class="bg-theme-card/60 rounded-lg py-2 hover:bg-theme-card/70 transition-colors">
      <div class="space-y-1">
        <div v-for="(data, session) in sortedSessionStats" :key="session" 
             :class="[
               ' pr-3 bg-columns rounded border  border-theme-lux cursor-pointer flex items-center justify-between p-1 pl-2  transition-colors',
               
             ]">
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <span :class="[`bg-${data.color}/20 h-[20px] flex items-center px-1.5 py-0 rounded-[4px] `]">
                <span class="text-[11px] font-semibold " :class="`text-${data.color}`">{{ session }}</span>
              </span>
              <span class="text-[10px] text-theme-secondary">{{ data.mainHours }}</span>
            </div>
            <div class="flex items-center gap-4 text-[11px]">
              <div class="flex items-center gap-1">
                <span class="text-theme-secondary">WR:</span>
                <span class="text-theme-primary">{{ ((data.wins / data.trades) * 100).toFixed(1) }}%</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-theme-secondary">Tx:</span>
                <span class="text-theme-primary">{{ data.trades }}</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-theme-secondary">Avg:</span>
                <span class="text-theme-primary">${{ (data.profit / data.trades).toFixed(2) }}</span>
              </div>
            </div>
          </div>
          <span  class=" text-[12px] " :class="['font-medium', data.profit >= 0 ? 'text-emerald-500' : 'text-rose-500']">
            {{ data.profit > 0 ? '+' : '' }}${{ data.profit.toLocaleString() }}
          </span>
        </div>
      </div>
    </div>
  
</div>
</template>

<script>
import { Clock, Globe } from 'lucide-vue-next';
// Add Luxon import
import { DateTime } from 'luxon';
import { createChart } from 'lightweight-charts';

export default {
  components: {
    Clock,
    Globe,
   
  },
  props: {
    trades: {
      type: Array,
      required: true
    },
    initialBalance: {
      type: Number,
      required: true
    }
  },

  data() {
    return {
      // Remove selectedTimezone from session assignment logic
      selectedTimezone: 'UTC',
      sessions: {
        'Sydney':   { tz: 'Australia/Sydney',   start: 8,  end: 17, mainHours: '08:00-17:00', color: 'violet-500' },
        'Tokyo':    { tz: 'Asia/Tokyo',         start: 9,  end: 18, mainHours: '09:00-18:00', color: 'orange-500' },
        'London':   { tz: 'Europe/London',      start: 8,  end: 17, mainHours: '08:00-17:00', color: 'blue-500' },
        'NewYork':  { tz: 'America/New_York',   start: 8,  end: 17, mainHours: '08:00-17:00', color: 'emerald-500' }
      },
      sessionStats: {},
      chart: null,
      tooltipData: {
        visible: false,
        x: 0,
        y: 0,
        date: '',
        value: 0,
        change: 0
      }
    }
  },

  mounted() {
    this.calculateSessionStats();

  },
  
  beforeUnmount() {
    if (this.chart) {
      this.chart.remove();
    }
  },
  watch: {
    // Remove selectedTimezone watcher for session assignment
    trades() {
      this.calculateSessionStats();
    }
  },
  computed: {
    sortedSessionStats() {
      // Sort sessionStats by session name (alphabetically)
      return Object.keys(this.sessionStats)
        .sort()
        .reduce((acc, key) => {
          acc[key] = this.sessionStats[key];
          return acc;
        }, {});
    }
  },
  methods: {
    calculateSessionStats() {
      const sessions = {
        'Sydney':   { tz: 'Australia/Sydney',   start: 8,  end: 17, profit: 0, trades: 0, wins: 0, color: 'violet-500', mainHours: '08:00-17:00' },
        'Tokyo':    { tz: 'Asia/Tokyo',         start: 9,  end: 18, profit: 0, trades: 0, wins: 0, color: 'orange-500', mainHours: '09:00-18:00' },
        'London':   { tz: 'Europe/London',      start: 8,  end: 17, profit: 0, trades: 0, wins: 0, color: 'blue-500', mainHours: '08:00-17:00' },
        'NewYork':  { tz: 'America/New_York',   start: 8,  end: 17, profit: 0, trades: 0, wins: 0, color: 'emerald-500', mainHours: '08:00-17:00' },
        'Unassigned': { profit: 0, trades: 0, wins: 0, color: 'gray-400', mainHours: 'N/A' }
      };

      this.trades.forEach(trade => {
        let matchedSession = null;
        for (const [session, data] of Object.entries(sessions)) {
          if (session === 'Unassigned') continue;
          const dt = DateTime.fromMillis(trade.openTime, { zone: 'utc' }).setZone(data.tz);
          const hour = dt.hour;
          if (
            (data.start < data.end && hour >= data.start && hour < data.end) ||
            (data.start > data.end && (hour >= data.start || hour < data.end))
          ) {
            matchedSession = session;
            break;
          }
        }
        if (matchedSession) {
          this.updateSessionStats(sessions[matchedSession], trade);
        } else {
          this.updateSessionStats(sessions['Unassigned'], trade);
        }
      });

      this.sessionStats = sessions;
    },

    updateSessionStats(data, trade) {
      data.trades++;
      data.profit += trade.profit;
      if (trade.profit > 0) data.wins++;
    }
  }
}
</script>

<style scoped>
.bg-theme-card {
  background-color: rgba(26, 27, 38, 0.6);
}
.bg-theme-card-dark {
  background-color: rgba(26, 27, 38, 0.8);
}
</style>
