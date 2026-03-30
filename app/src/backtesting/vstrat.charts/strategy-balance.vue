<template>
    <div class="w-full px-1 py-2">
      <div class="flex flex-col px-1 items-start justify-start">
        <div v-if="false" class="text-[12px] text-gray-700 font-semibold">
          {{ performance.balance.toLocaleString() }} USD
          <span v-if="performance.balance > performance.initialBalance" class="text-green-500">
            (+{{ (performance.balance - performance.initialBalance).toLocaleString() }})
          </span>
          <span v-if="performance.balance < performance.initialBalance" class="text-red-500">
            ({{ (performance.balance - performance.initialBalance).toLocaleString() }})
          </span>
        </div>
        <line-chart width="170px" height="30px" :discrete="false" :library="options" :dataset="{ borderWidth: 1.4, pointRadius: 0 }"
          :legend="false" :curve="false" :data="chartData" :colors="['#202020', '#bbbbbb']" />
        <div class="text-[10px] h-[20px] px-10 text-gray-500">1M ROI 0.00 USD</div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      performance: {
        type: Object,
        required: false,
      },
    },
    data() {
      return {
        lowestBalance: 0,
        chartData: [],
        options: {},
        libraryOptions: { backgroundColor: "#fdfdfd" },
        initialBalance: 1000000,
        trades: [],
      };
    },
    mounted() {
      this.trades = this.generateMockData("2023-01-01", "2023-12-31");
      this.previewStrategyBalance();
    },
    methods: {
      generateMockData(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const trades = [];
        let currentDate = new Date(start);
        while (currentDate <= end) {
          const profit = Math.floor(Math.random(100,10000) * 2000) - 10000; // Random profit/loss between -10000 and 10000
          trades.push({ date: currentDate.toISOString().split("T")[0], profit: profit });
          currentDate.setDate(currentDate.getDate() + 1);
        }
        return trades;
      },
      generateDrawdown(trades, initialBalance) {
        let runningBalance = initialBalance;
        let peakBalance = initialBalance;
        return trades.map(trade => {
          runningBalance += trade.profit;
          if (runningBalance > peakBalance) {
            peakBalance = runningBalance;
          }
          const drawdown = peakBalance - runningBalance;
          return { date: trade.date, drawdown: drawdown };
        });
      },
      generateChartData(trades, initialBalance) {
        let runningBalance = initialBalance;
        return trades.map(trade => {
          runningBalance += trade.profit;
          return { date: trade.date, balance: runningBalance };
        });
      },
      getLowestBalance(trades, initialBalance) {
        let runningBalance = initialBalance; // Start with the initial balance
        let lowestBalance = initialBalance; // Initialize the lowest balance to the starting balance
        trades.forEach((trade) => {
          runningBalance += trade.profit; // Update balance based on profit/loss
          if (runningBalance < lowestBalance) {
            lowestBalance = runningBalance; // Update lowest balance if the current balance is lower
          }
        });
        return lowestBalance; // Return the lowest balance
      },
      calculateLowestBalance(initialBalance, trades) {
        let lowestBalance = initialBalance; // Initialize the lowest balance to the starting balance
        let runningBalance = initialBalance;
        trades.forEach((trade) => {
          runningBalance += trade.profit; // Update balance based on profit/loss
          if (runningBalance < lowestBalance) {
            lowestBalance = runningBalance; // Update lowest balance if the current balance is lower
          }
        });
        return lowestBalance; // Return the lowest balance
      },
      previewStrategyBalance() {
        this.lowestBalance = this.calculateLowestBalance(this.initialBalance, this.trades);
        const balanceData = this.generateChartData(this.trades, this.initialBalance);
        const drawdownData = this.generateDrawdown(this.trades, this.initialBalance);
  
        this.chartData = [
          { name: "Balance", data: balanceData.map(item => [new Date(item.date).getTime(), item.balance]) },
       //   { name: "Drawdown", data: drawdownData.map(item => [new Date(item.date).getTime(), item.drawdown]) },
        ];
  
        this.options = {
            tooltip:false,
          yAxis: {
            title: { text: null }, // No title for Y-axis
            plotLines: [
              {
                value: this.lowestBalance, // Horizontal line at lowest balance
                color: '#FF4D4F', // Red line
                width: 2, // Line thickness
                zIndex: 5, // Ensure it's above the chart
                label: {
                  text: `Drawdown (${this.lowestBalance} USD)`, // Label
                  style: { color: '#FF4D4F', fontWeight: 'bold' },
                },
              },
            ],
          },
          series: [
            { name: "Balance", data: balanceData.map(item => [new Date(item.date).getTime(), item.balance]) },
            { name: "Drawdown", data: drawdownData.map(item => [new Date(item.date).getTime(), item.drawdown]) },
          ],
          xAxis: {
            visible: true, // Show X-axis
            type: 'datetime',
          },
       
          plugins: {
            tooltip: {
              callbacks: {
                label: function (context) {
                  return `${context.dataset.label}: ${context.parsed.y.toFixed(2)} USD`;
                },
              },
            },
          },
          scales: {
            x: {
              display: false // This hides the x-axis labels
            },
            y: {
              display: false // This hides the y-axis labels
            }
          },
        };
      },
    },
  };
  </script>
  
  <style scoped>
  .trade-performance-chart {
    border: 1px solid #e5e7eb;
  }
  
  .header h3 {
    font-family: Arial, sans-serif;
  }
  
  .footer span {
    font-size: 0.875rem;
  }
  </style>