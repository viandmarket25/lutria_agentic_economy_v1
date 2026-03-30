<template>
  <div class=" mb-10 flex flex-col m-2 h-[170px] w-full bg-theme-card/60 rounded-lg">
    <div ref="chartContainer" class="w-full h-[100px] "></div>
    <div class="absolute top-4 right-4 flex items-center gap-4 text-[11px] bg-theme-background/90 px-3 py-1.5 rounded">
      <div v-for="(color, year) in yearColors" :key="year" class="flex items-center gap-1">
        <span class="w-[12px] h-[9px] rounded-[3.8px]" :style="{ backgroundColor: color }"></span>
        <span class="text-theme-secondary">{{ year }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { createChart } from 'lightweight-charts';

export default {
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
      chart: null,
      yearColors: {
        '2021': '#2962FF',
        '2022': '#26A69A',
        '2023': '#B71C1C',
        '2024': '#6200EA'
      }
    };
  },

  mounted() {
    this.initChart();
  },

  beforeUnmount() {
    if (this.chart) {
      this.chart.remove();
    }
  },

  methods: {
    initChart() {
      this.chart = createChart(this.$refs.chartContainer, {
        height: 300,
        layout: {
          background: { type: 'solid', color: 'transparent' },
          textColor: 'rgba(209, 212, 220, 0.6)',
          fontSize: 10,
        },
        grid: {
          vertLines: { visible: false },
          horzLines: { color: 'rgba(200, 200, 200, 0.05)' },
        },
        leftPriceScale: {
          visible: true,
          borderVisible: false,
          // Format as percentage
          format: '{value}%',
        },
        rightPriceScale: {
          visible: false,
        },
        timeScale: {
          borderVisible: false,
          timeVisible: true,
          secondsVisible: false,
          tickMarkFormatter: (time) => {
            const date = new Date(time * 1000);
            return date.toLocaleString('en-US', { month: 'short' });
          },
        },
      });

      this.renderYearlyLines();
    },

    renderYearlyLines() {
      const yearlyData = this.separateTradesByYear();
      
      Object.entries(yearlyData).forEach(([year, trades]) => {
        const lineSeries = this.chart.addLineSeries({
          color: this.yearColors[year],
          lineWidth: 1.5,
          crosshairMarkerVisible: true,
          crosshairMarkerRadius: 4,
          crosshairMarkerBorderColor: this.yearColors[year],
          crosshairMarkerBackgroundColor: this.yearColors[year],
        });

        const data = this.generateYearData(trades);
        lineSeries.setData(data);
      });

      this.chart.timeScale().fitContent();
    },

    separateTradesByYear() {
      const yearlyTrades = {};
      
      this.trades.forEach(trade => {
        const year = new Date(trade.closeTime).getFullYear().toString();
        if (!yearlyTrades[year]) {
          yearlyTrades[year] = [];
        }
        yearlyTrades[year].push(trade);
      });

      return yearlyTrades;
    },

    generateYearData(trades) {
      if (!trades.length) return [];

      const year = new Date(trades[0].closeTime).getFullYear();
      let yearBalance = this.initialBalance;
      const monthlyData = new Map();

      // Initialize all months with starting balance
      for (let month = 0; month < 12; month++) {
        // Use 2020 as base year for consistent x-axis
        const date = new Date(2020, month, 1);
        monthlyData.set(date.toISOString().split('T')[0], yearBalance);
      }

      // Process trades by month
      trades.forEach(trade => {
        const tradeDate = new Date(trade.closeTime);
        const monthKey = new Date(2020, tradeDate.getMonth(), 1)
          .toISOString()
          .split('T')[0];
        
        yearBalance += trade.profit;
        monthlyData.set(monthKey, yearBalance);
        
        // Update all future months
        for (let m = tradeDate.getMonth() + 1; m < 12; m++) {
          const futureDate = new Date(2020, m, 1)
            .toISOString()
            .split('T')[0];
          monthlyData.set(futureDate, yearBalance);
        }
      });

      // Convert to array and calculate percentage change
      return Array.from(monthlyData.entries())
        .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
        .map(([date, balance]) => ({
          time: date,
          value: ((balance - this.initialBalance) / this.initialBalance) * 100
        }));
    }
  }
};
</script>
