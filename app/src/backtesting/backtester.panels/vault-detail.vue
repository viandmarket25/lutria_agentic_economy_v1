<template>
  <div class="  border-theme-lux  py-0.5 gap-x-3 divide-x flex justify-between w-full h-screen  overflow-y-scroll ">

    <div class="  mb-[200px]  w-full  flex flex-col ">
      <div class=" h-[26px] border-b border-theme-layout bg-layout ml-0 flex justify-between   w-full   mt-0 ">
        <div class="  flex justify-start ">
          <div class=" min-w-[200px] trading-form  pl-0 ">
            <!-- Header with Vault Info -->
            <div class="  border-theme-layout px-3 flex items-center space-x-3 ">

              <div class=" flex-1 flex items-center justify-between ">
                <div class="  space-x-3  flex items-center ">
                  <!-- -->
                  <div class="  relative -bottom-[0px] ml-0 bg-[#e6f435] rounded-[3px] h-[18px] w-[18px] ">
                    <span v-if="VTAvatar" class="  mx-auto bg-purple-200 "
                      v-html="VTAvatar({ seed: 'vault.name' }, 'female')"></span>
                  </div>
                  <div class="flex-1">
                    <span class=" text-[12px] text-theme-primary  font-medium ">{{ currentVault.name || 'Vault Details'
                    }}</span>

                  </div>
                  <span class=" space-x-0.5 gap-x-0.5 flex text-theme-secondary text-[11px]  ">
                    <span>0xA...</span>
                    <Copy :content="'ss'" />
                  </span>
                  <Running class="-mt-[6px]" />
                </div>

                <div class=" ml-2 space-x-3  flex items-center  ">

                </div>
              </div>
            </div>



            <!-- Buy/Sell Toggle   border border-theme-lux border-b border-theme-lux  -->

            <!---

            bg-theme-secondary
            tab-active-bg-lux 
            font-semibold
            rounded-md

            -->
            <div class=" h-full flex  px-0  mb-0 max-w-[400px]">

            </div>
          </div>

        </div>
        <div class=" mr-2 text-right flex items-center gap-2">
          <div class="  border-r border-theme-lux h-[18px] flex items-center gap-0.5 px-2">

            <button @click="[]"
              class=" inline-flex items-center px-1.5 py-0.5  hover:bg-theme-secondary  text-white text-xs font-medium rounded-md transition-colors">
              <!--  v-if="!isRunning" -->
              <svg class=" hover:opacity-80 relative -top-[1px] text-blue-400 cursor-pointer  inline-flex  w-5 h-5 "
                width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M29.1827 23.4967C30.2937 22.5098 30.9999 21.326 31 20.0008C31.0001 18.6757 30.2941 17.4916 29.1834 16.5043C29.1214 16.4492 29.0594 16.3982 28.999 16.3511C28.534 15.9885 25.8693 13.9377 22.701 12.0748C19.3317 10.0937 15.729 8.52206 15.4962 8.42104L15.4636 8.40708C14.1835 7.86811 12.8504 7.84059 11.7215 8.46752C10.5922 9.09474 9.84357 10.2788 9.53601 11.7957C9.50998 11.924 9.49302 12.0458 9.48078 12.1594C9.39917 12.9166 9 16.7789 9 20.0002C9 23.2214 9.39915 27.0835 9.48077 27.8409C9.49302 27.9545 9.50999 28.0764 9.53604 28.2049C9.84363 29.7214 10.5922 30.9051 11.7214 31.5323C12.85 32.1591 14.1828 32.132 15.4628 31.5936L15.4965 31.5792C15.732 31.477 19.3331 29.9061 22.701 27.9259C25.8707 26.0622 28.5363 24.0102 28.9997 23.6488C29.0596 23.602 29.1211 23.5514 29.1827 23.4967Z"
                  fill="currentColor" />
              </svg>

            </button>


          </div>
          <span class="  text-theme-primary text-[12px]  ">
            <button
              class=" bg-theme-secondary font-medium inline-flex items-center h-4 px-1.5 text-[11px]  text-theme-primary  border-theme-lux rounded-[3px] hover:bg-theme-hover">
              USDC/sol <svg class=" ml-1 w-4 h-4" viewBox="0 0 36 36" width="36" height="36"
                xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient x1="90.737%" y1="34.776%" x2="35.509%" y2="55.415%" id="sol__a">
                    <stop stop-color="#00FFA3" offset="0%" />
                    <stop stop-color="#DC1FFF" offset="100%" />
                  </linearGradient>
                  <linearGradient x1="66.588%" y1="43.8%" x2="11.36%" y2="64.439%" id="sol__b">
                    <stop stop-color="#00FFA3" offset="0%" />
                    <stop stop-color="#DC1FFF" offset="100%" />
                  </linearGradient>
                  <linearGradient x1="78.586%" y1="39.317%" x2="23.358%" y2="59.956%" id="sol__c">
                    <stop stop-color="#00FFA3" offset="0%" />
                    <stop stop-color="#DC1FFF" offset="100%" />
                  </linearGradient>
                </defs>
                <g fill="none" fill-rule="nonzero">
                  <circle fill="#181E33" cx="18" cy="18" r="18" />
                  <path
                    d="M3.9 14.355a.785.785 0 0 1 .554-.23h19.153c.35 0 .525.423.277.67l-3.783 3.784a.785.785 0 0 1-.555.23H.393a.392.392 0 0 1-.277-.67l3.783-3.784z"
                    fill="url(#sol__a)" transform="translate(6 9)" />
                  <path
                    d="M3.9.23c.15-.146.35-.23.554-.23h19.153c.35 0 .525.422.277.67l-3.783 3.783a.785.785 0 0 1-.555.23H.393a.392.392 0 0 1-.277-.67L3.899.229z"
                    fill="url(#sol__b)" transform="translate(6 9)" />
                  <path
                    d="M20.1 7.247a.785.785 0 0 0-.554-.23H.393a.392.392 0 0 0-.277.67l3.783 3.784c.145.145.344.23.555.23h19.153c.35 0 .525-.423.277-.67l-3.783-3.784z"
                    fill="url(#sol__c)" transform="translate(6 9)" />
                </g>
              </svg>
            </button> <button
              class=" bg-theme-secondary font-medium inline-flex items-center h-4 px-1.5 text-[11px]  text-theme-primary  border-theme-lux rounded-[3px] hover:bg-theme-hover">
              {{ currentVault.symbol }}
            </button> <button
              class=" bg-theme-secondary  font-medium inline-flex items-center h-4 px-1.5 text-[11px]  text-theme-primary  border-theme-lux rounded-[3px] hover:bg-theme-hover">
              {{ currentVault.status || 'Unknown' }}
            </button> </span>


          <!--@click="showExportMenu = !showExportMenu" -->
        </div>
      </div>

      <div class=" mt-2 pb-2 h-[28px] border-b px-2 flex items-center justify-between   border-theme-lux ">
        <div class="  items-center flex -space-x-0.5  rounded-lg p-0 ">
            <!-- e84326  7bdd50 -->
          <button 
          
          v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id" 
          class="  mt-1 font-medium uppercase px-2 py-1 text-[12px]  " 
        
        
          :class="[ tab.id =='overview'?' border-l':'', activeTab === tab.id
            ? ' border-l-2  border-t border-r  border-theme-layout  text-[#e84326] font-medium'
            : '   border-t border-r  border-theme-layout text-theme-tertiary hover:text-theme-primary hover:bg-theme-secondary'
            ]">
                <span  class=" mr-1 relative -bottom-[3px]  inline-flex mx-auto  "
                      v-html="tab.icon"></span>
           {{ tab.name }}
          </button>
        </div>
        

      </div>

      <!-- Tabbed Content Area -->
      <div class="  px-0 flex-1 my-0 p-0 mb-2 border-theme-lux">


        <!-- Tab Content -->
        <div class=" px-0 " :class="activeTab === 'performance' ? 'h-auto' : 'h-auto'">
          <!-- Overview Tab - Integrated Design -->
          <div v-if="activeTab === 'overview'" class="h-full mb-[100px] overflow-y-auto">
            <div class="space-y-3 p-1 ">



              <!-- Main Performance Section -->
              <div class="bg-theme-card/20 rounded-lg p-0 ">
               
                <div v-if="isDataLoaded && currentPerformanceData && currentPerformanceData.trades">
                  <Performance :performance="currentPerformanceData" />
                </div>
                <div v-else class="flex items-center justify-center h-[300px]">
                  <div class="text-center">
                    <div class="text-theme-secondary text-sm">
                      {{ isDataLoaded ? 'No performance data available' : 'Loading performance data...' }}
                    </div>
                    <div class="text-theme-tertiary text-xs mt-1">
                      {{ isDataLoaded ? 'Check vault configuration' : 'Generating realistic trading data' }}
                    </div>
                  </div>
                </div>
              </div>

             
            </div>
          </div>

                    <!-- Performance Tab -->
          <div v-if="activeTab === 'performance'" class="h-full overflow-y-auto pb-[100px]">
            <div class="space-y-3 px-2">
              <!-- Calendar and Detailed Analytics -->
              <div class="bg-theme-card/20 rounded-lg px-0 ">
           
                <div v-if="isDataLoaded && currentPerformanceData && currentPerformanceData.trades">
                  <BacktestResult :trades="currentPerformanceData.trades" :metrics="currentMetrics" />
                </div>
                <div v-else class="flex items-center justify-center h-[200px]">
                  <div class="text-center">
                    <div class="text-theme-secondary text-sm">
                      {{ isDataLoaded ? 'No trading data available' : 'Loading trading calendar...' }}
                    </div>
                    <div class="text-theme-tertiary text-xs mt-1">
                      {{ isDataLoaded ? 'No trades to display' : 'Preparing detailed analytics' }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Additional Performance Metrics -->
              <div class=" border-t-[5px]  mx-0  border-theme-lux px-0.5  py-3 pb-4">
                <div class="text-xs font-medium text-theme-primary mb-3">Detailed Metrics</div>
                <div class="grid grid-cols-3 gap-4 text-[11px]">
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Largest Win</span>
                      <span class="text-emerald-400 font-medium">${{ currentMetrics.largestWin?.toFixed(2) || 'N/A'
                      }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Largest Loss</span>
                      <span class="text-rose-400 font-medium">${{ currentMetrics.largestLoss?.toFixed(2) || 'N/A'
                      }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Avg Win</span>
                      <span class="text-emerald-400 font-medium">${{ currentMetrics.avgWin?.toFixed(2) || 'N/A'
                      }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Avg Loss</span>
                      <span class="text-rose-400 font-medium">${{ currentMetrics.avgLoss?.toFixed(2) || 'N/A' }}</span>
                    </div>
                  </div>

                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Max Consecutive Wins</span>
                      <span class="text-theme-primary font-medium">{{ currentMetrics.maxConsecutiveWins || 'N/A'
                      }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Max Consecutive Losses</span>
                      <span class="text-theme-primary font-medium">{{ currentMetrics.maxConsecutiveLosses || 'N/A'
                      }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Avg Trade Duration</span>
                      <span class="text-theme-primary font-medium">{{ currentMetrics.avgTradeDuration || 'N/A'
                      }}h</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Profit Per Day</span>
                      <span class="text-theme-primary font-medium">${{ currentMetrics.profitPerDay?.toFixed(2) || 'N/A'
                      }}</span>
                    </div>
                  </div>

                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Total Volume</span>
                      <span class="text-theme-primary font-medium">${{ calculateTotalVolume() }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Avg Volume/Trade</span>
                      <span class="text-theme-primary font-medium">${{ calculateAvgVolume() }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Best Trading Day</span>
                      <span class="text-emerald-400 font-medium">${{ getBestTradingDay() }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-theme-tertiary">Worst Trading Day</span>
                      <span class="text-rose-400 font-medium">${{ getWorstTradingDay() }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Transactions Tab -->
          <div v-if="activeTab === 'transactions'" class="h-full">
            <VaultTransactions :vault="currentVault" />
          </div>

          <!-- Depositors Tab -->
          <div v-if="activeTab === 'depositors'" class="h-full">
            <VaultDepositors :vault="currentVault" />
          </div>

          <!-- Positions Tab -->
          <div v-if="activeTab === 'positions'" class="h-full">
            <VaultPositions :vault="currentVault" />
          </div>

          <!-- Trades Tab -->
          <div v-if="activeTab === 'trades'" class="h-full">
            <VaultTrades :vault="currentVault" />
          </div>



          <!-- Orders Tab -->
          <div v-if="activeTab === 'orders'" class="h-full">
            <VaultOrders :vault="currentVault" />
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script>
import Running from "@/backtesting/custom.components/running.vue"
import Copy from "@/backtesting/custom.components/copy.vue"

import VaultTransactions from './vault-transactions.vue'
import VaultDepositors from './vault-depositors.vue'
import VaultPositions from './vault-positions.vue'
import VaultTrades from './vault-trades.vue'
import VaultOrders from './vault-orders.vue'

// Performance components
import Performance from '@/backtesting/vault.layout.parts/overview.vue'
import BacktestResult from '@/backtesting/vault.layout.parts/backtest-result.vue'
import CalendarViewMini from '@/backtesting/vault.layout.parts/calendar-view-mini.vue'


import { createChart } from 'lightweight-charts'
import { themeStore } from "@/stores/theme.js";

export default {
  name: 'VaultDetail',
  components: {
    Running,
    Copy,
    VaultTransactions,
    VaultDepositors,
    VaultPositions,
    VaultTrades,
    VaultOrders,
    Performance,
    BacktestResult,
    CalendarViewMini
  },
  props: {
    vault: {
      type: Object,
      required: true
    },
    callback: {
      type: Function,
      required: false
    }
  },
  data() {
    return {
      chartData: [
        { time: '2024-01-01', value: 45000 },
        { time: '2024-02-01', value: 46000 },
        { time: '2024-03-01', value: 45000 },
        { time: '2024-04-01', value: 45000 },
        { time: '2024-05-01', value: 45300 },
        { time: '2024-06-01', value: 78000 },
        { time: '2024-07-01', value: 85000 },
        { time: '2024-08-01', value: 85000 },
        { time: '2024-09-01', value: 86000 },
        { time: '2024-10-01', value: 87000 },
        { time: '2024-11-01', value: 88000 },
        { time: '2024-12-01', value: 118000 }
      ],
      tooltipData: {
        visible: false,
        x: 0,
        y: 0,
        date: '',
        value: 0,
        change: 0
      },
      themeStateStore: themeStore(),
      chart: null,
      loading: false,
      selectedPeriod: '1D',
      periods: ['1H', '4H', '1D', '1W', '1M', '3M'],
      activeTab: 'overview',
      tabs: [
        { id: 'overview', name: 'Overview', 
          icon:`
         <svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625ZM7.5 15a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 7.5 15Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H8.25Z" clip-rule="evenodd" />
  <path d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
</svg>
 ` },
        { id: 'performance', name: 'Performance', 
          icon:`
          <svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up-icon lucide-trending-up"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>
          ` },
        { id: 'transactions', name: 'Transactions',  icon:`
         <svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-left-icon lucide-arrow-right-left"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg> `  },
        { id: 'depositors', name: 'Depositors',  icon:`
        <svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
</svg>
  `  },
        { id: 'positions', name: 'Positions',  icon:`
            <svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M1.5 7.125c0-1.036.84-1.875 1.875-1.875h6c1.036 0 1.875.84 1.875 1.875v3.75c0 1.036-.84 1.875-1.875 1.875h-6A1.875 1.875 0 0 1 1.5 10.875v-3.75Zm12 1.5c0-1.036.84-1.875 1.875-1.875h5.25c1.035 0 1.875.84 1.875 1.875v8.25c0 1.035-.84 1.875-1.875 1.875h-5.25a1.875 1.875 0 0 1-1.875-1.875v-8.25ZM3 16.125c0-1.036.84-1.875 1.875-1.875h5.25c1.036 0 1.875.84 1.875 1.875v2.25c0 1.035-.84 1.875-1.875 1.875h-5.25A1.875 1.875 0 0 1 3 18.375v-2.25Z" clip-rule="evenodd" />
</svg> `  },
        { id: 'trades', name: 'Trades',  icon:`
     
<svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clip-rule="evenodd" />
</svg>

 `  },
        { id: 'orders', name: 'Orders',  icon:`
         <svg class=" w-3.5 h-3.5 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M5.25 2.25a3 3 0 0 0-3 3v4.318a3 3 0 0 0 .879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 0 0 5.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3 0 0 0-2.122-.879H5.25ZM6.375 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z" clip-rule="evenodd" />
</svg>
 `  }
      ],
      vaultStats: {
        balance: 0,
        dailyPnL: 0,
        totalPnL: 0,
        roi: 0
      },
      strategyConfig: null,
      depositors: [],
      recentActivity: [],
      performanceData: null,
      metricsData: null,
      // Mock data for demonstration
      mockVault: {
        id: 'vault-demo-001',
        name: 'BTC Alpha Pro',
        strategy: 'RSI Scalper',
        symbol: 'BTCUSD',
        status: 'active',
        balance: 125450.67,
        dailyPnL: 2456.78,
        totalPnL: 15234.89,
        roi: 13.8,
        managementFee: 2.0,
        performanceFee: 20.0,
        minimumInvestment: 2,
        lockPeriod: 30,
        depositCap: 500000,
        createdAt: Date.now() - 86400000 * 45,
        description: 'Advanced RSI-based scalping strategy optimized for Bitcoin trading with dynamic risk management and automated position sizing.'
      },
      mockStrategyConfig: {
        symbol: 'BTCUSD',
        timeframe: 'M15',
        initialBalance: 10000,
        minimumVolume: 0.05,
        maxOpenTrades: 3,
        maxDrawdown: 15,
        trendTradingEnabled: true,
        advanced: {
          maxDailyDrawdown: 5,
          profitTarget: 12,
          newsDistance: 120
        }
      },
      mockDepositors: [
        {
          id: 1,
          address: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
          ens: 'trader.eth',
          amount: 45000,
          sharePercent: 35.8,
          joinDate: Date.now() - 86400000 * 20
        },
        {
          id: 2,
          address: '0x8f3CF7ad23Cd3CaDbD9735AFf958023239c6A063',
          ens: null,
          amount: 32500,
          sharePercent: 25.9,
          joinDate: Date.now() - 86400000 * 15
        },
        {
          id: 3,
          address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
          ens: 'whale.eth',
          amount: 28000,
          sharePercent: 22.3,
          joinDate: Date.now() - 86400000 * 10
        },
        {
          id: 4,
          address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
          ens: null,
          amount: 15000,
          sharePercent: 11.9,
          joinDate: Date.now() - 86400000 * 5
        },
        {
          id: 5,
          address: '0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6',
          ens: 'defi.eth',
          amount: 5000,
          sharePercent: 4.0,
          joinDate: Date.now() - 86400000 * 2
        }
      ],
      mockActivity: [
        {
          id: 1,
          type: 'deposit',
          description: 'New deposit from whale.eth',
          amount: 5000,
          timestamp: Date.now() - 3600000 * 2
        },
        {
          id: 2,
          type: 'trade',
          description: 'Profitable BTC long position closed',
          amount: 456.78,
          timestamp: Date.now() - 3600000 * 4
        },
        {
          id: 3,
          type: 'trade',
          description: 'Stop loss triggered on short position',
          amount: -234.56,
          timestamp: Date.now() - 3600000 * 6
        },
        {
          id: 4,
          type: 'deposit',
          description: 'Deposit from 0x8f3C...A063',
          amount: 2500,
          timestamp: Date.now() - 3600000 * 12
        },
        {
          id: 5,
          type: 'trade',
          description: 'RSI oversold signal - Long entry',
          amount: 789.12,
          timestamp: Date.now() - 3600000 * 18
        },
        {
          id: 6,
          type: 'withdraw',
          description: 'Partial withdrawal by trader.eth',
          amount: -1500,
          timestamp: Date.now() - 3600000 * 24
        },
        {
          id: 7,
          type: 'trade',
          description: 'Scalping profit on M15 timeframe',
          amount: 123.45,
          timestamp: Date.now() - 3600000 * 30
        },
        {
          id: 8,
          type: 'trade',
          description: 'Risk management - Position reduced',
          amount: -67.89,
          timestamp: Date.now() - 3600000 * 36
        }
      ],
      // Mock performance data for the performance components
      mockPerformanceData: null, // Will be initialized in mounted()
      isDataLoaded: false,
      // Mock metrics for backtest result
      mockMetrics: {
        netProfit: 25450.67,
        totalTrades: 156,
        winRate: 68.5,
        profitFactor: 1.85,
        maxDrawdown: 12.3,
        sharpeRatio: 1.45,
        averageTrade: 163.14,
        grossProfit: 45230.50,
        grossLoss: -19779.83,
        exchange: 'Meteora Swap.V2',
        winningTrades: 107,
        losingTrades: 49,
        largestWin: 2100.25,
        largestLoss: -450.25,
        avgWin: 423.18,
        avgLoss: -403.67,
        maxConsecutiveWins: 8,
        maxConsecutiveLosses: 3,
        avgTradeDuration: 24.5,
        profitPerDay: 847.69
      }
    }
  },
  computed: {
    // Use mock data if vault prop is not provided or incomplete
    currentVault() {
      return this.vault && Object.keys(this.vault).length > 0 ? this.vault : this.mockVault
    },
    currentStrategyConfig() {
      return this.strategyConfig || this.mockStrategyConfig
    },
    currentDepositors() {
      return this.depositors.length > 0 ? this.depositors : this.mockDepositors
    },
    currentActivity() {
      return this.recentActivity.length > 0 ? this.recentActivity : this.mockActivity
    },
    sharpeRatio() {
      // Simplified Sharpe ratio calculation
      const avgReturn = this.vaultStats.roi / 100
      const volatility = this.calculateVolatility()
      return volatility > 0 ? (avgReturn / volatility).toFixed(2) : '1.45'
    },
    maxDrawdown() {
      return this.currentStrategyConfig?.maxDrawdown || this.currentVault?.maxDrawdown || 15
    },
    winRate() {
      // Mock win rate calculation - in real app this would come from trade history
      const baseWinRate = Math.min(Math.max(50 + (this.vaultStats.roi * 2), 30), 85)
      return baseWinRate > 0 ? baseWinRate.toFixed(0) : '68'
    },
    currentPerformanceData() {
      // Use loaded performance data, vault prop data, or mock data
      const data = this.performanceData ||
        (this.vault && this.vault.performanceData) ||
        this.mockPerformanceData

      // Return null if no data is available yet (before mounted)
      return data || null
    },
    currentMetrics() {
      // Use loaded metrics data, vault prop data, or mock data
      const metrics = this.metricsData ||
        (this.vault && this.vault.metrics) ||
        this.mockMetrics

      // Return default metrics if no data is available yet
      return metrics || {
        netProfit: 0,
        totalTrades: 0,
        winRate: 0,
        profitFactor: 0,
        maxDrawdown: 0,
        sharpeRatio: 0,
        averageTrade: 0,
        grossProfit: 0,
        grossLoss: 0,
        exchange: 0,
        winningTrades: 0,
        losingTrades: 0
      }
    }
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.remove()
    }
  },
  mounted() {
    // Initialize mock performance data with generated trades
    const generatedTrades = this.generateFakeTrades(150, 90) // 150 trades over 90 days
    const totalProfit = generatedTrades.reduce((sum, trade) => sum + trade.profit, 0)
    const winningTrades = generatedTrades.filter(t => t.profit > 0)
    const losingTrades = generatedTrades.filter(t => t.profit <= 0)
    const grossProfit = winningTrades.reduce((sum, t) => sum + t.profit, 0)
    const grossLoss = losingTrades.reduce((sum, t) => sum + t.profit, 0)

    this.mockPerformanceData = {
      balance: 100000 + totalProfit,
      initialBalance: 100000,
      trades: generatedTrades
    }

    // Update mock metrics based on generated trades
    this.mockMetrics = {
      netProfit: Math.round(totalProfit * 100) / 100,
      totalTrades: generatedTrades.length,
      winRate: Math.round((winningTrades.length / generatedTrades.length) * 1000) / 10,
      profitFactor: grossLoss !== 0 ? Math.round((grossProfit / Math.abs(grossLoss)) * 100) / 100 : 0,
      maxDrawdown: 12.3, // This would need more complex calculation
      sharpeRatio: 1.45, // This would need more complex calculation
      averageTrade: Math.round((totalProfit / generatedTrades.length) * 100) / 100,
      grossProfit: Math.round(grossProfit * 100) / 100,
      grossLoss: Math.round(grossLoss * 100) / 100,
      exchange: 'Meteora Swap.V2', // Mock exchange fees
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length,
      largestWin: Math.max(...winningTrades.map(t => t.profit)),
      largestLoss: Math.min(...losingTrades.map(t => t.profit)),
      avgWin: Math.round((grossProfit / winningTrades.length) * 100) / 100,
      avgLoss: Math.round((grossLoss / losingTrades.length) * 100) / 100,
      maxConsecutiveWins: 8, // Would need more complex calculation
      maxConsecutiveLosses: 3, // Would need more complex calculation
      avgTradeDuration: 24.5, // Mock average
      profitPerDay: Math.round((totalProfit / 90) * 100) / 100
    }

    this.loadVaultData();
    this.isDataLoaded = true;

  },
  methods: {

    generateFakeTrades(count = 100, daysBack = 90) {
      const trades = []
      const symbols = ['BTCUSD', 'ETHUSD', 'SOLUSD', 'XRPUSD', 'ADAUSD', 'DOTUSD', 'LINKUSD', 'AVAXUSD']
      const now = Date.now()

      for (let i = 0; i < count; i++) {
        const daysAgo = Math.random() * daysBack
        const openTime = now - (daysAgo * 24 * 60 * 60 * 1000)
        const tradeDuration = Math.random() * 24 * 60 * 60 * 1000 // 0-24 hours
        const closeTime = openTime + tradeDuration

        // Generate realistic profit/loss with 65% win rate
        const isWin = Math.random() < 0.65
        let profit

        if (isWin) {
          // Winning trades: $10 to $2000
          profit = Math.random() * 1990 + 10
        } else {
          // Losing trades: -$5 to -$800
          profit = -(Math.random() * 795 + 5)
        }

        const symbol = symbols[Math.floor(Math.random() * symbols.length)]
        const type = Math.random() > 0.5 ? 'buy' : 'sell'
        const volume = Math.random() * 10 + 0.1

        trades.push({
          id: `trade-${i}`,
          symbol,
          type,
          profit: Math.round(profit * 100) / 100,
          volume: Math.round(volume * 100) / 100,
          openTime: Math.floor(openTime),
          closeTime: Math.floor(closeTime)
        })
      }

      // Sort by close time
      return trades.sort((a, b) => a.closeTime - b.closeTime)
    },

    initChart() {
      const textColor = this.themeStateStore.theme == 'dark' ? '#888888' : '#374151'
      const bgColor = this.themeStateStore.theme == 'dark' ? '#f1f1f1' : '#374151'
      const lineColor = this.themeStateStore.theme == 'dark' ? '#e5e5e5' : '#404040'
      const pointBorderColor = this.themeStateStore.theme == 'dark' ? '#e5e5e5' : '#9CA3AF'
      const pointBgColor = this.themeStateStore.theme == 'dark' ? '#e5e5e5' : '#9CA3AF'



      if (!this.$refs.vaultChartContainer) return

      this.chart = createChart(this.$refs.vaultChartContainer, {
        width: this.$refs.vaultChartContainer.clientWidth,
        height: 166,
        layout: {
          background: { type: 'solid', color: 'transparent' },
          textColor: textColor,
          fontSize: '10'
        },
        grid: {
          vertLines: { visible: false },
          horzLines: { visible: false },
        },
        rightPriceScale: {
          visible: true,
        },
        leftPriceScale: {
          visible: false,
        },
        timeScale: {
          visible: false,
          borderVisible: false,
          fixLeftEdge: true,
          fixRightEdge: true,
        },
        crosshair: {
          mode: 1, // Normal crosshair mode
          vertLine: {
            width: 1,
            color: lineColor,
            style: 2, // Dashed line
          },
          horzLine: {
            visible: false,
          },
        },
        handleScroll: false,
        handleScale: false,
      })

      const lineSeries = this.chart.addLineSeries({
        color: lineColor,
        lineWidth: 1.6,
        crosshairMarkerVisible: true,
        crosshairMarkerRadius: 4,
        crosshairMarkerBorderColor: '#505050',
        crosshairMarkerBackgroundColor: '#ffffff',
      })

      lineSeries.setData(this.chartData)

      // Subscribe to crosshair move for tooltip
      this.chart.subscribeCrosshairMove((param) => {
        if (param.time && param.point) {
          const data = param.seriesData.get(lineSeries)
          if (data) {
            this.updateTooltip(param, data)
          }
        } else {
          this.hideTooltip()
        }
      })

      // Handle resize
      const resizeObserver = new ResizeObserver(() => {
        if (this.chart && this.$refs.vaultChartContainer) {
          this.chart.applyOptions({
            width: this.$refs.vaultChartContainer.clientWidth,
          })
        }
      })


      document.querySelector(`#vt-chart a#tv-attr-logo`).style.display = "none"
      document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"
      resizeObserver.observe(this.$refs.vaultChartContainer)
    },


    // formatDate(dateString) {
    //   return new Date(dateString).toLocaleDateString('en-US', {
    //     year: 'numeric',
    //     month: 'short',
    //     day: 'numeric'
    //   })
    // },



    updateTooltip(param, data) {
      // Calculate previous month's value for change percentage
      const currentIndex = this.chartData.findIndex(item => item.time === param.time)
      const previousValue = currentIndex > 0 ? this.chartData[currentIndex - 1].value : data.value
      const change = ((data.value - previousValue) / previousValue) * 100

      this.tooltipData = {
        visible: true,
        x: param.point.x,
        y: param.point.y - 10,
        date: new Date(param.time).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        value: data.value,
        change: change
      }
    },
    hideTooltip() {
      this.tooltipData.visible = false
    },

    loadVaultData() {
      // Load vault statistics - use mock data if vault prop is incomplete
      this.vaultStats = {
        balance: this.currentVault.balance || 125450.67,
        dailyPnL: this.currentVault.dailyPnL || 2456.78,
        totalPnL: this.currentVault.totalPnL || 15234.89,
        roi: this.currentVault.roi || 13.8
      };

      // Load strategy configuration
      this.loadStrategyConfig();

      // Load depositors
      this.loadDepositors();

      // Load recent activity
      this.loadActivity();

      // Load performance data
      this.loadPerformanceData();

      this.initChart();
    },

    loadStrategyConfig() {
      if (this.vault && this.vault.strategyConfig) {
        this.strategyConfig = this.vault.strategyConfig;
      } else if (this.vault && this.vault.id && this.QSignal) {
        this.QSignal.retrieve('vaults/config', {
          topic: 'vaults/config',
          data: {
            vaultId: this.vault.id
          }
        }, (data) => {
          this.strategyConfig = data.data.config || this.mockStrategyConfig;
        });
      } else {
        // Use mock data
        this.strategyConfig = this.mockStrategyConfig;
      }
    },

    loadDepositors() {
      if (this.vault && this.vault.id && this.QSignal) {
        this.QSignal.retrieve('vaults/depositors', {
          topic: 'vaults/depositors',
          data: {
            vaultId: this.vault.id
          }
        }, (data) => {
          this.depositors = data.data.depositors || this.mockDepositors;
        });
      } else {
        // Use mock data
        this.depositors = this.mockDepositors;
      }
    },

    loadActivity() {
      if (this.vault && this.vault.id && this.QSignal) {
        this.QSignal.retrieve('vaults/activity', {
          topic: 'vaults/activity',
          data: {
            vaultId: this.vault.id,
            limit: 10
          }
        }, (data) => {
          this.recentActivity = data.data.activity || this.mockActivity;
        });
      } else {
        // Use mock data
        this.recentActivity = this.mockActivity;
      }
    },

    loadPerformanceData() {
      if (this.vault && this.vault.id && this.QSignal) {
        // Load performance data from API
        this.QSignal.retrieve('vaults/performance', {
          topic: 'vaults/performance',
          data: {
            vaultId: this.vault.id
          }
        }, (data) => {
          this.performanceData = data.data.performance || this.mockPerformanceData;
          this.metricsData = data.data.metrics || this.mockMetrics;
        });
      }
      // Mock data is used via computed properties if no real data is available
    },

    openAllocateFunds() {
      this.$emit('open-allocate-funds', this.currentVault);
    },

    openReturnProfit() {
      this.$emit('open-return-profit', this.currentVault);
    },

    openUpdateFees() {
      this.$emit('open-update-fees', this.currentVault);
    },

    calculateVolatility() {
      // Simplified volatility calculation
      return Math.abs(this.vaultStats.roi) / 100 * 0.5 || 0.1
    },

    getVaultAvatarGradient(strategy) {
      const gradients = {
        'MA Crossover': 'bg-gradient-to-br from-orange-500 to-yellow-600',
        'RSI Scalper': 'bg-gradient-to-br from-blue-500 to-purple-600',
        'Grid Bot': 'bg-gradient-to-br from-emerald-500 to-teal-600',
        'Momentum': 'bg-gradient-to-br from-purple-500 to-pink-600',
        'Mean Reversion': 'bg-gradient-to-br from-cyan-500 to-blue-600'
      }
      return gradients[strategy] || 'bg-gradient-to-br from-gray-500 to-gray-600'
    },

    formatCompactNumber(num) {
      if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
      } else if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K'
      }
      return num.toFixed(2)
    },

    formatNumber(num) {
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2
      }).format(num);
    },

    formatCurrency(amount) {
      const sign = amount >= 0 ? '+' : '';
      return `${sign}$${Math.abs(amount).toFixed(2)}`;
    },

    formatDate(timestamp) {
      return new Date(timestamp).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    },

    // Helper methods for performance metrics
    calculateTotalVolume() {
      if (!this.currentPerformanceData || !this.currentPerformanceData.trades) return '0'
      const total = this.currentPerformanceData.trades.reduce((sum, trade) => sum + (trade.volume || 0), 0)
      return this.formatCompactNumber(total)
    },

    calculateAvgVolume() {
      if (!this.currentPerformanceData || !this.currentPerformanceData.trades || this.currentPerformanceData.trades.length === 0) return '0'
      const total = this.currentPerformanceData.trades.reduce((sum, trade) => sum + (trade.volume || 0), 0)
      const avg = total / this.currentPerformanceData.trades.length
      return avg.toFixed(2)
    },

    getBestTradingDay() {
      if (!this.currentPerformanceData || !this.currentPerformanceData.trades) return '0'
      const dailyProfits = this.calculateDailyProfits()
      const values = Object.values(dailyProfits)
      if (values.length === 0) return '0'
      const best = Math.max(...values)
      return best.toFixed(2)
    },

    getWorstTradingDay() {
      if (!this.currentPerformanceData || !this.currentPerformanceData.trades) return '0'
      const dailyProfits = this.calculateDailyProfits()
      const values = Object.values(dailyProfits)
      if (values.length === 0) return '0'
      const worst = Math.min(...values)
      return worst.toFixed(2)
    },

    calculateDuration() {
      if (!this.currentPerformanceData || !this.currentPerformanceData.trades || this.currentPerformanceData.trades.length === 0) {
        return 'N/A'
      }

      const trades = this.currentPerformanceData.trades
      const firstTrade = new Date(trades[0].openTime)
      const lastTrade = new Date(trades[trades.length - 1].closeTime)
      const diffDays = Math.ceil((lastTrade - firstTrade) / (1000 * 60 * 60 * 24))

      if (diffDays < 30) {
        return `${diffDays} days`
      } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30)
        return `${months} month${months > 1 ? 's' : ''}`
      } else {
        const years = Math.floor(diffDays / 365)
        const remainingMonths = Math.floor((diffDays % 365) / 30)
        return `${years}y ${remainingMonths}m`
      }
    },

    calculateDailyProfits() {
      const dailyProfits = {}
      if (!this.currentPerformanceData || !this.currentPerformanceData.trades) return dailyProfits

      this.currentPerformanceData.trades.forEach(trade => {
        if (trade.closeTime) {
          const date = new Date(trade.closeTime).toDateString()
          dailyProfits[date] = (dailyProfits[date] || 0) + (trade.profit || 0)
        }
      })

      return dailyProfits
    },

    getTabDescription(tabId) {
      const descriptions = {
        overview: 'Performance charts and key metrics overview',
        performance: 'Trading calendar and detailed analytics',
        transactions: 'All vault transactions and transfers',
        depositors: 'Vault participants and their allocations',
        positions: 'Current and historical trading positions',
        trades: 'Completed trade history with P&L',
        orders: 'Order management and execution status'
      }
      return descriptions[tabId] || ''
    }
  }
}
</script>