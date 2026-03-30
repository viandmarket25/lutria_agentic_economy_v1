<template>
    <div 
    

    :class=" theme=='dark'? 'bg-gray-900  ':' bg-[#f6f6f6] border ' "
    class=" rounded trade-activity-graph  p-3 my-2">
      <!-- Header -->
      <div  class="flex justify-between items-center mb-3">
        <h3 :class=" theme=='dark'? 'text-[#cccccc]  ':' text-gray-900 ' "
        
        class="text-sm font-semibold">Trade logs</h3>
        <select 
          v-model="selectedPeriod" 
          class="text-sm text-gray-600 border w-[110px] rounded px-2 py-1"
        >
          <option value="year">Past Year</option>
          <option value="6months">6 Months</option>
          <option value="3months">3 Months</option>
          <option value="month">Month</option>
        </select>
      </div>
  
      <!-- Graph Container -->
      <div class="graph-outer-container mt-2 py-2 overflow-x-auto">
        <div class="graph-inner-container min-w-[720px]">
          <!-- Month Labels -->
          <div class="month-labels grid grid-cols-53 mb-2">
            <div 
              v-for="month in months" 
              :key="month.key"
              :style="{ gridColumnStart: month.startCol }"
              class="text-xs text-gray-500"
            >
              {{ month.label }}
            </div>
          </div>
  
          <div class="flex">
            <!-- Day Labels -->
            <div class="day-labels grid grid-rows-7 text-xs text-gray-500 mr-2">
              <div>Mon</div>
              <div>Wed</div>
              <div>Fri</div>
              <div></div>
            </div>
  
            <!-- Contribution Grid -->
            <div class="contribution-grid">
              <div 
                v-for="(week, weekIndex) in contributionData" 
                :key="weekIndex"
                class="contribution-week"
              >
                <div 
                  v-for="(day, dayIndex) in week" 
                  :key="`${weekIndex}-${dayIndex}`"
                  class="contribution-cell"
                  :class="getContributionClass(day.count)"
                  @click="showDetails(day)"
                  :title="`${day.count} trades on ${formatDate(day.date)}`"
                ></div>
              </div>
            </div>
          </div>
  
          <!-- Legend -->
          <div class="flex items-center gap-2 mt-4 text-xs text-gray-500">
            <span>Less</span>
            <div class="flex gap-[2px]">
              <div class="w-[10px] h-[10px] bg-[#ebedf0]"></div>
              <div class="w-[10px] h-[10px] bg-[#9be9a8]"></div>
              <div class="w-[10px] h-[10px] bg-[#40c463]"></div>
              <div class="w-[10px] h-[10px] bg-[#30a14e]"></div>
              <div class="w-[10px] h-[10px] bg-[#216e39]"></div>
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
  
      <!-- Details Modal -->
      <div 
        v-if="selectedDay" 
        class="modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click.self="closeModal"
      >
        <div class="modal-content bg-white rounded shadow-lg w-3/4 max-w-md p-4">
          <h4 class="text-lg font-medium mb-2">
            {{ formatDate(selectedDay.date) }}
          </h4>
          <p class="text-sm text-gray-600 mb-4">
            {{ selectedDay.count }} trades
          </p>
          <div class="space-y-2">
            <div 
              v-for="trade in selectedDay.trades" 
              :key="trade.id"
              class="p-2 bg-gray-50 rounded"
            >
              <div class="flex justify-between">
                <span>{{ trade.pair }}</span>
                <span :class="trade.profit > 0 ? 'text-green-500' : 'text-red-500'">
                  {{ trade.profit > 0 ? '+' : '' }}{{ trade.profit }}
                </span>
              </div>
            </div>
          </div>
          <button 
            class="mt-4 px-4 py-2 bg-gray-800 text-white rounded"
            @click="closeModal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { format, subMonths, eachDayOfInterval, startOfDay, addMonths } from 'date-fns';
  
  export default {
    props: {
        trades: {
            type: Array,
            required: true
        },
        theme: {
            type: String,
            default: 'light'  
        },
    },
  
    data() {
      return {
        selectedPeriod: 'month',
        selectedDay: null
      };
    },
  
    computed: {
      contributionData() {
        const endDate = new Date();
        const startDate = this.getStartDate();
        const days = eachDayOfInterval({ start: startDate, end: endDate });
  
        const weeks = Array(53).fill().map(() =>
          Array(7).fill().map(() => ({ count: 0, trades: [], date: null }))
        );
  
        const tradeMap = {};
        this.trades.forEach(trade => {
          const dateKey = startOfDay(new Date(trade.date)).toISOString();
          if (!tradeMap[dateKey]) {
            tradeMap[dateKey] = { count: 0, trades: [] };
          }
          tradeMap[dateKey].count++;
          tradeMap[dateKey].trades.push(trade);
        });
  
        days.forEach((date, index) => {
          const week = Math.floor(index / 7);
          const dayOfWeek = date.getDay();
          const dateKey = startOfDay(date).toISOString();
  
          if (week < 53) {
            weeks[week][dayOfWeek] = {
              date,
              count: tradeMap[dateKey]?.count || 0,
              trades: tradeMap[dateKey]?.trades || []
            };
          }
        });
  
        return weeks;
      },
  
      months() {
        const endDate = new Date();
        const startDate = this.getStartDate();
        const result = [];
        let currentDate = startDate;
  
        while (currentDate <= endDate) {
          if (currentDate.getDate() <= 7) {
            const weekNum = Math.floor((currentDate - startDate) / (1000 * 60 * 60 * 24 * 7)) + 1;
            result.push({
              key: currentDate.getTime(),
              label: format(currentDate, 'MMM'),
              startCol: weekNum
            });
          }
          currentDate = addMonths(currentDate, 1);
        }
  
        return result;
      }
    },
  
    methods: {
      getStartDate() {
        const periods = {
          year: 12,
          '6months': 6,
          '3months': 3,
          month: 1
        };
        return subMonths(new Date(), periods[this.selectedPeriod]);
      },
  
      getContributionClass(count) {
        if (count === 0) return 'bg-[#ebedf0]';
        if (count <= 2) return 'bg-[#9be9a8]';
        if (count <= 5) return 'bg-[#40c463]';
        if (count <= 8) return 'bg-[#30a14e]';
        return 'bg-[#216e39]';
      },
  
      formatDate(date) {
        return format(date, 'MMMM d, yyyy');
      },
  
      showDetails(day) {
        this.selectedDay = day;
      },
  
      closeModal() {
        this.selectedDay = null;
      }
    }
  };
  </script>
  
  <style >
  .contribution-grid {
    display: grid;
    grid-template-columns: repeat(53, 1fr);
    gap: 2px;
  }
  
  .contribution-week {
    display: grid;
    grid-template-rows: repeat(7, 1fr);
    gap: 2px;
  }
  
  .contribution-cell {
    width: 12px;
    height: 12px;
    border-radius: 3.2px;
    cursor: pointer;
    transition: opacity 0.2s;
  }
  
  .contribution-cell:hover {
    opacity: 0.8;
  }
  
  .graph-outer-container::-webkit-scrollbar {
    height: 6px;
  }
  
  .graph-outer-container::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }
  
  .graph-outer-container::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
  }
  
  .modal {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .modal-content {
    animation: fadeIn 0.3s ease-in-out;
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }



  /*******/
  
  </style>