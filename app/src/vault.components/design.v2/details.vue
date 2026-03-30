<template>
  <!-- bg-columns -->
  <div class=" px-0.5  rounded-box pb-10  lg:rounded-box    border-theme-layout  min-h-[300px] ">

    <!-- Header with Navigation Tabs and Actions 
     
    border-b-2 
    border-b-[3px]

    -->


    <div class=" py-0.5 px-1 lg:px-0 border-theme-layout mb-1 lg:mb-2">
      <div class="flex justify-between items-center">

        <div class=" mt-1 border-theme-layout  pl-0  rounded flex items-center justify-between">
          <div
            class=" rounded-lg mb-2 border  border-theme-layout px-1 py-0 h-[33px] text-theme-tertiary flex items-center space-x-0.5   ">
            <button v-for="tab in tabs" :key="tab" @click="activeTab = tab" :class="[
              '  rounded py-1 px-3   font-medium text-[11px]',
              activeTab === tab
                ? ' bg-theme-tertiary  font-semibold border-theme-layout text-theme-primary '
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]">
              {{ tab }}
            </button>
          </div>
        </div>

        <!-- Balance and Action Buttons -->
        <div class="  flex items-center lg:gap-4 ">
          <div class="text-right flex items-center space-x-1 text-theme-primary ">
            <div class=" relative text-[11px] "></div>
            <div class=" h-[30px]   px-4 w-full    border-theme-layout transition-all duration-300 ">
              <div
                class="  flex justify-between items-center w-full   border-theme-layout py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                <span
                  class=" hover:text-neutral-300  cursor-pointer mb-1 py-1 mr-3  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                  <div class="flex lg:mb-0.5 px-0">
                    <div
                      class="relative -bottom-[1px] h-[22px] flex items-center mr-2 border-theme-layout px-0 sm:px-0 px-0 lg:px-0">
                      <div class="flex lg:flex lg:justify-between lg:items-center">
                        <div class="text-right flex items-center space-x-1 text-theme-primary">
                          <span class=" flex bg-columns mr-1 border rounded-md  px-1">
                            <svg class=" relative -bottom-[0.8px] mr-1 w-4 h-4 text-theme-tertiary " width="40"
                              height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M26 17H33.9965C33.9999 17.4812 34 18.0115 34 18.6V21.4C34 21.4028 34 21.4055 34 21.4083C34 21.608 34.0004 21.8011 34.0008 21.9878C34.0015 22.348 34.0022 22.6845 34 23H26C24.3431 23 23 21.6569 23 20C23 18.3431 24.3431 17 26 17ZM27 19H26C25.4477 19 25 19.4477 25 20C25 20.5523 25.4477 21 26 21H27C27.5523 21 28 20.5523 28 20C28 19.4477 27.5523 19 27 19Z"
                                fill="currentColor" />
                              <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M27.4222 8.08507C28.4846 8.17186 29.3717 8.35217 30.1779 8.76295C31.4951 9.43407 32.5659 10.5049 33.237 11.8221C33.6478 12.6283 33.8281 13.5154 33.9149 14.5778C33.9261 14.7141 33.9358 14.8548 33.9442 15H31.9965H26C23.2386 15 21 17.2386 21 20C21 22.7614 23.2386 25 26 25H31H32H33.9442C33.9358 25.1452 33.9261 25.2859 33.9149 25.4222C33.8281 26.4846 33.6478 27.3717 33.237 28.1779C32.5659 29.4951 31.4951 30.5659 30.1779 31.237C29.3717 31.6478 28.4846 31.8281 27.4222 31.9149C26.3809 32 25.087 32 23.4444 32H17.5731C15.914 32 14.3772 32 13.094 31.9161C11.8387 31.8341 10.6633 31.6657 9.82207 31.237C8.50493 30.5659 7.43407 29.4951 6.76295 28.1779C6.35217 27.3717 6.17186 26.4846 6.08507 25.4222C5.99999 24.3809 5.99999 23.087 6 21.4444V18.5556C5.99999 16.913 5.99999 15.6191 6.08507 14.5778C6.17186 13.5154 6.35217 12.6283 6.76295 11.8221C7.43407 10.5049 8.50493 9.43407 9.82207 8.76295C10.6633 8.33432 11.8387 8.16593 13.094 8.08388C14.3771 8 15.914 8 17.5731 8L23.4444 8C25.087 7.99999 26.3809 7.99999 27.4222 8.08507ZM12 13H18C18.5523 13 19 13.4477 19 14C19 14.5523 18.5523 15 18 15H12C11.4477 15 11 14.5523 11 14C11 13.4477 11.4477 13 12 13Z"
                                fill="currentColor" />
                            </svg>
                            <span class="flex text-[12px] lg:text-[12px] font-bold text-gray-800 dark:text-neutral-200">
                              7,890
                              <span class="opacity-60 ml-0.5 inline-flex font-medium text-theme-tertiary">
                                .03
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div> [DEPOSIT]
                </span>
              </div>
            </div>


          </div>
          <span class=" hover:opacity-80 cursor-pointer p-0 border-theme-layout rounded flex inline-flex ml-1 ">

            <svg class=" w-4 h-4 inline-flex " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="currentColor">
              <path
                d="M9.97.97a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1-1.06 1.06l-1.72-1.72v3.44h-1.5V3.31L8.03 5.03a.75.75 0 0 1-1.06-1.06l3-3ZM9.75 6.75v6a.75.75 0 0 0 1.5 0v-6h3a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3h3Z" />
              <path
                d="M7.151 21.75a2.999 2.999 0 0 0 2.599 1.5h7.5a3 3 0 0 0 3-3v-7.5c0-1.11-.603-2.08-1.5-2.599v7.099a4.5 4.5 0 0 1-4.5 4.5H7.151Z" />
            </svg>

          </span>
        </div>
      </div>
    </div>

    <!-- Tab Content -->
    <div class=" min-h-[500px]   w-full  text-theme-secondary px-0 lg:px-0 lg:mt-1 ">

      <Info v-if="activeTab === 'About'" :selectedVault="selectedVault" />
      <!-- About Tab -->
      <div v-if="activeTab === 'About'"
        class="  lg:pb-[80px] grid grid-cols-1 lg:grid-cols-1 gap-y-[20px] lg:gap-[20px]">

        <!-- Left Column -->
        <div class=" px-1.5 pb-6 lg:block order-1 lg:order-0 md:order-0 space-y-2">
          <!-- Description Section -->
          <div class=" px-1 lg:px-0 ">
            <span class="text-[13px]  text-theme-tertiary mb-3">Description</span>
            <p class=" my-1 lg:min-h-[60px] text-theme-secondary text-[12px] leading-relaxed mb-4">
              {{ vault.description }}
            </p>
          </div>


        </div>

      </div>


      <div v-if="activeTab === 'Trades'" class="lg:pb-[20px]">

        <Trades :trades="trades" @trade-selected="() => {
        }" @refresh-trades="() => {
        }" />
      </div>

      <div v-if="activeTab === 'Positions'" class="lg:pb-[20px]">
        <Positions :positions="positions" @position-selected="() => {
        }" @refresh-positions="() => {

        }" />
      </div>



    </div>


  </div>
</template>

<script>

import Info from "./info.vue"
import { themeStore } from "@/stores/theme.js"
import Depositor from './depositor.vue'
import Transactions from './transactions.vue'
import Positions from "./positions.vue"
import Trades from "./trades.vue"
import Analysis from "./analysis.vue"
export default {
  name: 'Details',
  components: {

    Analysis,
    Trades,
    Positions,
    Info,
    Depositor,
    Transactions
  },
  watch: {

  },
  props: {
    selectedVault: {
      type: Object,
      required: false,
    },
    vaultId: {
      type: String,
      required: true
    }
  },
  data() {
    return {

      symbolIcons: {
        btc: ``
      },
      themeStateStore: themeStore(),
      activeTab: 'About',
      tabs: ['About', 'Positions', 'Trades'],




      vault: {
        description: `Quantum BTC Trading Strategy: Precision in Volatility

        Harness Market Momentum with Data-Driven Bitcoin Trading

        Our proprietary Bitcoin trading strategy combines quantitative analysis with market sentiment indicators to identify high-probability entry and exit points in the crypto markets. By leveraging algorithmic pattern recognition and real-time volatility metrics, we've developed a systematic approach to capitalize on Bitcoin's price movements while implementing rigorous risk management protocols.`,
        weeklyAPY: 10.04,
        netAPY: 12.30,
        monthlyAPY: 12.30,
        inceptionAPY: 8.37,
        fees: {
          deposit: 0,
          management: 1.2,
          performance: 15
        },
        userBalance: 0
      },
      positions: [
        {
          id: "pos_7f3a2b1c9e8d",
          tokenSymbol: "SOL",
          status: "active",
          side: "buy",
          size: 12500.50,
          entryPrice: 142.30,
          currentPrice: 156.75,
          pnl: 10.15,
          leverage: 3.5
        },
        {
          id: "pos_8d4e5f6a7b2c",
          tokenSymbol: "ETH",
          status: "active",
          side: "buy",
          size: 8500.00,
          entryPrice: 2850.20,
          currentPrice: 2720.80,
          pnl: -4.54,
          leverage: 2.0
        },
        {
          id: "pos_3c2b1a9f8e7d",
          tokenSymbol: "BTC",
          status: "closed",
          side: "buy",
          size: 25000.75,
          entryPrice: 42500.00,
          currentPrice: 43875.50,
          pnl: 3.24,
          leverage: 5.0
        },
        {
          id: "pos_6a5b4c3d2e1f",
          tokenSymbol: "AVAX",
          status: "liquidated",
          side: "buy",
          size: 3200.00,
          entryPrice: 35.20,
          currentPrice: 28.10,
          pnl: -20.17,
          leverage: 8.0
        },
        {
          id: "pos_9e8f7a6b5c4d",
          tokenSymbol: "MATIC",
          status: "active",
          side: "buy",
          size: 1500.25,
          entryPrice: 0.85,
          currentPrice: 1.12,
          pnl: 31.76,
          leverage: 4.2
        },
        {
          id: "pos_1f2e3d4c5b6a",
          tokenSymbol: "ARB",
          status: "active",
          side: "buy",
          size: 4200.80,
          entryPrice: 1.45,
          currentPrice: 1.38,
          pnl: -4.83,
          leverage: 3.0
        },
        {
          id: "pos_7b6c5d4e3f2a",
          tokenSymbol: "SOL",
          status: "closed",
          side: "sell",
          size: 7500.00,
          entryPrice: 120.50,
          currentPrice: 135.20,
          pnl: 12.20,
          leverage: 2.8
        },
        {
          id: "pos_4d3c2b1a9f8e",
          tokenSymbol: "ETH",
          status: "active",
          side: "sell",
          size: 12000.00,
          entryPrice: 2650.75,
          currentPrice: 2890.30,
          pnl: 9.03,
          leverage: 6.5
        },
        {
          id: "pos_8a9b0c1d2e3f",
          tokenSymbol: "BNB",
          status: "active",
          side: "sell",
          size: 6800.50,
          entryPrice: 320.40,
          currentPrice: 305.20,
          pnl: -4.74,
          leverage: 2.5
        },
        {
          id: "pos_2e3f4a5b6c7d",
          tokenSymbol: "OP",
          status: "liquidated",
          side: "buy",
          size: 2800.00,
          entryPrice: 2.85,
          currentPrice: 2.15,
          pnl: -24.56,
          leverage: 10.0
        },
        {
          id: "pos_5c6d7e8f9a0b",
          tokenSymbol: "ADA",
          status: "active",
          side: "buy",
          size: 1800.75,
          entryPrice: 0.48,
          currentPrice: 0.52,
          pnl: 8.33,
          leverage: 3.2
        },
        {
          id: "pos_0b1a2c3d4e5f",
          tokenSymbol: "DOT",
          status: "closed",
          side: "sell",
          size: 5200.00,
          entryPrice: 6.80,
          currentPrice: 7.25,
          pnl: 6.62,
          leverage: 4.0
        },
        {
          id: "pos_6f7e8d9c0b1a",
          tokenSymbol: "LINK",
          status: "active",
          side: "buy",
          size: 8900.25,
          entryPrice: 14.20,
          currentPrice: 16.85,
          pnl: 18.66,
          leverage: 5.5
        },
        {
          id: "pos_3a4b5c6d7e8f",
          tokenSymbol: "XRP",
          status: "active",
          side: "sell",
          size: 3200.50,
          entryPrice: 0.62,
          currentPrice: 0.58,
          pnl: -6.45,
          leverage: 2.2
        },
        {
          id: "pos_9c0d1e2f3a4b",
          tokenSymbol: "DOGE",
          status: "liquidated",
          side: "buy",
          size: 1500.00,
          entryPrice: 0.12,
          currentPrice: 0.08,
          pnl: -33.33,
          leverage: 12.0
        },
        {
          id: "pos_4e5f6a7b8c9d",
          tokenSymbol: "LTC",
          status: "active",
          side: "sell",
          size: 4200.75,
          entryPrice: 85.60,
          currentPrice: 92.40,
          pnl: 7.94,
          leverage: 3.8
        },
        {
          id: "pos_1a2b3c4d5e6f",
          tokenSymbol: "UNI",
          status: "closed",
          side: "buy",
          size: 5800.00,
          entryPrice: 6.25,
          currentPrice: 5.90,
          pnl: -5.60,
          leverage: 4.5
        },
        {
          id: "pos_7c8d9e0f1a2b",
          tokenSymbol: "ATOM",
          status: "active",
          side: "buy",
          size: 3600.25,
          entryPrice: 10.45,
          currentPrice: 11.80,
          pnl: 12.92,
          leverage: 3.0
        },
        {
          id: "pos_2b3c4d5e6f7a",
          tokenSymbol: "FIL",
          status: "active",
          side: "sell",
          size: 2400.50,
          entryPrice: 5.20,
          currentPrice: 4.75,
          pnl: -8.65,
          leverage: 2.8
        },
        {
          id: "pos_8e9f0a1b2c3d",
          tokenSymbol: "NEAR",
          status: "liquidated",
          side: "buy",
          size: 1900.00,
          entryPrice: 3.80,
          currentPrice: 2.95,
          pnl: -22.37,
          leverage: 7.5
        }
      ],

      trades: [
        {
          id: "trade_7a3b4c5d6e8f",
          pair: "SOL",
          side: "buy",
          size: 15.5,
          price: 156.75,
          fee: 0.0243,
          pnl: 45.20,
          status: "filled",
          timestamp: "2024-01-15T09:23:45Z"
        },
        {
          id: "trade_9b8c7d6e5f4a",
          pair: "ETH",
          side: "sell",
          size: 0.85,
          price: 2720.80,
          fee: 1.1563,
          pnl: -32.15,
          status: "filled",
          timestamp: "2024-01-15T09:15:22Z"
        },
        {
          id: "trade_2c3d4e5f6a7b",
          pair: "BTC",
          side: "buy",
          size: 0.25,
          price: 43875.50,
          fee: 5.4844,
          pnl: 125.75,
          status: "partial",
          timestamp: "2024-01-15T08:45:33Z"
        },
        {
          id: "trade_5d6e7f8a9b0c",
          pair: "AVAX",
          side: "sell",
          size: 85.0,
          price: 28.10,
          fee: 1.1935,
          pnl: -156.40,
          status: "filled",
          timestamp: "2024-01-15T08:30:17Z"
        },
        {
          id: "trade_4d5e6f7a8b9c",
          pair: "LTC",
          side: "sell",
          size: 12.5,
          price: 92.40,
          fee: 0.5775,
          pnl: 18.25,
          status: "filled",
          timestamp: "2024-01-15T05:55:33Z"
        },
        {
          id: "trade_1e2f3a4b5c6d",
          pair: "UNI",
          side: "buy",
          size: 60.0,
          price: 5.90,
          fee: 0.1770,
          pnl: -21.00,
          status: "filled",
          timestamp: "2024-01-15T05:40:18Z"
        }
      ],
      tradesx: [
        {
          id: 1,
          date: '2024-08-25',
          type: 'Buy',
          token: { symbol: 'DOLA', logo: 'https://img.daisyui.com/images/profile/demo/2@94.webp' },
          amount: 50000,
          price: 1.0012,
          total: 50060
        },
        {
          id: 2,
          date: '2024-08-24',
          type: 'Sell',
          token: { symbol: 'USR', logo: 'https://img.daisyui.com/images/profile/demo/3@94.webp' },
          amount: 25000,
          price: 0.9987,
          total: 24967
        }
      ],
      depositors: [
        {
          id: 1,
          address: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C87',
          ens: 'alice.eth',
          depositAmount: 150000,
          sharePercent: 15.2,
          joinDate: '2024-06-15',
          currentValue: 168750,
          pnl: 12.5
        },
        {
          id: 2,
          address: '0x8ba1f109551bD432803012645Hac136c22C501e5',
          ens: null,
          depositAmount: 89400,
          sharePercent: 9.1,
          joinDate: '2024-07-20',
          currentValue: 89400,
          pnl: 0.0
        },
        {
          id: 3,
          address: '0x1234567890abcdef1234567890abcdef12345678',
          ens: 'bob.eth',
          depositAmount: 75000,
          sharePercent: 7.6,
          joinDate: '2024-05-10',
          currentValue: 82500,
          pnl: 10.0
        },
        {
          id: 4,
          address: '0xabcdef1234567890abcdef1234567890abcdef12',
          ens: null,
          depositAmount: 200000,
          sharePercent: 20.3,
          joinDate: '2024-04-22',
          currentValue: 190000,
          pnl: -5.0
        },
        {
          id: 5,
          address: '0x9876543210fedcba9876543210fedcba98765432',
          ens: 'charlie.eth',
          depositAmount: 125000,
          sharePercent: 12.7,
          joinDate: '2024-08-01',
          currentValue: 131250,
          pnl: 5.0
        }
      ],
      transactions: [
        {
          id: 1,
          hash: '0x1234567890abcdef1234567890abcdef12345678901234567890abcdef123456789',
          type: 'Deposit',
          from: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C87',
          amount: 50000,
          gasFee: 12.45,
          date: '2024-08-25'
        },
        {
          id: 2,
          hash: '0xabcdef1234567890abcdef1234567890abcdef12345678901234567890abcdef12',
          type: 'Withdraw',
          from: '0x8ba1f109551bD432803012645Hac136c22C501e5',
          amount: 25000,
          gasFee: 8.92,
          date: '2024-08-24'
        },
        {
          id: 3,
          hash: '0x9876543210fedcba9876543210fedcba98765432109876543210fedcba987654321',
          type: 'Deposit',
          from: '0x1234567890abcdef1234567890abcdef12345678',
          amount: 75000,
          gasFee: 15.30,
          date: '2024-08-23'
        },

        {
          id: 5,
          hash: '0x5555555555555555555555555555555555555555555555555555555555555555',
          type: 'Deposit',
          from: '0x9876543210fedcba9876543210fedcba98765432',
          amount: 125000,
          gasFee: 18.75,
          date: '2024-08-21'
        },
        {
          id: 6,
          hash: '0x6666666666666666666666666666666666666666666666666666666666666666',
          type: 'Withdraw',
          from: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C87',
          amount: 30000,
          gasFee: 11.20,
          date: '2024-08-20'
        }
      ],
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
      // Modal data
      showDepositModal: false,
      showWithdrawModal: false,
      depositAmount: '',
      depositAmountUsd: '0.00',
      withdrawAmount: '',
      withdrawAmountUsd: '0.00',
      selectedToken: {
        symbol: 'USDC/sol',
        icon: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png'
      },
      vaultName: 'Tokyo Growth Vault',
      vaultShort: 'TGV',
      vaultBalance: '1,234.56',
      vaultCap: '$1,000,000',
      userWalletAddress: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C87',
      userWalletEns: 'alice.eth'
    }
  },
  mounted() {
    this.chartData = this.generateMockChartData({
      startDate: "2024-01-01",
      months: 12,
      points: 190,
      startValue: 15000,
      trend: 0.06,
      volatility: 0.0185 // 0.15
    });
  },
  methods: {

    generateMockChartData({
      startDate = "2024-01-01",
      months = 12,
      points = 100,     // total number of data points
      startValue = 45000,
      trend = 0.02,     // ~2% monthly growth
      volatility = 0.1  // randomness ±10%
    } = {}) {
      const chartData = [];
      let currentValue = startValue;

      const start = new Date(startDate);
      const end = new Date(start);
      end.setMonth(end.getMonth() + months);

      const totalTime = end.getTime() - start.getTime();

      for (let i = 0; i < points; i++) {
        // Pick a time evenly spaced with slight randomness
        const t = (i / (points - 1)) * totalTime;
        const date = new Date(start.getTime() + t + (Math.random() - 0.5) * (totalTime / points) * 0.3);

        // Apply trend + volatility gradually
        const progress = i / (points - 1); // 0 → 1 over the whole range
        const monthlySteps = progress * months;
        const drift = startValue * (1 + trend) ** monthlySteps;

        const randomFactor = 1 + (Math.random() * 2 - 1) * volatility;
        currentValue = Math.max(1000, Math.round(drift * randomFactor));

        chartData.push({
          time: date.toISOString().split("T")[0],
          value: currentValue
        });
      }

      // Sort by time
      chartData.sort((a, b) => new Date(a.time) - new Date(b.time));

      return chartData;
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    },
    getTransactionTypeColor(type) {
      switch (type) {
        case 'Deposit':
          return 'text-green-600'
        case 'Withdraw':
          return 'text-red-600'
        case 'Swap':
          return 'text-blue-600'
        default:
          return 'text-gray-600'
      }
    },
    openDepositModal() {
      this.showDepositModal = true
      this.depositAmount = ''
      this.depositAmountUsd = '0.00'
    },
    closeDepositModal() {
      this.showDepositModal = false
    },
    openWithdrawModal() {
      this.showWithdrawModal = true
      this.withdrawAmount = ''
      this.withdrawAmountUsd = '0.00'
    },
    closeWithdrawModal() {
      this.showWithdrawModal = false
    },
    updateDepositAmountUsd() {
      // Simple conversion assuming 1:1 for USDC
      const numAmount = parseFloat(this.depositAmount) || 0
      this.depositAmountUsd = numAmount.toFixed(2)
    },
    updateWithdrawAmountUsd() {
      // Simple conversion assuming 1:1 for USDC
      const numAmount = parseFloat(this.withdrawAmount) || 0
      this.withdrawAmountUsd = numAmount.toFixed(2)
    },
    executeDeposit() {
      if (!this.depositAmount || parseFloat(this.depositAmount) <= 0) {
        alert('Please enter a valid deposit amount')
        return
      }

      // Here you would integrate with your blockchain transaction logic
      console.log(`Deposit ${this.depositAmount} ${this.selectedToken.symbol} to ${this.vaultShort}`)
      alert(`Deposit transaction initiated for ${this.depositAmount} ${this.selectedToken.symbol}`)
      this.closeDepositModal()
    },
    executeWithdraw() {
      if (!this.withdrawAmount || parseFloat(this.withdrawAmount) <= 0) {
        alert('Please enter a valid withdrawal amount')
        return
      }

      const availableBalance = parseFloat(this.vaultBalance.replace(',', ''))
      if (parseFloat(this.withdrawAmount) > availableBalance) {
        alert('Insufficient vault balance')
        return
      }

      // Here you would integrate with your blockchain transaction logic
      console.log(`Withdraw ${this.withdrawAmount} ${this.selectedToken.symbol} from ${this.vaultShort} to ${this.userWalletAddress}`)
      alert(`Withdrawal transaction initiated for ${this.withdrawAmount} ${this.selectedToken.symbol}`)
      this.closeWithdrawModal()
    },

    // Refresh methods for the new components
    refreshDepositors() {
      console.log('Refreshing depositors data...')
      // Here you would fetch fresh depositor data from your API
    },

    refreshTransactions() {
      console.log('Refreshing transactions data...')
      // Here you would fetch fresh transaction data from your API
    }
  }
}
</script>

<style scoped>
/* Additional custom styles if needed */
</style>