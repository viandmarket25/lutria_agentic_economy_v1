<template>
  <div class="mt-0 h-full flex flex-col">
    <!-- Yearly Calendar Header -->
    <div class=" mt-1 border border-theme-layout rounded flex items-center justify-between mb-2 px-1.5">
      <div class="flex items-center gap-3">
        <h3 class="text-sm text-theme-primary"><span class="text-sm font-medium text-theme-primary px-2">{{ currentYear }}</span></h3>
        <div class="flex items-center gap-2 text-xs">
          <div class="flex items-center gap-1">
            <div class="w-2 h-2 bg-blue-500/60 rounded-full"></div>
            <span class="text-theme-secondary">{{ totalYearlyTrades }} trades</span>
          </div>
          <div class="flex items-center gap-1">
            <div class="w-2 h-2 bg-emerald-500/60 rounded-full"></div>
            <span :class="yearlyProfitLoss >= 0 ? 'text-emerald-400' : 'text-rose-400'">
              {{ yearlyProfitLoss >= 0 ? '+' : '' }}${{ formatNumber(yearlyProfitLoss) }}
            </span>
          </div>
          <div class="flex items-center gap-1">
            <span class="text-theme-secondary">{{ yearlyWinRate.toFixed(0) }}%</span>
          </div>
        </div>
      </div>
      <div class="flex items-center gap-1">
        <button @click="previousYear" class="p-1.5 hover:bg-theme-lux/10 rounded-lg transition-colors">
          <svg class="w-4 h-4 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button @click="nextYear" class="p-1.5 hover:bg-theme-lux/10 rounded-lg transition-colors">
          <svg class="w-4 h-4 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button @click="showAllYears"
          class="ml-1 px-2  h-[22px] text-[12px] bg-blue-500/30 hover:bg-blue-500/20 text-blue-400 rounded transition-colors font-medium">
          All Years
        </button>
      </div>
    </div>

    <!-- Year Selection Tabs (when showing all years) -->
    <div v-if="viewMode === 'all'" class="flex flex-wrap gap-1 mb-2">
      <button v-for="year in availableYears" :key="year" @click="selectYear(year)" :class="[
        'px-2 py-0.5 text-sm rounded-lg transition-colors font-medium',
        selectedYears.includes(year)
          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
          : 'bg-theme-secondary/10 text-theme-secondary hover:bg-theme-secondary/20'
      ]">
        {{ year }}
      </button>
    </div>

    <!-- Color Intensity Legend -->
    <div v-if=" false && monthlyData.length > 0"
      class="flex items-center justify-center gap-4 mb-2 p-2 bg-theme-secondary/5 rounded border border-theme-layout">
      <span class="text-xs text-theme-secondary font-medium">Intensity:</span>

      <!-- Profit Scale -->
      <div class="flex items-center gap-1">
        <span class="text-sm text-emerald-400">Profit</span>
        <div class="flex gap-0.5">
          <div class="w-2.5 h-2.5 bg-emerald-500/5 border border-emerald-500/20 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-emerald-500/10 border border-emerald-500/25 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-emerald-500/15 border border-emerald-500/30 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-emerald-500/20 border border-emerald-500/40 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-emerald-500/25 border border-emerald-500/50 rounded-sm"></div>
        </div>
      </div>

      <!-- Loss Scale -->
      <div class="flex items-center gap-1">
        <span class="text-sm text-rose-400">Loss</span>
        <div class="flex gap-0.5">
          <div class="w-2.5 h-2.5 bg-rose-500/5 border border-rose-500/20 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-rose-500/10 border border-rose-500/25 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-rose-500/15 border border-rose-500/30 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-rose-500/20 border border-rose-500/40 rounded-sm"></div>
          <div class="w-2.5 h-2.5 bg-rose-500/25 border border-rose-500/50 rounded-sm"></div>
        </div>
      </div>

      <span class="text-sm text-theme-secondary">→ Darker = Higher</span>
    </div>

    <!-- Monthly Performance Grid transition-all duration-200
     divide-y divide-y-layout divide-x divide-x-layout
      -->
    <div class="flex-1 grid grid-cols-5 gap-[1.2px]  ">
      <div v-for="month in monthlyData" :key="`${month.name}-${month.year}`" :class="[
        'relative p-3 py-1  min-h-[50px] cursor-pointer ',
        getMonthClass(month)
      ]" @click="handleMonthClick(month)" @mouseenter="showMonthTooltip(month)" @mouseleave="hideMonthTooltip()">

        <!-- Month Header -->
        <div class="flex justify-between items-start mb-2">
          <div>
            <h4 class="text-[12px] font-medium text-theme-primary">{{ month.name.substring(0, 13) }}</h4>
            <span v-if="viewMode === 'all'" class="text-xs text-theme-secondary">{{ month.year }}</span>
          </div>
          <div class="text-right">
            <div class="text-xs text-theme-secondary">{{ month.trades }} <svg class=" relative -top-[1px] w-[9px] h-[9px] inline-flex"
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6Z" />
              </svg></div>
           
          </div>
        </div>

        <!-- Performance Metrics -->
        <div v-if="month.trades>0" class="space-y-1">
          <div class="flex justify-between items-center">
       
            <span :class="[
              'text-[12px] font-normal',
              month.netProfit > 0 ? 'text-emerald-400' : month.netProfit < 0 ? 'text-rose-400' : 'text-theme-secondary'
            ]">
              {{ month.netProfit >= 0 ? '+' : '' }}${{ formatNumber(month.netProfit) }}
            </span>
          </div>

          <div v-if=" false && month.trades > 0" class="flex justify-between items-center">
            <span class="text-[11px] text-theme-secondary">Avg</span>
            <span :class="[
              'text-[11px] font-medium',
              month.avgTrade > 0 ? 'text-emerald-400' : 'text-rose-400'
            ]">
              ${{ formatNumber(month.avgTrade) }}
            </span>
          </div>

        </div>

   

        <!-- Enhanced Tooltip -->
        <div  v-if="activeMonthTooltip === `${month.name}-${month.year}`"
          class="absolute top-full left-0 mt-1 z-50 bg-columns border border-theme-lux rounded shadow-lg p-3 w-[280px] text-xs"
          @mouseenter="clearTimeout(tooltipTimeout)" @mouseleave="hideMonthTooltip()">

          <div class="space-y-2">
            <!-- Month Header -->
            <div class="flex justify-between items-center border-b border-theme-lux pb-2">
              <span class="font-medium text-theme-primary">{{ month.name }} {{ month.year }}</span>
              <span class="text-theme-secondary">{{ month.trades }} trades</span>
            </div>

            <!-- Performance Metrics -->
            <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div class="space-y-1">
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Win Rate</span>
                  <span class="font-medium">{{ month.winRate.toFixed(1) }}%</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Wins/Losses</span>
                  <span class="font-medium">{{ month.wins }}/{{ month.losses }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Intensity</span>
                  <span class="font-medium text-blue-400">{{ getColorIntensity(month).toFixed(0) }}%</span>
                </div>
              </div>
              <div class="space-y-1">
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Best Day</span>
                  <span class="text-emerald-400 font-medium">+${{ formatNumber(month.bestDay) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Worst Day</span>
                  <span class="text-rose-400 font-medium">${{ formatNumber(month.worstDay) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-theme-secondary">Volume</span>
                  <span class="text-theme-primary font-medium">${{ formatNumber(month.totalVolume) }}</span>
                </div>
              </div>
            </div>

            <!-- Trading Days -->
            <div class="border-t border-theme-lux pt-2 text-[10px]">
              <div class="flex justify-between">
                <span class="text-theme-secondary">Trading Days</span>
                <span class="text-theme-primary font-medium">{{ month.tradingDays }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-theme-secondary">Profitable Days</span>
                <span class="text-emerald-400 font-medium">{{ month.profitableDays }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalendarViewYearly',
  props: {
    trades: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      currentYear: new Date().getFullYear(),
      viewMode: 'single', // 'single' or 'all'
      selectedYears: [],
      monthlyData: [],
      activeMonthTooltip: null,
      tooltipTimeout: null,
      monthNames: [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ]
    }
  },
  computed: {
    availableYears() {
      if (!this.trades || this.trades.length === 0) return [];

      const years = new Set();
      this.trades.forEach(trade => {
        if (trade.closeTime) {
          const year = new Date(trade.closeTime).getFullYear();
          if (!isNaN(year)) years.add(year);
        }
      });

      return Array.from(years).sort((a, b) => a - b);
    },

    totalYearlyTrades() {
      return this.monthlyData.reduce((sum, month) => sum + month.trades, 0);
    },

    yearlyProfitLoss() {
      return this.monthlyData.reduce((sum, month) => sum + month.netProfit, 0);
    },

    yearlyWinRate() {
      const totalTrades = this.totalYearlyTrades;
      const totalWins = this.monthlyData.reduce((sum, month) => sum + month.wins, 0);
      return totalTrades > 0 ? (totalWins / totalTrades) * 100 : 0;
    }
  },
  mounted() {
    this.generateYearlyData();
  },
  watch: {
    trades() {
      this.generateYearlyData();
    },
    currentYear() {
      if (this.viewMode === 'single') {
        this.generateYearlyData();
      }
    },
    selectedYears() {
      if (this.viewMode === 'all') {
        this.generateYearlyData();
      }
    }
  },
  methods: {
    formatNumber(num) {
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2
      }).format(num);
    },

    generateYearlyData() {
      if (!this.trades || this.trades.length === 0) {
        this.monthlyData = [];
        return;
      }

      const yearsToProcess = this.viewMode === 'all' && this.selectedYears.length > 0
        ? this.selectedYears
        : [this.currentYear];

      const monthlyData = [];

      yearsToProcess.forEach(year => {
        for (let month = 0; month < 12; month++) {
          const monthData = this.calculateMonthData(year, month);
          monthlyData.push(monthData);
        }
      });

      this.monthlyData = monthlyData;
    },

    calculateMonthData(year, monthIndex) {
      const monthStart = new Date(year, monthIndex, 1);
      const monthEnd = new Date(year, monthIndex + 1, 0);

      const monthTrades = this.trades.filter(trade => {
        if (!trade.closeTime) return false;
        const tradeDate = new Date(trade.closeTime);
        return tradeDate >= monthStart && tradeDate <= monthEnd;
      });

      const wins = monthTrades.filter(t => t.profit > 0).length;
      const losses = monthTrades.length - wins;
      const netProfit = monthTrades.reduce((sum, t) => sum + t.profit, 0);
      const totalVolume = monthTrades.reduce((sum, t) => sum + Math.abs(t.profit), 0);

      // Calculate daily performance
      const dailyPerformance = this.calculateDailyPerformance(monthTrades, year, monthIndex);
      const profitableDays = dailyPerformance.filter(day => day.profit > 0).length;
      const bestDay = dailyPerformance.length > 0 ? Math.max(...dailyPerformance.map(d => d.profit)) : 0;
      const worstDay = dailyPerformance.length > 0 ? Math.min(...dailyPerformance.map(d => d.profit)) : 0;

      return {
        name: this.monthNames[monthIndex],
        year,
        month: monthIndex,
        trades: monthTrades.length,
        wins,
        losses,
        netProfit,
        totalVolume,
        avgTrade: monthTrades.length > 0 ? netProfit / monthTrades.length : 0,
        winRate: monthTrades.length > 0 ? (wins / monthTrades.length) * 100 : 0,
        tradingDays: dailyPerformance.length,
        profitableDays,
        bestDay,
        worstDay
      };
    },

    calculateDailyPerformance(trades, year, month) {
      const dailyMap = new Map();

      trades.forEach(trade => {
        const tradeDate = new Date(trade.closeTime);
        const dayKey = tradeDate.getDate();

        if (!dailyMap.has(dayKey)) {
          dailyMap.set(dayKey, { profit: 0, trades: 0 });
        }

        const dayData = dailyMap.get(dayKey);
        dayData.profit += trade.profit;
        dayData.trades += 1;
      });

      return Array.from(dailyMap.values());
    },

    getMonthClass(month) {
      let classes = [' transition-all duration-200 cursor-pointer'];

      if (month.trades === 0) {
        classes.push(
          'bg-theme-secondary',
          'border-theme-layout',
          'hover:bg-theme-secondary',
       //   'hover:border-theme-lux'
        );
      } else {
        const intensity = this.getColorIntensity(month);
        const intensityClass = this.getIntensityClass(intensity);

        if (month.netProfit > 0) {
          classes.push(
            `border-theme-layout  `,
            `${intensityClass.bg=='25'?'bg-[#0c240c]':'bg-emerald-500/'+intensityClass.bg}`,
         //   `bg-emerald-500/${intensityClass.bg}`,
        //    `border-emerald-500/${intensityClass.border}`,
        //    `hover:bg-emerald-500/${intensityClass.hoverBg}`,
         //   `hover:border-emerald-500/${intensityClass.hoverBorder}`,
       //     'hover:shadow-lg hover:shadow-emerald-500/20'
          );
        } else {
          classes.push(
              ` bg-[#2d0c10] border-theme-layout  `,
      //      `bg-rose-500/${intensityClass.bg}`,
     //       `border-rose-500/${intensityClass.border}`,
     //       `hover:bg-rose-500/${intensityClass.hoverBg}`,
    //        `hover:border-rose-500/${intensityClass.hoverBorder}`,
     //       'hover:shadow-lg hover:shadow-rose-500/20'
          );
        }
      }

      return classes.join(' ');
    },

    getColorIntensity(month) {
      if (month.trades === 0) return 0;

      // Find the maximum absolute profit/loss across all months for normalization
      const maxAbsProfit = Math.max(...this.monthlyData.map(m => Math.abs(m.netProfit)));

      if (maxAbsProfit === 0) return 0;

      // Calculate intensity as a percentage (0-100)
      const intensity = (Math.abs(month.netProfit) / maxAbsProfit) * 100;

      // Clamp between 10 and 100 to ensure visibility
      return Math.max(10, Math.min(100, intensity));
    },

    getIntensityClass(intensity) {
      // Map intensity percentage to Tailwind opacity classes
      if (intensity >= 80) {
        return { bg: '25', border: '50', hoverBg: '30', hoverBorder: '60' }; // Very high
      } else if (intensity >= 60) {
        return { bg: '20', border: '40', hoverBg: '25', hoverBorder: '50' }; // High
      } else if (intensity >= 40) {
        return { bg: '15', border: '30', hoverBg: '20', hoverBorder: '40' }; // Medium
      } else if (intensity >= 20) {
        return { bg: '10', border: '25', hoverBg: '15', hoverBorder: '35' }; // Low
      } else {
        return { bg: '5', border: '20', hoverBg: '10', hoverBorder: '30' };  // Very low
      }
    },

    getPerformanceBarWidth(month) {
      if (month.trades === 0) return 0;

      const maxProfit = Math.max(...this.monthlyData.map(m => Math.abs(m.netProfit)));
      return maxProfit > 0 ? Math.min(100, (Math.abs(month.netProfit) / maxProfit) * 100) : 0;
    },

    previousYear() {
      if (this.viewMode === 'single') {
        this.currentYear--;
      }
    },

    nextYear() {
      if (this.viewMode === 'single') {
        this.currentYear++;
      }
    },

    showAllYears() {
      this.viewMode = 'all';
      this.selectedYears = this.availableYears.slice(); // Select all years by default
    },

    selectYear(year) {
      if (this.viewMode === 'all') {
        const index = this.selectedYears.indexOf(year);
        if (index > -1) {
          this.selectedYears.splice(index, 1);
        } else {
          this.selectedYears.push(year);
        }
        this.selectedYears.sort((a, b) => a - b);
      } else {
        this.currentYear = year;
        this.viewMode = 'single';
      }
    },

    handleMonthClick(month) {
      // Emit event to parent component or navigate to detailed month view
      this.$emit('month-selected', { year: month.year, month: month.month });
    },

    showMonthTooltip(month) {
      if (month.trades === 0) return;
      clearTimeout(this.tooltipTimeout);
      this.activeMonthTooltip = `${month.name}-${month.year}`;
    },

    hideMonthTooltip() {
      this.tooltipTimeout = setTimeout(() => {
        this.activeMonthTooltip = null;
      }, 100);
    }
  }
}
</script>