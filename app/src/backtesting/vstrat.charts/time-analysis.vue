<template>
  <div class="z-50 bg-theme-card/60 rounded-lg p-2 pt-[80px]">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center gap-2">
        <timer class="w-4 h-4 text-theme-secondary opacity-60" />
        <div class="flex flex-col">
          <h3 class="text-[12px] font-medium text-theme-primary">Time Distribution</h3>
          <span class="text-[10px] text-theme-secondary">{{ totalTrades }} trades</span>
        </div>
      </div>
      <div class="flex items-center gap-4 text-xs">
        <div class="flex items-center gap-2 bg-theme-card-dark/40 rounded px-2 py-1">
          <globe class="w-3.5 h-3.5 text-theme-secondary opacity-60" />
          <select v-model="selectedTimezone" 
                  class="bg-transparent text-theme-primary text-[11px] focus:outline-none">
            <option v-for="tz in timezones" :key="tz.id" :value="tz.id">
              {{ tz.label }}
            </option>
          </select>
        </div>
        <div class="h-8 w-[1px] bg-theme-lux/5"></div>
        <div class="flex flex-col items-end gap-0.5">
          <span class="text-theme-secondary text-[10px]">Peak Hour</span>
          <span class="text-theme-primary">{{ formatHourWithTimezone(bestHour.hour) }}</span>
        </div>
        <div class="h-8 w-[1px] bg-theme-lux/5"></div>
        <div class="flex flex-col items-end gap-0.5">
          <span class="text-theme-secondary text-[10px]">Peak Profit</span>
          <span :class="bestHour.profit >= 0 ? 'text-emerald-500' : 'text-rose-500'">
            {{ bestHour.profit > 0 ? '+' : '' }}${{ bestHour.profit.toFixed(2) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Hour Grid -->
    <div class="grid grid-cols-12 gap-1">
      <div v-for="hour in hourlyStats" :key="hour.hour" 
           :class="[
             'flex flex-col p-1.5 rounded-sm transition-colors relative group cursor-pointer',
             getHourClass(hour)
           ]">
        <!-- Hour Label with Session -->
        <div class="flex items-center justify-between">
          <span class="text-[10px] text-theme-secondary">{{ formatHourWithTimezone(hour.hour) }}</span>
          <div class="flex gap-0.5">
            <div v-for="session in getActiveSessions(hour.hour)" :key="session.name"
                 :class="`w-1.5 h-1.5 rounded-full bg-${session.color}/40`"
                 :title="session.name">
            </div>
          </div>
        </div>

        <!-- Activity Bar -->
        <div class="flex flex-col items-center">
          <div class="w-full bg-theme-lux/10 rounded-sm h-12 relative">
            <!-- Entry/Exit Indicators -->
            <div class="absolute inset-0 flex flex-col">
              <div :style="`height: ${getEntryRatio(hour)}%`"
                   class="bg-blue-500/10 transition-all">
              </div>
              <div :style="`height: ${getExitRatio(hour)}%`"
                   class="bg-orange-500/10 transition-all">
              </div>
            </div>
            <!-- Profit/Loss Bar -->
            <div :style="`height: ${getActivityHeight(hour)}%`"
                 :class="[
                   'absolute bottom-0 w-full rounded-sm transition-all',
                   hour.profit >= 0 ? 'bg-emerald-500/20' : 'bg-rose-500/20'
                 ]">
            </div>
          </div>
          <span :class="[
            'text-[10px] mt-1',
            hour.profit > 0 ? 'text-emerald-500' : hour.profit < 0 ? 'text-rose-500' : 'text-theme-secondary'
          ]">
            {{ hour.trades }}
          </span>
        </div>

        <!-- Enhanced Tooltip -->
        <div class="z-50 absolute hidden group-hover:block bottom-full left-1/2 -translate-x-1/2 mb-2 
                    bg-theme-secondary border border-theme-lux rounded-box p-3 px-3 z-10 w-48">
          <div class="text-[11px] space-y-2">
            <!-- Time Context -->
            <div class="flex flex-col">
              <div class="flex justify-between items-center">
                <span class="text-[12px] text-theme-primary font-semibold">{{ formatHourWithTimezone(hour.hour) }}</span>
                <div v-if="false" class="flex flex-col text-[10px] text-theme-secondary">
                  <span v-for="tz in otherTimezones" :key="tz.id">
                    {{ tz.label }}: {{ convertToTimezone(hour.hour, tz.id) }}
                  </span>
                </div>
              </div>
              <span class="text-[10px] text-theme-secondary">{{ getMarketContext(hour.hour) }}</span>
            </div>
            
            <div class="space-y-1 border-t border-theme-lux pt-1">
              <!-- Trade Stats -->
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <span class="text-theme-secondary">Entries</span>
                  <span class="float-right text-blue-400">{{ hour.entries }}</span>
                </div>
                <div>
                  <span class="text-theme-secondary">Exits</span>
                  <span class="float-right text-orange-400">{{ hour.exits }}</span>
                </div>
                <div>
                  <span class="text-theme-secondary">Win Rate</span>
                  <span class="float-right text-theme-primary">{{ ((hour.wins / hour.trades) * 100 || 0).toFixed(1) }}%</span>
                </div>
                <div>
                  <span class="text-theme-secondary">Volume</span>
                  <span class="float-right text-theme-primary">${{ hour.volume.toFixed(0) }}</span>
                </div>
              </div>
              
              <!-- Profit Info -->
              <div class="border-t border-theme-lux pt-1 mt-2">
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Net Profit</span>
                  <span :class="hour.profit >= 0 ? 'text-emerald-500' : 'text-rose-500'">
                    ${{ hour.profit.toFixed(2) }}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Avg Trade</span>
                  <span :class="(hour.profit / hour.trades) >= 0 ? 'text-emerald-500' : 'text-rose-500'">
                    ${{ (hour.profit / hour.trades || 0).toFixed(2) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Timer, Globe } from 'lucide-vue-next';

export default {
  name: 'TimeAnalysis',
  components: { Timer, Globe },
  
  props: {
    trades: {
      type: Array,
      required: true,
      validator: (trades) => trades.every(trade => (
        'openTime' in trade &&
        'closeTime' in trade &&
        'profit' in trade &&
        'volume' in trade
      ))
    }
  },

  data() {
    return {
      selectedTimezone: 'UTC',
      timezones: [
        { id: 'UTC', label: 'UTC', offset: 0 },
        { id: 'America/New_York', label: 'New York', offset: -4 },
        { id: 'Europe/London', label: 'London', offset: 1 },
        { id: 'Asia/Shanghai', label: 'Shanghai', offset: 8 },
        { id: 'Asia/Tokyo', label: 'Tokyo', offset: 9 }
      ],
      hourlyStats: [],
      bestHour: { hour: 0, profit: 0, trades: 0 },
      sessions: [
        { name: 'Sydney', start: 20, end: 5, color: 'violet-500', context: 'Asian Markets Opening' },
        { name: 'Tokyo', start: 0, end: 9, color: 'orange-500', context: 'Asian Session' },
        { name: 'London', start: 8, end: 17, color: 'blue-500', context: 'European Session' },
        { name: 'New York', start: 13, end: 22, color: 'emerald-500', context: 'US Session' }
      ]
    }
  },

  computed: {
    totalTrades() {
      return this.hourlyStats.reduce((sum, hour) => sum + hour.trades, 0);
    },
    otherTimezones() {
      return this.timezones.filter(tz => tz.id !== this.selectedTimezone);
    }
  },

  mounted() {
    this.calculateHourlyStats();
  },

  methods: {
    calculateHourlyStats() {
      const hours = Array.from({ length: 24 }, (_, i) => ({
        hour: i,
        trades: 0,
        profit: 0,
        wins: 0,
        volume: 0,
        entries: 0,
        exits: 0,
        buyCount: 0,
        sellCount: 0
      }));

      this.trades.forEach(trade => {
        const entryHour = new Date(trade.openTime).getUTCHours();
        const exitHour = new Date(trade.closeTime).getUTCHours();
        
        // Track entries and exits separately
        hours[entryHour].entries++;
        hours[exitHour].exits++;
        hours[exitHour].trades++;
        hours[exitHour].profit += trade.profit;
        if (trade.profit > 0) hours[exitHour].wins++;
        hours[exitHour].volume += Math.abs(trade.profit);
        
        // Track trade direction
        if (trade.type === 'buy') hours[entryHour].buyCount++;
        else hours[entryHour].sellCount++;
      });

      this.hourlyStats = hours;
      this.bestHour = hours.reduce((best, hour) => 
        hour.profit > best.profit ? hour : best,
        { hour: 0, profit: -Infinity }
      );
    },

    formatHour(hour) {
      return `${String(hour).padStart(2, '0')}:00`;
    },

    formatHourWithTimezone(hour) {
      const tzOffset = this.timezones.find(tz => tz.id === this.selectedTimezone)?.offset || 0;
      const adjustedHour = (hour + tzOffset + 24) % 24;
      const period = adjustedHour < 12 ? 'AM' : 'PM';
      const displayHour = adjustedHour % 12 || 12;
      return `${displayHour}:00 ${period}`;
    },

    convertToTimezone(hour, targetTz) {
      const targetOffset = this.timezones.find(tz => tz.id === targetTz)?.offset || 0;
      const currentOffset = this.timezones.find(tz => tz.id === this.selectedTimezone)?.offset || 0;
      const adjustedHour = (hour - currentOffset + targetOffset + 24) % 24;
      const period = adjustedHour < 12 ? 'AM' : 'PM';
      const displayHour = adjustedHour % 12 || 12;
      return `${displayHour}:00 ${period}`;
    },

    getHourClass(hour) {
      if (hour.trades === 0) return 'bg-theme-card-dark/20';
      return 'bg-theme-card-dark/40 hover:bg-theme-card-dark/60';
    },

    getActivityHeight(hour) {
      const maxTrades = Math.max(...this.hourlyStats.map(h => h.trades));
      return (hour.trades / maxTrades) * 100;
    },

    getActiveSessions(hour) {
      const tzHour = (hour + this.timezones.find(tz => tz.id === this.selectedTimezone)?.offset) % 24;
      return this.sessions.filter(session => {
        if (session.start < session.end) {
          return tzHour >= session.start && tzHour < session.end;
        }
        return tzHour >= session.start || tzHour < session.end;
      });
    },

    getMarketContext(hour) {
      const tzHour = (hour + this.timezones.find(tz => tz.id === this.selectedTimezone)?.offset) % 24;
      const sessions = this.getActiveSessions(tzHour);
      if (sessions.length === 0) return 'Low Activity Period';
      if (sessions.length > 1) return 'Session Overlap - High Volatility';
      return sessions[0].context;
    },

    getEntryRatio(hour) {
      const maxEntries = Math.max(...this.hourlyStats.map(h => h.entries));
      return maxEntries ? (hour.entries / maxEntries) * 50 : 0; // Use 50% of bar height
    },

    getExitRatio(hour) {
      const maxExits = Math.max(...this.hourlyStats.map(h => h.exits));
      return maxExits ? (hour.exits / maxExits) * 50 : 0; // Use 50% of bar height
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
