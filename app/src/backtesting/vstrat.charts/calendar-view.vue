<template>
  <div class="bg-theme-card/60 rounded-lg p-4">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center gap-3">
        <calendar class="w-5 h-5 text-theme-secondary opacity-60" />
        <div class="flex flex-col">
          <h3 class="text-lg font-semibold text-theme-primary">{{ currentMonth }} {{ currentYear }}</h3>
          <span class="text-sm text-theme-secondary">{{ monthlyStats.totalTrades }} trades • {{ monthlyStats.profitableDays }} profitable days</span>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button @click="previousMonth" class="p-2 hover:bg-theme-lux/10 rounded-lg transition-colors">
          <chevron-left class="w-5 h-5 text-theme-secondary" />
        </button>
        <button @click="nextMonth" class="p-2 hover:bg-theme-lux/10 rounded-lg transition-colors">
          <chevron-right class="w-5 h-5 text-theme-secondary" />
        </button>
        <button @click="goToToday" class="ml-2 px-3 py-2 text-sm bg-theme-secondary/20 hover:bg-theme-secondary/30 rounded-lg transition-colors text-theme-primary">
          Today
        </button>
      </div>
    </div>

    <!-- Calendar Grid -->
    <div class="grid grid-cols-7 gap-px bg-theme-lux/20 rounded-lg overflow-hidden">
      <!-- Day Headers -->
      <div v-for="day in dayHeaders" :key="day" 
           class="bg-theme-secondary/30 text-center text-sm font-semibold text-theme-secondary py-3">
        {{ day }}
      </div>

      <!-- Calendar Days -->
      <div v-for="day in calendarDays" :key="`${day.date}-${day.month}`"
           :class="[
             'relative p-1 rounded-sm transition-colors cursor-pointer group min-h-[40px]',
             getDayClass(day)
           ]">
        
        <!-- Day Number -->
        <div class="flex justify-between items-start">
          <span :class="[
            'text-[10px] font-medium',
            day.isCurrentMonth ? 'text-theme-primary' : 'text-theme-secondary/50',
            day.isToday ? 'bg-blue-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px]' : ''
          ]">
            {{ day.date }}
          </span>
          
          <!-- Trade Count Badge -->
          <span v-if="day.trades > 0" 
                :class="[
                  'text-[8px] px-1 py-0.5 rounded-full',
                  day.netProfit >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                ]">
            {{ day.trades }}
          </span>
        </div>

        <!-- Profit Indicator -->
        <div v-if="day.trades > 0" class="mt-1">
          <div :class="[
            'h-1 rounded-full transition-all',
            day.netProfit >= 0 ? 'bg-emerald-500/30' : 'bg-rose-500/30'
          ]" :style="`width: ${getProfitWidth(day)}%`">
          </div>
        </div>

        <!-- Enhanced Tooltip -->
        <div v-if="day.trades > 0" 
             class="absolute hidden group-hover:block top-full left-0 mt-1 z-50
                    bg-theme-secondary border border-theme-lux rounded-lg p-3 w-64 shadow-lg">
          <div class="text-[11px] space-y-2">
            <!-- Date Header -->
            <div class="flex justify-between items-center border-b border-theme-lux pb-2">
              <span class="text-[12px] font-semibold text-theme-primary">
                {{ formatDate(day.fullDate) }}
              </span>
              <span class="text-[10px] text-theme-secondary">
                {{ getDayOfWeek(day.fullDate) }}
              </span>
            </div>

            <!-- Trade Summary -->
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Total Trades</span>
                  <span class="text-theme-primary font-medium">{{ day.trades }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Win Rate</span>
                  <span class="text-theme-primary">{{ day.winRate.toFixed(1) }}%</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Volume</span>
                  <span class="text-theme-primary">${{ day.volume.toFixed(0) }}</span>
                </div>
              </div>
              
              <div class="space-y-1">
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Net P&L</span>
                  <span :class="day.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'">
                    {{ day.netProfit >= 0 ? '+' : '' }}${{ day.netProfit.toFixed(2) }}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Avg Trade</span>
                  <span :class="day.avgTrade >= 0 ? 'text-emerald-400' : 'text-rose-400'">
                    ${{ day.avgTrade.toFixed(2) }}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Best Trade</span>
                  <span class="text-emerald-400">+${{ day.bestTrade.toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <!-- Trade Breakdown -->
            <div class="border-t border-theme-lux pt-2">
              <div class="flex justify-between text-[10px] mb-1">
                <span class="text-theme-secondary">Trade Breakdown</span>
                <span class="text-theme-secondary">{{ day.wins }}W / {{ day.losses }}L</span>
              </div>
              <div class="flex gap-1">
                <div class="flex-1 bg-emerald-500/20 h-1 rounded-full" 
                     :style="`width: ${(day.wins / day.trades) * 100}%`"></div>
                <div class="flex-1 bg-rose-500/20 h-1 rounded-full"
                     :style="`width: ${(day.losses / day.trades) * 100}%`"></div>
              </div>
            </div>

            <!-- Top Symbols -->
            <div v-if="day.topSymbols.length > 0" class="border-t border-theme-lux pt-2">
              <div class="text-[10px] text-theme-secondary mb-1">Top Symbols</div>
              <div class="flex flex-wrap gap-1">
                <span v-for="symbol in day.topSymbols.slice(0, 3)" :key="symbol.symbol"
                      class="text-[9px] px-1.5 py-0.5 bg-theme-lux/10 rounded text-theme-primary">
                  {{ symbol.symbol }} ({{ symbol.count }})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="flex justify-between items-center mt-4 pt-3 border-t border-theme-lux">
      <div class="flex items-center gap-4 text-[10px]">
        <div class="flex items-center gap-1">
          <div class="w-2 h-2 bg-emerald-500/30 rounded-full"></div>
          <span class="text-theme-secondary">Profitable Days</span>
        </div>
        <div class="flex items-center gap-1">
          <div class="w-2 h-2 bg-rose-500/30 rounded-full"></div>
          <span class="text-theme-secondary">Loss Days</span>
        </div>
      </div>
      <div class="text-[10px] text-theme-secondary">
        {{ monthlyStats.totalTrades }} trades • {{ monthlyStats.profitableDays }} profitable days
      </div>
    </div>
  </div>
</template>

<script>
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-vue-next';

export default {
  name: 'CalendarView',
  components: { Calendar, ChevronLeft, ChevronRight },
  
  props: {
    trades: {
      type: Array,
      required: true
    }
  },

  data() {
    return {
      currentDate: new Date(),
      dayHeaders: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      calendarDays: [],
      monthlyStats: {
        totalTrades: 0,
        profitableDays: 0,
        totalProfit: 0
      }
    }
  },

  computed: {
    currentMonth() {
      return this.currentDate.toLocaleString('en-US', { month: 'long' });
    },
    currentYear() {
      return this.currentDate.getFullYear();
    }
  },

  mounted() {
    this.generateCalendar();
  },

  watch: {
    trades() {
      this.generateCalendar();
    },
    currentDate() {
      this.generateCalendar();
    }
  },

  methods: {
    generateCalendar() {
      const year = this.currentDate.getFullYear();
      const month = this.currentDate.getMonth();
      
      // Get first day of month and number of days
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const daysInMonth = lastDay.getDate();
      const startingDayOfWeek = firstDay.getDay();

      // Calculate previous month days to show
      const prevMonth = new Date(year, month - 1, 0);
      const daysFromPrevMonth = startingDayOfWeek;

      const days = [];
      let totalTrades = 0;
      let profitableDays = 0;
      let totalProfit = 0;

      // Previous month days
      for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
        const date = prevMonth.getDate() - i;
        const fullDate = new Date(year, month - 1, date);
        days.push(this.createDayObject(date, fullDate, false));
      }

      // Current month days
      for (let date = 1; date <= daysInMonth; date++) {
        const fullDate = new Date(year, month, date);
        const dayObj = this.createDayObject(date, fullDate, true);
        days.push(dayObj);
        
        totalTrades += dayObj.trades;
        if (dayObj.netProfit > 0) profitableDays++;
        totalProfit += dayObj.netProfit;
      }

      // Next month days to fill the grid
      const remainingDays = 42 - days.length; // 6 rows × 7 days
      for (let date = 1; date <= remainingDays; date++) {
        const fullDate = new Date(year, month + 1, date);
        days.push(this.createDayObject(date, fullDate, false));
      }

      this.calendarDays = days;
      this.monthlyStats = {
        totalTrades,
        profitableDays,
        totalProfit
      };
    },

    createDayObject(date, fullDate, isCurrentMonth) {
      const dayTrades = this.getTradesForDay(fullDate);
      const wins = dayTrades.filter(t => t.profit > 0).length;
      const losses = dayTrades.length - wins;
      const netProfit = dayTrades.reduce((sum, t) => sum + t.profit, 0);
      const volume = dayTrades.reduce((sum, t) => sum + Math.abs(t.profit), 0);
      const bestTrade = dayTrades.length > 0 ? Math.max(...dayTrades.map(t => t.profit)) : 0;
      
      // Get top symbols for the day
      const symbolCounts = {};
      dayTrades.forEach(trade => {
        symbolCounts[trade.symbol] = (symbolCounts[trade.symbol] || 0) + 1;
      });
      const topSymbols = Object.entries(symbolCounts)
        .map(([symbol, count]) => ({ symbol, count }))
        .sort((a, b) => b.count - a.count);

      return {
        date,
        fullDate,
        isCurrentMonth,
        isToday: this.isToday(fullDate),
        trades: dayTrades.length,
        wins,
        losses,
        netProfit,
        volume,
        avgTrade: dayTrades.length > 0 ? netProfit / dayTrades.length : 0,
        winRate: dayTrades.length > 0 ? (wins / dayTrades.length) * 100 : 0,
        bestTrade,
        topSymbols
      };
    },

    getTradesForDay(date) {
      const dayStart = new Date(date);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(date);
      dayEnd.setHours(23, 59, 59, 999);

      return this.trades.filter(trade => {
        const tradeDate = new Date(trade.closeTime);
        return tradeDate >= dayStart && tradeDate <= dayEnd;
      });
    },

    isToday(date) {
      const today = new Date();
      return date.toDateString() === today.toDateString();
    },

    getDayClass(day) {
      if (!day.isCurrentMonth) return 'opacity-30';
      if (day.trades === 0) return 'hover:bg-theme-lux/5';
      return day.netProfit >= 0 ? 'bg-emerald-500/5 hover:bg-emerald-500/10' : 'bg-rose-500/5 hover:bg-rose-500/10';
    },

    getProfitWidth(day) {
      const maxProfit = Math.max(...this.calendarDays.map(d => Math.abs(d.netProfit)));
      return maxProfit > 0 ? (Math.abs(day.netProfit) / maxProfit) * 100 : 0;
    },

    formatDate(date) {
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    },

    getDayOfWeek(date) {
      return date.toLocaleDateString('en-US', { weekday: 'long' });
    },

    previousMonth() {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
    },

    nextMonth() {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
    },

    goToToday() {
      this.currentDate = new Date();
    }
  }
}
</script>

<style scoped>
.bg-theme-card {
  background-color: rgba(26, 27, 38, 0.6);
}
</style>
