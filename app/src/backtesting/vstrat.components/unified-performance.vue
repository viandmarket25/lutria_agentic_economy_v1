<template>
  <div class="space-y-3 w-full">
    <!-- Performance Overview -->
    <div v-if="performance" class="w-full">
      <div class="text-sm font-medium text-theme-primary mb-2 px-1">Performance Analysis</div>
      <performance-chart :performance="performance" />
    </div>

    <!-- Market Sessions Analysis -->
    <div v-if="performance && performance.trades && performance.trades.length > 0" class="w-full">
      <div class="text-sm font-medium text-theme-primary mb-2 px-1">Market Sessions Performance</div>
      <performance-details 
        :trades="performance.trades"
        :initial-balance="performance.initialBalance"
        class="px-0"
      />
    </div>

    <!-- Backtest Results -->
    <div v-if="backtestMetrics" class="w-full">
      <div class="text-sm font-medium text-theme-primary mb-2 px-1">Backtest Results</div>
      <backtest-result :metrics="backtestMetrics" />
    </div>

    <!-- Time Analysis -->
    <div v-if="performance && performance.trades && performance.trades.length > 0" class="w-full">
      <div class="text-sm font-medium text-theme-primary mb-2 px-1">Time Distribution Analysis</div>
      <time-analysis :trades="performance.trades" />
    </div>

    <!-- Calendar View -->
    <div v-if="performance && performance.trades && performance.trades.length > 0" class="w-full">
      <div class="text-sm font-medium text-theme-primary mb-2 px-1">Calendar Trade View</div>
      <calendar-view :trades="performance.trades" />
    </div>

    <!-- Combined Analytics -->
    <div v-if="performance && backtestMetrics" class="w-full">
      <div class="text-sm font-medium text-theme-primary mb-2 px-1">Combined Analytics</div>
      <combined-analytics 
        :performance="performance" 
        :backtest-metrics="backtestMetrics" 
      />
    </div>
  </div>
</template>

<script>
import PerformanceChart from '@/backtesting/vstrat.charts/performance.vue';
import BacktestResult from './backtest-result.vue';
import CombinedAnalytics from './combined-analytics.vue';
import PerformanceDetails from '@/backtesting/vstrat.charts/performance-details.vue';
import TimeAnalysis from '@/backtesting/vstrat.charts/time-analysis.vue';
import CalendarView from '@/backtesting/vstrat.charts/calendar-view.vue';

export default {
  name: 'UnifiedPerformance',
  components: {
    PerformanceChart,
    BacktestResult,
    CombinedAnalytics,
    PerformanceDetails,
    TimeAnalysis,
    CalendarView
  },
  props: {
    performance: {
      type: Object,
      required: false,
      default: null
    },
    backtestMetrics: {
      type: Object,
      required: false,
      default: null
    }
  }
};
</script>
</template>