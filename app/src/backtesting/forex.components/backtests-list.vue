<template>
  <div class="p-1  pl-[1px] z-10 overflow-y-scroll h-[700px]  ">
    <div v-if="backtests.length === 0" class="opacity-80 my-10 flex justify-center min-h-[60px]">
      <span class="flex flex-col justify-center items-center">
        <svg class=" w-7 h-7 " t="1736854845930" viewBox="0 0 1024 1024" version="1.1"
          xmlns="http://www.w3.org/2000/svg" p-id="1188" width="200" height="200">
          <path
            d="M832 810.65984h-106.65984v-302.8992a2.8672 2.8672 0 0 0-5.61152-0.83968 128.04096 128.04096 0 0 1-129.26976 90.23488 132.87424 132.87424 0 0 1-121.11872-135.0656v-35.4304A298.65984 298.65984 0 0 0 170.65984 725.34016V768a170.65984 170.65984 0 0 0 170.68032 170.65984h152.69888a42.45504 42.45504 0 0 1-24.69888-38.4v-46.91968h85.31968v46.91968a42.45504 42.45504 0 0 1-24.69888 38.4h134.7584a42.45504 42.45504 0 0 1-24.71936-38.4v-46.91968h85.34016v46.91968a42.45504 42.45504 0 0 1-24.71936 38.4h131.3792a64 64 0 0 0 0-128zM554.65984 170.65984l-128 85.34016V94.16704a21.34016 21.34016 0 0 1 36.43392-15.07328l91.56608 91.56608zM640 170.65984L768 256V94.16704a21.34016 21.34016 0 0 0-36.41344-15.07328L640 170.65984z"
            fill="#636363" p-id="1189"></path>
          <path
            d="M725.34016 170.65984H426.65984v128a170.65984 170.65984 0 1 0 341.34016 0v-128h-42.65984z m-202.67008 149.34016a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z m159.98976 0a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z"
            fill="#636363" p-id="1190"></path>
        </svg>
        <span class="opacity-40 mt-3 text-[10.5px] text-theme-secondary">No backtests found</span>

      </span>
    </div>
    <div v-if="backtests.length >0 && showList"  class=" px-1.5 flex-1 h-full">
      <div v-for="test in backtests" :key="test.id"
        class="group flex z-40 cursor-pointer border-theme-lux gap-x-1.5 mb-1 ">
        <!-- Icon text-theme-tertiary  -->
        <div v-if="false"
          class="relative last:after:hidden after:absolute after:top-5 after:bottom-0 after:start-2.5 after:bg-theme-secondary after:w-[1px] after:-translate-x-[0.5px] after:bg-gray-200/30 dark:after:bg-neutral-700/50">

          <svg class="text-green-500 shrink-0 w-5 h-5 mt-0 ml-0" width="40" height="40" viewBox="0 0 40 40"
            fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 9C9.23858 9 7 11.2386 7 14V26C7 28.7614 9.23858 31 12 31H28C30.7614 31 33 28.7614 33 26V19C33 16.2386 30.7614 14 28 14H21.6986C20.996 14 20.345 13.6314 19.9836 13.029L18.7314 10.942C18.0085 9.7372 16.7065 9 15.3014 9H12Z"
              fill="currentColor" />
          </svg>

        </div>
        <!-- Right Content -->
        <div class="grow ml-1 pt-0.5 pb-4 relative">
          <h3 class="z-30 flex items-center gap-x-1.5 text-[12px] font-medium text-theme-tertiary">
            #{{ test.id }}
            <span v-if="false" class="text-[10.5px] text-gray-500 dark:text-neutral-500 font-normal ml-1">
              {{ formatDate(test.startDate) }} - {{ formatDate(test.endDate) }}
            </span>

            <span class="text-[10.5px] text-theme-primary dark:text-neutral-500 font-medium ml-1">
              {{ test.symbol }}
            </span>

            <span v-if="test.createdAt" class="ml-2 text-[10px] text-gray-400">{{ timeAgo(test.createdAt) }}</span>
          </h3>
          <div class="flex flex-wrap gap-x-1.5 gap-y-1 mt-1 text-[11px] text-theme-secondary">
            <span>
              WR:
              <span :class="getScoreClass(test.winRatio, 50, 70)">
                {{ test.winRatio }}%
              </span>
            </span>
            <span>
              ROI:
              <span :class="getScoreClass(test.roi, 0, 10)">
                {{ test.roi }}%
              </span>
            </span>
            <span>
              DD:
              <span :class="getScoreClass(-test.maxDD, -5, -15, true)">
                {{ test.maxDD }}%
              </span>
            </span>
            <span>
              Balance:
              <span>{{ test.balance }}</span>
            </span>
            <span>TF: <span>{{ test.timeframe }}</span></span>
          </div>
          <!-- Hover options button -->
          <span v-if="false"
            class="z-50 absolute -right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-3 py-1 rounded-md bg-theme-primary/10 hover:bg-theme-primary/20 text-[11px] text-theme-primary">
            <button @click="viewResults(test)">View</button>
            <button @click="deleteTest(test.id)" class="text-red-500 ml-2">Delete</button>
          </span>
        </div>
      </div>
    </div>
    <div class=" h-[200px] w-full "></div>
   
  </div>
</template>

<script>

import { algoStore } from "@/stores/algo.js";
export default {
  name: 'BacktestsList',
  props: {
    theme: {
      type: String,
      default: 'dark'
    },
    algoId: {
      type: String,
      required: false
    },
    // backtestList: {
    //   type: Array,
    //   default: () => []
    // }
  },
  async mounted() {
    // If backtestList is passed as a prop, use it

    console.time('xl')
    // await new Promise( async ( resolve ) => {
    //   this.StoreSignal.feedback('retrieve/algo/backtestList', {
    //     topic: 'retrieve/algo/backtestList',
    //     data: {
    //       text: '',
    //       algoId: this.algoId,
    //     },
    //   }, (data) => {
    //     // data.backtests
    //     this.backtestList = [ ...data.backtestList ]; // || [];
    //     //console.log('backtestList: ', this.backtestList)
    //     resolve(0);
    //   })
    // })

    this.backtestList = [ ... await this.algoStateStore.getBacktestList(this.algoId) ];; 
    console.log('backtestList: ', this.backtestList, typeof this.backtestList, this.backtestList.length )


    console.time('sort')
    if (this.backtestList.length > 0) {
      this.backtests = this.backtestList.map((backtest) => {
        return {
          ...backtest.statement,
          //  createdAt: backtest.createdAt || backtest.created_at // <-- ensure createdAt is present
        }
      }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      //this.backtests.reverse();
      this.showList = true;
      this.$forceUpdate(); // Force update to ensure reactivity
    }
    console.timeEnd('sort')

    console.timeEnd('xl')
  },
  watch: {
    // backtestList: {
    //   handler(newList) {
    //     this.backtests = newList.map((backtest) => {
    //       return {
    //         ...backtest.statement,
    //       //  createdAt: backtest.createdAt || backtest.created_at // <-- ensure createdAt is present
    //       }
    //     }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    //   },
    //   deep: true,
    //   immediate: false
    // }
  },
  data() {
    return {
      algoStateStore: algoStore(),
      showList: false,
      backtestList: [],
      backtests: [
        // {
        //   id: 1,
        //   type: "Backtest",
        //   date: '2024-01-15T10:30:00',
        //   version_number: 1,
        //   strategy_id: 101,
        //   change_description: 'Moving Average Cross Strategy',
        //   roi: 12.5,
        //   maxDD: 8.3,
        //   symbol: 'EURUSD',
        //   timeframe: 'H1',
        //   margin: 20,
        //   startDate: '2023-01-01T00:00:00',
        //   endDate: '2023-12-31T23:59:59',
        //   annualROI: 15.2,
        //   tim: 65,
        //   winRatio: 58,
        //   balance: 11250 // <-- added balance
        // }
      ]
    }
  },
  methods: {
    formatDate(timestamp) {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(new Date(timestamp))
    },
    timeAgo(date) {
      const now = new Date();
      const then = new Date(date);
      const seconds = Math.floor((now - then) / 1000);
      if (seconds < 60) return 'just now';
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
      const days = Math.floor(hours / 24);
      if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`;
      const months = Math.floor(days / 30);
      if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
      const years = Math.floor(months / 12);
      return `${years} year${years > 1 ? 's' : ''} ago`;
    },
    viewResults(test) {
      this.$emit('view-results', test)
    },
    deleteTest(id) {
      if (confirm('Are you sure you want to delete this backtest?')) {
        this.backtests = this.backtests.filter(test => test.id !== id)
      }
    },
    getScoreClass(value, good, great, invert = false) {
      // invert: for metrics where lower is better (like drawdown)
      if (invert) {
        if (value >= good) return 'text-green-500 '
        if (value >= great) return 'text-yellow-500 '
        return 'text-red-500 '
      } else {
        if (value > great) return 'text-green-500 '
        if (value > good) return 'text-yellow-500 '
        return 'text-red-500 font-semibold'
      }
    }
  }
}
</script>

<style scoped>
.tabular-nums {
  font-variant-numeric: tabular-nums;
}

/* Add hover effect for group */
.group:hover {
  opacity: 0.85;
  background: rgba(120, 120, 120, 0.04);
}

/* Custom scrollbar styles for both light and dark themes */
.p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\] {
  scrollbar-width: thin;
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
}

/* Default (light theme) */
.p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\] {
  --scrollbar-thumb: #bbb;
  --scrollbar-track: #f4f4f4;
}

.p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\]::-webkit-scrollbar {
  width: 6px;
  background: var(--scrollbar-track);
  border-radius: 6px;
}

.p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\]::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: 6px;
}

.p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\]::-webkit-scrollbar-thumb:hover {
  background: #888;
}

/* Dark theme support */
:root.dark .p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\] {
  --scrollbar-thumb: #444;
  --scrollbar-track: #23272e;
}

:root.dark .p-1.pl-\[1px\].z-10.overflow-y-scroll.h-\[800px\]::-webkit-scrollbar-thumb:hover {
  background: #666;
}
</style>
