<template>
  <div style="font-family: Nunito-Medium;" class="rounded px-2 py-3 bg-theme-primary gap-x-3 divide-x flex justify-between w-full h-[280px]">
    
    <!-- Comparison Metrics Section -->
    <div class="w-[380px] my-1 p-1 mb-2 border-theme-lux">
      <div class="text-xs font-medium text-theme-primary mb-3">Performance vs Backtest</div>
      
      <div class="py-0.5 mb-1.5 border-b border-theme-lux grid grid-cols-2 gap-1 text-[11.6px]">
        <div class="text-theme-tertiary">Live Performance</div>
        <div class="relative -top-[4px] text-[18px] text-right" :class="livePerformance >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]'">
          {{ livePerformance >= 0 ? '+' : '' }}{{ livePerformance.toFixed(2) }}%
        </div>
      </div>
      
      <div class="grid grid-cols-2 gap-1 text-[11.6px]">
        <div class="text-theme-tertiary">Expected Performance</div>
        <div class="text-right" :class="expectedPerformance >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]'">
          {{ expectedPerformance >= 0 ? '+' : '' }}{{ expectedPerformance.toFixed(2) }}%
        </div>

        <div class="text-theme-tertiary">Performance Variance</div>
        <div class="text-right" :class="performanceVariance >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]'">
          {{ performanceVariance >= 0 ? '+' : '' }}{{ performanceVariance.toFixed(2) }}%
        </div>

        <div class="text-theme-tertiary">Win Rate Diff</div>
        <div class="text-right" :class="winRateDiff >= 0 ? 'text-[#329a75]' : 'text-[#b04b48]'">
          {{ winRateDiff >= 0 ? '+' : '' }}{{ winRateDiff.toFixed(1) }}%
        </div>

        <div class="text-theme-tertiary">Accuracy Score</div>
        <div class="text-right" :class="accuracyScore >= 80 ? 'text-[#329a75]' : accuracyScore >= 60 ? 'text-theme-primary' : 'text-[#b04b48]'">
          {{ accuracyScore.toFixed(1) }}%
        </div>

        <div class="text-theme-tertiary">Risk Alignment</div>
        <div class="text-right" :class="riskAlignment >= 80 ? 'text-[#329a75]' : 'text-theme-primary'">
          {{ riskAlignment.toFixed(1) }}%
        </div>
      </div>

      <div class="mt-2 pt-2 border-t border-theme-lux">
        <div class="flex justify-between text-[11px]">
          <span class="text-theme-tertiary">Strategy Confidence</span>
          <span :class="strategyConfidence >= 80 ? 'text-[#329a75]' : strategyConfidence >= 60 ? 'text-theme-primary' : 'text-[#b04b48]'">
            {{ strategyConfidence.toFixed(1) }}%
          </span>
        </div>
        <div class="flex justify-between text-[11px] mt-0.5">
          <span class="text-theme-tertiary">Recommendation</span>
          <span :class="getRecommendationColor()">{{ getRecommendation() }}</span>
        </div>
      </div>
    </div>

    <!-- Performance Comparison Charts -->
    <div class="pt-2 border-theme-lux px-3 w-[420px] space-y-4">
      <!-- Performance Comparison -->
      <div class="space-y-2">
        <div class="mb-1">
          <div class="text-lg font-medium text-theme-primary">{{ Math.abs(performanceVariance).toFixed(1) }}% Variance</div>
        </div>
        <div class="text-xs font-medium text-theme-primary">Live vs Expected Performance</div>
        
        <!-- Performance Comparison Bar -->
        <div class="space-x-[3px] flex w-full h-2 bg-theme-primary/10 overflow-hidden">
          <div class="rounded-[2px] bg-gradient-to-r from-blue-400 to-cyan-500 transition-all duration-500" :style="`width: ${livePerformanceBar}%`"></div>
          <div class="rounded-[2px] bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500" :style="`width: ${expectedPerformanceBar}%`"></div>
        </div>
        
        <!-- Performance Legend -->
        <div class="space-x-[8px] flex justify-start text-[11px] text-theme-tertiary">
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-[1.8px]"></div>
            <span class="font-medium">Live</span>
            <span class="text-theme-secondary font-semibold">{{ livePerformance.toFixed(1) }}%</span>
          </div>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-[1.8px]"></div>
            <span class="font-medium">Expected</span>
            <span class="text-theme-secondary font-semibold">{{ expectedPerformance.toFixed(1) }}%</span>
          </div>
        </div>
      </div>

      <!-- Accuracy Metrics -->
      <div class="space-y-2">
        <div class="mb-1">
          <div class="text-lg font-medium text-theme-primary">{{ accuracyScore.toFixed(0) }}% Accurate</div>
        </div>
        <div class="text-xs font-medium text-theme-primary">Strategy Accuracy</div>
        
        <!-- Accuracy Bar -->
        <div class="space-x-[3px] flex w-full h-2 bg-theme-primary/10 overflow-hidden">
          <div class="rounded-[2px] bg-gradient-to-r from-emerald-400 to-green-500 transition-all duration-500" :style="`width: ${accuracyScore}%`"></div>
          <div class="rounded-[2px] bg-gradient-to-r from-gray-400 to-slate-500 transition-all duration-500" :style="`width: ${100 - accuracyScore}%`"></div>
        </div>
        
        <!-- Accuracy Legend -->
        <div class="space-x-[8px] flex justify-start text-[11px] text-theme-tertiary">
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-gradient-to-r from-emerald-400 to-green-500 rounded-[1.8px]"></div>
            <span class="font-medium">Accurate</span>
            <span class="text-theme-secondary font-semibold">{{ accuracyScore.toFixed(0) }}%</span>
          </div>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-gradient-to-r from-gray-400 to-slate-500 rounded-[1.8px]"></div>
            <span class="font-medium">Variance</span>
            <span class="text-theme-secondary font-semibold">{{ (100 - accuracyScore).toFixed(0) }}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Strategy Insights -->
    <div class="flex-1 my-1 p-1.5 mb-2 border-theme-lux">
      <div class="text-[10px] font-medium text-theme-primary mb-0.5">Strategy Insights</div>
      <div class="text-[24px] font-medium text-theme-primary mb-1">{{ getRecommendation() }}</div>
      
      <div class="h-[150px] overflow-y-auto space-y-2">
        <div v-for="insight in strategyInsights" :key="insight.title" 
             class="p-2 bg-theme-secondary/30 rounded text-[11px]">
          <div class="font-medium text-theme-primary mb-1">{{ insight.title }}</div>
          <div class="text-theme-secondary">{{ insight.description }}</div>
        </div>
      </div>

      <div class="mt-0.5 pt-1 border-t border-theme-lux">
        <div class="flex justify-between text-[11px]">
          <span class="text-theme-tertiary text-[11px]">{{ strategyInsights.length }} insights</span>
          <span class="text-theme-primary">Analysis Complete</span>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'CombinedAnalytics',
  props: {
    performance: {
      type: Object,
      required: true
    },
    backtestMetrics: {
      type: Object,
      required: true
    }
  },
  computed: {
    livePerformance() {
      return ((this.performance.balance - this.performance.initialBalance) / this.performance.initialBalance) * 100;
    },
    expectedPerformance() {
      // Calculate expected performance from backtest metrics
      const netProfit = this.backtestMetrics.netProfit || 0;
      const initialBalance = this.performance.initialBalance;
      return (netProfit / initialBalance) * 100;
    },
    performanceVariance() {
      return this.livePerformance - this.expectedPerformance;
    },
    winRateDiff() {
      const liveWinRate = this.calculateLiveWinRate();
      const backtestWinRate = this.backtestMetrics.winRate || 0;
      return liveWinRate - backtestWinRate;
    },
    accuracyScore() {
      const performanceAccuracy = Math.max(0, 100 - Math.abs(this.performanceVariance) * 2);
      const winRateAccuracy = Math.max(0, 100 - Math.abs(this.winRateDiff) * 2);
      return (performanceAccuracy + winRateAccuracy) / 2;
    },
    riskAlignment() {
      // Calculate how well the live performance aligns with expected risk
      const expectedDrawdown = this.backtestMetrics.maxDrawdown || 0;
      const liveDrawdown = this.calculateLiveDrawdown();
      const alignment = Math.max(0, 100 - Math.abs(liveDrawdown - expectedDrawdown) * 2);
      return alignment;
    },
    strategyConfidence() {
      return (this.accuracyScore + this.riskAlignment) / 2;
    },
    livePerformanceBar() {
      const maxPerf = Math.max(Math.abs(this.livePerformance), Math.abs(this.expectedPerformance));
      return maxPerf > 0 ? (Math.abs(this.livePerformance) / maxPerf) * 50 : 50;
    },
    expectedPerformanceBar() {
      const maxPerf = Math.max(Math.abs(this.livePerformance), Math.abs(this.expectedPerformance));
      return maxPerf > 0 ? (Math.abs(this.expectedPerformance) / maxPerf) * 50 : 50;
    },
    strategyInsights() {
      const insights = [];
      
      if (this.performanceVariance > 10) {
        insights.push({
          title: 'Outperforming Backtest',
          description: 'Live performance exceeds backtest expectations. Consider increasing position sizes.'
        });
      } else if (this.performanceVariance < -10) {
        insights.push({
          title: 'Underperforming Backtest',
          description: 'Live performance below expectations. Review market conditions and strategy parameters.'
        });
      }

      if (this.winRateDiff > 5) {
        insights.push({
          title: 'Higher Win Rate',
          description: 'Win rate exceeds backtest. Strategy may be adapting well to current market conditions.'
        });
      } else if (this.winRateDiff < -5) {
        insights.push({
          title: 'Lower Win Rate',
          description: 'Win rate below backtest. Consider adjusting entry/exit criteria or market filters.'
        });
      }

      if (this.accuracyScore >= 80) {
        insights.push({
          title: 'High Accuracy',
          description: 'Strategy performing very close to backtest predictions. Continue current approach.'
        });
      } else if (this.accuracyScore < 60) {
        insights.push({
          title: 'Low Accuracy',
          description: 'Significant deviation from backtest. Consider strategy optimization or market analysis.'
        });
      }

      return insights;
    }
  },
  methods: {
    calculateLiveWinRate() {
      const winningTrades = this.performance.trades.filter(t => t.profit > 0).length;
      const totalTrades = this.performance.trades.length;
      return totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
    },
    calculateLiveDrawdown() {
      let peak = this.performance.initialBalance;
      let maxDrawdown = 0;
      let balance = this.performance.initialBalance;

      this.performance.trades.forEach(trade => {
        balance += trade.profit;
        peak = Math.max(peak, balance);
        const drawdown = ((peak - balance) / peak) * 100;
        maxDrawdown = Math.max(maxDrawdown, drawdown);
      });

      return maxDrawdown;
    },
    getRecommendation() {
      if (this.strategyConfidence >= 80) return 'Excellent';
      if (this.strategyConfidence >= 60) return 'Good';
      if (this.strategyConfidence >= 40) return 'Fair';
      return 'Poor';
    },
    getRecommendationColor() {
      if (this.strategyConfidence >= 80) return 'text-[#329a75]';
      if (this.strategyConfidence >= 60) return 'text-theme-primary';
      return 'text-[#b04b48]';
    }
  }
};
</script>
</template>