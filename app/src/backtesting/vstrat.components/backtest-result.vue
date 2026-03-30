<template>
  <div class="  pb-[100px] h-screen  space-y-1">
    <!-- Main Backtest Results -->
    <div style="font-family: Nunito-Medium;"
      class="rounded px-0 py-1  gap-x-3 divide-x flex justify-between w-full h-[440px]">

      <!-- Key Metrics Section -->
      <div class="w-1/2 my-1 p-1 mb-2 border-theme-lux">
        <div class="text-xs font-medium text-theme-primary mb-3">Key Metrics</div>

        <div class="py-0.5 mb-1.5 border-b border-theme-lux grid grid-cols-2 gap-1 text-[11.6px]">
          <div class="text-theme-tertiary">Net Profit</div>
          <div class="relative -top-[4px] text-[18px] text-right"
            :class="getValueColor('netProfit', metrics.netProfit)">
            {{ formatValue('netProfit', metrics.netProfit) }}
          </div>
        </div>

        <div class="grid grid-cols-2 gap-1 text-[11.6px]">
          <div class="text-theme-tertiary">Total Trades</div>
          <div class="text-right text-theme-primary">{{ metrics.totalTrades || 0 }}</div>

          <div class="text-theme-tertiary">Win Rate</div>
          <div class="text-right" :class="getValueColor('winRate', metrics.winRate)">
            {{ formatValue('winRate', metrics.winRate) }}
          </div>

          <div class="text-theme-tertiary">Profit Factor</div>
          <div class="text-right" :class="getValueColor('profitFactor', metrics.profitFactor)">
            {{ formatValue('profitFactor', metrics.profitFactor) }}
          </div>

          <div class="text-theme-tertiary">Max Drawdown</div>
          <div class="text-right text-[#b04b48]">{{ formatValue('maxDrawdown', metrics.maxDrawdown) }}</div>

          <div class="text-theme-tertiary">Sharpe Ratio</div>
          <div class="text-right text-theme-primary">{{ formatValue('sharpeRatio', metrics.sharpeRatio) }}</div>

          <div class="text-theme-tertiary">Average Trade</div>
          <div class="text-right" :class="getValueColor('averageTrade', metrics.averageTrade)">
            {{ formatValue('averageTrade', metrics.averageTrade) }}
          </div>
        </div>

        <div class="mt-2 pt-2 border-t border-theme-lux">
          <div class="flex justify-between text-[11px]">
            <span class="text-theme-tertiary">Gross Profit</span>
            <span class="text-[#329a75]">{{ formatValue('grossProfit', metrics.grossProfit) }}</span>
          </div>
          <div class="flex justify-between text-[11px] mt-0.5">
            <span class="text-theme-tertiary">Gross Loss</span>
            <span class="text-[#b04b48]">{{ formatValue('grossLoss', metrics.grossLoss) }}</span>
          </div>
        </div>

        <div class="mt-2 pt-2 border-t border-theme-lux">

          <div class="flex justify-between text-[11px] mt-0.5">
            <span class="text-theme-tertiary">Exchange</span>
            <span class="text-[#b04b48]">{{ formatValue('exchange', metrics.exchange) }}</span>
          </div>
        </div>

        <!-- Win/Loss Distribution -->
        <div class=" mt-4 space-y-2">

          <div class="text-xs font-medium text-theme-primary">Trade Distribution</div>

          <!-- Multi-segment Performance Bar -->
          <div class="space-x-[3px] flex w-full h-2 bg-theme-primary/10 overflow-hidden">
            <div class="rounded-[2px] bg-gradient-to-r from-emerald-400 to-green-500 transition-all duration-500"
              :style="`width: ${winPercentage}%`"></div>
            <div class="rounded-[2px] bg-gradient-to-r from-rose-400 to-red-500 transition-all duration-500"
              :style="`width: ${lossPercentage}%`"></div>
          </div>

          <!-- Performance Legend -->
          <div class="space-x-[8px] flex justify-start text-[11px] text-theme-tertiary">
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 bg-gradient-to-r from-emerald-400 to-green-500 rounded-[1.8px]"></div>
              <span class="font-medium">Wins</span>
              <span class="text-theme-secondary font-semibold">{{ winningTrades }}</span>
            </div>
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 bg-gradient-to-r from-rose-400 to-red-500 rounded-[1.8px]"></div>
              <span class="font-medium">Losses</span>
              <span class="text-theme-secondary font-semibold">{{ losingTrades }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Metrics Section -->
      <div class="  flex-1 my-1 px-3 mb-2 border-theme-lux">

        <div class="h-[370px] overflow-y-auto space-y-[1.2px]">
          <div v-for="(value, key) in additionalMetrics" :key="key"
            class="flex items-center justify-between py-1 hover:bg-theme-lux/5 rounded transition-colors text-[11px]">
            <div class="text-theme-tertiary">{{ capitalizeFirst(formatKey(key)) }} </div>
            <div :class="getValueColor(key, value)">{{ formatValue(key, value) }}</div>
          </div>
        </div>

        <div class="mb-1">
          <div class="text-[14px] font-medium text-theme-primary">{{ winningTrades }}W / {{ losingTrades }}L</div>
        </div>

        <div class="mt-2 pt-1 border-t border-theme-lux">
          <div class="flex justify-between text-[11px]">
            <span class="text-theme-tertiary text-[11px]">{{ Object.keys(additionalMetrics).length }} additional
              metrics</span>
            <span class="text-theme-primary mr-1 ">Done ☑️</span>
          </div>
        </div>
      </div>
    </div>
    <!-- Calendar View Section -->
    <div class=" pb-[40px] my-0.5 w-full">
      <div class="bg-theme-card/60 rounded-lg p-0 h-full ">
        <!-- Calendar View Toggle -->
        <div class="flex items-center justify-end p-2  border-theme-layout">
          <div class="flex items-center gap-1 bg-theme-secondary/10 rounded-lg p-1">
            <button @click="calendarViewMode = 'monthly'" :class="[
              'px-2 py-1 text-xs rounded transition-colors font-medium',
              calendarViewMode === 'monthly'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-theme-secondary hover:text-theme-primary'
            ]">
              Monthly
            </button>
            <button @click="calendarViewMode = 'yearly'" :class="[
              'px-2 py-1 text-xs rounded transition-colors font-medium',
              calendarViewMode === 'yearly'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-theme-secondary hover:text-theme-primary'
            ]">
              Yearly
            </button>
          </div>
        </div>

        <!-- Calendar Views -->
        <calendar-view-mini v-if="calendarViewMode === 'monthly'" :trades="trades" />
        <calendar-view-yearly v-if="calendarViewMode === 'yearly'" :trades="trades"
          @month-selected="handleMonthSelected" />
      </div>
    </div>

  </div>
</template>

<script>
import { defineComponent } from 'vue';
import { Info, TrendingUp, TrendingDown } from 'lucide-vue-next';
import TimeAnalysisMini from './time-analysis-mini.vue';
import CalendarViewMini from './calendar-view-mini.vue';
import CalendarViewYearly from './calendar-view-yearly.vue';

export default defineComponent({
  name: 'BacktestResult',
  components: {
    Info,
    TrendingUp,
    TrendingDown,
    TimeAnalysisMini,
    CalendarViewMini,
    CalendarViewYearly
  },
  props: {
    trades: {
      type: Object,
      required: true
    },
    metrics: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      calendarViewMode: 'monthly', // 'monthly' or 'yearly'
      mockTrades: [
        {
          symbol: 'BTCUSD', type: 'buy', profit: 120.25, volume: 0.5,
          openTime: Date.now() - 3600000, closeTime: Date.now() - 1800000
        },
        {
          symbol: 'ETHUSD', type: 'sell', profit: -45.10, volume: 2,
          openTime: Date.now() - 7200000, closeTime: Date.now() - 3600000
        },
        {
          symbol: 'SOLUSD', type: 'buy', profit: 15.00, volume: 10,
          openTime: Date.now() - 10800000, closeTime: Date.now() - 7200000
        },
        {
          symbol: 'XRPUSD', type: 'buy', profit: 35.75, volume: 500,
          openTime: Date.now() - 14400000, closeTime: Date.now() - 10800000
        },
        {
          symbol: 'ADAUSD', type: 'sell', profit: -22.50, volume: 1000,
          openTime: Date.now() - 18000000, closeTime: Date.now() - 14400000
        }
      ]
    };
  },
  computed: {
    winningTrades() {
      return this.metrics.winningTrades || Math.floor((this.metrics.totalTrades || 0) * (this.metrics.winRate || 0) / 100);
    },
    losingTrades() {
      return (this.metrics.totalTrades || 0) - this.winningTrades;
    },
    winPercentage() {
      const total = this.metrics.totalTrades || 0;
      return total > 0 ? (this.winningTrades / total) * 100 : 0;
    },
    lossPercentage() {
      const total = this.metrics.totalTrades || 0;
      return total > 0 ? (this.losingTrades / total) * 100 : 0;
    },
    additionalMetrics() {
      const excludeKeys = ['netProfit', 'totalTrades', 'winRate', 'profitFactor', 'maxDrawdown', 'sharpeRatio', 'averageTrade', 'grossProfit', 'grossLoss', 'exchange'];
      const filtered = {};
      Object.entries(this.metrics).forEach(([key, value]) => {
        if (!excludeKeys.includes(key)) {
          filtered[key] = value;
        }
      });
      return filtered;
    }
  },
  methods: {
    handleMonthSelected(monthData) {
      // Switch to monthly view and navigate to selected month
      this.calendarViewMode = 'monthly';
      // You can emit this to parent component or handle navigation here
      this.$emit('navigate-to-month', monthData);
    },
    capitalizeFirst(str) {
      if (!str) return '';
      return str.charAt(0).toUpperCase() + str.slice(1)

    },
    formatKey(key) {
      return key
        .replace(/([A-Z])/g, ' $1')
        .trim();
    },

    formatValue(key, value) {
      if (typeof value === 'number') {
        if (key.toLowerCase().includes('rate') || key.toLowerCase().includes('percent')) {
          return `${value.toFixed(1)}%`;
        }
        if (value >= 1000000) {
          return new Intl.NumberFormat('en-US', {
            notation: 'compact',
            maximumFractionDigits: 2
          }).format(value);
        }
        return new Intl.NumberFormat('en-US', {
          maximumFractionDigits: 2
        }).format(value);
      }
      return value;
    },

    getMetricStatus(key, value) {
      if (typeof value !== 'number') return null;

      const keyLower = key.toLowerCase();
      if (keyLower.includes('profit') || keyLower.includes('return')) {
        return value >= 0
          ? {
            icon: TrendingUp,
            color: 'text-emerald-500'
          }
          : {
            icon: TrendingDown,
            color: 'text-rose-500'
          };
      }

      return {
        icon: Info,
        color: 'text-theme-primary'
      };
    },

    getValueColor(key, value) {
      if (typeof value !== 'number') return 'text-theme-primary';

      const keyLower = key.toLowerCase();
      if (keyLower.includes('profit') || keyLower.includes('return') || key === 'netProfit') {
        return value >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]';
      }
      if (keyLower.includes('rate') && key !== 'maxDrawdown') {
        return value >= 50 ? 'text-[#329a75]' : 'text-theme-primary';
      }
      if (keyLower.includes('factor')) {
        return value >= 1 ? 'text-[#329a75]' : 'text-[#b04b48]';
      }
      return 'text-theme-primary';
    }
  }
});
</script>