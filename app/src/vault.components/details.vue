<template>
  <!-- bg-columns -->
  <div class=" bg-columns rounded-box pb-3  lg:rounded-box  border   border-theme-layout  min-h-[300px] ">

    <!-- Header with Navigation Tabs and Actions -->
    <div class=" py-0.5 px-1 lg:px-4 border-b-2 border-theme-layout mb-1 lg:mb-2">
      <div class="flex justify-between items-center">
        <nav class=" -mb-[2.8px] flex space-x-1  lg:space-x-3 ">
          <button v-for="tab in tabs" :key="tab" @click="activeTab = tab" :class="[
            'py-2 px-1  border-b-[3px] font-medium text-[11.4px]',
            activeTab === tab
              ? ' font-semibold border-theme-layout text-theme-primary '
              : 'border-transparent text-gray-500 hover:text-gray-700'
          ]">
            {{ tab }}
          </button>
        </nav>

        <!-- Balance and Action Buttons -->
        <div class="  flex items-center lg:gap-4 ">
          <div class="text-right flex items-center space-x-1 text-theme-primary ">
            <div class=" relative text-[11px] "></div>
            <span class=" text-theme-primary text-[12px]  "> <button
                class="  font-medium inline-flex items-center h-5 lg:px-4 text-[12px]  text-theme-tertiary ">
                <span class=" hidden lg:block "> USDC/sol</span>
                <svg class=" ml-1 w-3 h-3 " width="24" height="24" viewBox="0 0 24 24" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_112_1380)">
                    <path
                      d="M3.90043 17.3486C4.04728 17.2019 4.24638 17.1195 4.45394 17.1195H23.6078C23.9567 17.1195 24.1313 17.5414 23.8845 17.788L20.0998 21.5698C19.9529 21.7165 19.7538 21.7989 19.5462 21.7989H0.392443C0.0435215 21.7989 -0.131151 21.377 0.115674 21.1304L3.90043 17.3486Z"
                      fill="url(#paint0_linear_112_1380)" />
                    <path
                      d="M3.90043 3.22915C4.04728 3.08242 4.24638 3 4.45394 3H23.6078C23.9567 3 24.1313 3.42192 23.8845 3.66855L20.0998 7.45031C19.9529 7.59703 19.7538 7.67944 19.5462 7.67944H0.392443C0.0435215 7.67944 -0.131151 7.25751 0.115674 7.01091L3.90043 3.22915Z"
                      fill="url(#paint1_linear_112_1380)" />
                    <path
                      d="M20.0998 10.2717C19.9529 10.125 19.7538 10.0426 19.5462 10.0426H0.392443C0.0435215 10.0426 -0.131151 10.4645 0.115674 10.7112L3.90043 14.4929C4.04728 14.6396 4.24638 14.7221 4.45394 14.7221H23.6078C23.9567 14.7221 24.1313 14.3001 23.8845 14.0535L20.0998 10.2717Z"
                      fill="url(#paint2_linear_112_1380)" />
                  </g>
                  <defs>
                    <linearGradient id="paint0_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926" y2="23.2272"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#00FFA3" />
                      <stop offset="1" stop-color="#DC1FFF" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926" y2="23.2272"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#00FFA3" />
                      <stop offset="1" stop-color="#DC1FFF" />
                    </linearGradient>
                    <linearGradient id="paint2_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926" y2="23.2272"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#00FFA3" />
                      <stop offset="1" stop-color="#DC1FFF" />
                    </linearGradient>
                    <clipPath id="clip0_112_1380">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </button> </span>

            <div class=" pr-2 lg:pr-0 text-[11px] lg:text-lg font-medium ">${{ vault.userBalance.toLocaleString() }}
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
    <div class="   w-full  text-theme-secondary px-0 lg:px-4 lg:mt-1 ">


      <Info v-if="activeTab === 'About'" :selectedVault="selectedVault" />
      <!-- About Tab -->
      <div v-if="activeTab === 'About'"
        class="  lg:pb-[20px] grid grid-cols-1 lg:grid-cols-1 gap-y-[20px] lg:gap-[20px]">

        <!-- Left Column -->
        <div class="  lg:block order-1 lg:order-0 md:order-0 space-y-2">
          <!-- Description Section -->
          <div class=" px-1 lg:px-0 ">
            <span class="text-[13px]  text-theme-tertiary mb-3">Description</span>
            <p class=" my-1 lg:min-h-[60px] text-theme-secondary text-[12px] leading-relaxed mb-4">
              {{ vault.description }}
            </p>
          </div>

          <div class="  px-1 lg:px-0 ">
            <span class="text-[13px]  text-theme-tertiary mb-0 ">Fees</span>

          </div>

          <!-- Card Section -->
          <div class="  border-theme-lux  px-0 py-1 sm:px-0 px-0  lg:px-0 lg:py-0 ">
            <!-- Grid -->
            <div class="grid sm:grid-cols-4 border-y   border-theme-lux  ">
              <!-- Card -->
              <div
                class="p-2 py-4 lg:py-5 lg:px-3.5 md:p-5 relative before:absolute before:top-0 before:start-0 before:w-full before:h-px sm:before:w-px sm:before:h-full before:bg-gray-200 first:before:bg-transparent dark:before:bg-neutral-800">
                <div>
                  <svg class=" w-4 h-4 text-gray-500 dark:text-neutral-500 " xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M2.273 5.625A4.483 4.483 0 0 1 5.25 4.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 3H5.25a3 3 0 0 0-2.977 2.625ZM2.273 8.625A4.483 4.483 0 0 1 5.25 7.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 6H5.25a3 3 0 0 0-2.977 2.625ZM5.25 9a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3H15a.75.75 0 0 0-.75.75 2.25 2.25 0 0 1-4.5 0A.75.75 0 0 0 9 9H5.25Z" />
                  </svg>

                  <div class="mt-3">
                    <div class="flex items-center gap-x-2">
                      <p class="text-[11px] uppercase text-gray-500 dark:text-neutral-500">
                        Deposit/Withdrawal
                      </p>
                      <div class="hs-tooltip">
                        <div class="hs-tooltip-toggle">
                          <svg class="shrink-0 size-4 text-gray-500 dark:text-neutral-500"
                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <path d="M12 17h.01" />
                          </svg>
                          <span
                            class="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 transition-opacity inline-block absolute invisible z-10 py-1 px-2 bg-gray-900 text-xs font-medium text-white rounded-md shadow-2xs dark:bg-neutral-700"
                            role="tooltip">

                          </span>
                        </div>
                      </div>
                    </div>
                    <div class="mt-1 lg:flex lg:justify-between lg:items-center">
                      <span class="text-xl sm:text-xl font-medium text-gray-800 dark:text-neutral-200">
                        {{ vault.fees.deposit }}%
                      </span>

                    </div>
                  </div>
                </div>
              </div>
              <!-- End Card -->

              <!-- Card -->
              <div
                class="p-2 py-4 lg:py-5 lg:px-3.5 md:p-5 relative before:absolute before:top-0 before:start-0 before:w-full before:h-px sm:before:w-px sm:before:h-full before:bg-gray-200 first:before:bg-transparent dark:before:bg-neutral-800">
                <div>

                  <svg class=" w-4 h-4 text-gray-500 dark:text-neutral-500 " xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd"
                      d="M2.25 5.25a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3V15a3 3 0 0 1-3 3h-3v.257c0 .597.237 1.17.659 1.591l.621.622a.75.75 0 0 1-.53 1.28h-9a.75.75 0 0 1-.53-1.28l.621-.622a2.25 2.25 0 0 0 .659-1.59V18h-3a3 3 0 0 1-3-3V5.25Zm1.5 0v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5Z"
                      clip-rule="evenodd" />
                  </svg>

                  <div class="mt-3">
                    <p class="text-[11px] uppercase text-gray-500 dark:text-neutral-500">
                      Management
                    </p>
                    <div class="mt-1 lg:flex lg:justify-between lg:items-center">
                      <span class="text-xl sm:text-xl font-medium text-gray-800 dark:text-neutral-200">
                        {{ vault.fees.management }}%
                      </span>

                    </div>
                  </div>
                </div>
              </div>
              <!-- End Card -->

              <!-- Card -->
              <div
                class="p-2 py-4 lg:py-5 lg:px-3.5 md:p-5 relative before:absolute before:top-0 before:start-0 before:w-full before:h-px sm:before:w-px sm:before:h-full before:bg-gray-200 first:before:bg-transparent dark:before:bg-neutral-800">
                <div>

                  <svg class=" w-4 h-4 text-gray-500 dark:text-neutral-500 " xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd"
                      d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                      clip-rule="evenodd" />
                  </svg>

                  <div class="mt-3">
                    <div class="flex items-center gap-x-2">
                      <p class="text-[11px] uppercase text-gray-500 dark:text-neutral-500">
                        Performance
                      </p>
                      <div class="hs-tooltip">
                        <div class="hs-tooltip-toggle">
                          <svg class="size-3.5 text-gray-500 dark:text-neutral-500" xmlns="http://www.w3.org/2000/svg"
                            width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                            <path
                              d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286zm1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94z" />
                          </svg>
                          <span
                            class="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 transition-opacity inline-block absolute invisible z-10 py-1 px-2 bg-gray-900 text-xs font-medium text-white rounded-md shadow-2xs dark:bg-neutral-700"
                            role="tooltip">
                            The average number of click rate
                          </span>
                        </div>
                      </div>
                    </div>
                    <div class="mt-1 lg:flex lg:justify-between lg:items-center">
                      <span class="text-xl sm:text-xl font-medium text-gray-800 dark:text-neutral-200">
                        {{ vault.fees.performance }}%
                      </span>

                    </div>
                  </div>
                </div>
              </div>
              <!-- End Card -->

              <!-- Card -->
              <div
                class="p-2 py-4 lg:py-5 lg:px-3.5 md:p-5 relative before:absolute before:top-0 before:start-0 before:w-full before:h-px sm:before:w-px sm:before:h-full before:bg-gray-200 first:before:bg-transparent dark:before:bg-neutral-800">
                <div>

                  <svg class=" w-4 h-4 text-gray-500 dark:text-neutral-500 " xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd"
                      d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                      clip-rule="evenodd" />
                  </svg>

                  <div class="mt-3">
                    <p class="text-[11px] uppercase text-gray-500 dark:text-neutral-500">
                      Deposit Cap
                    </p>
                    <div class="mt-1 lg:flex lg:justify-between lg:items-center">
                      <span class="text-xl sm:text-xl font-medium text-gray-800 dark:text-neutral-200">
                        1M
                      </span>
                      <a class="mt-1 lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-0.5 px-2 text-orange-700 bg-orange-200/70 hover:bg-orange-200 focus:outline-hidden focus:bg-orange-200 rounded-md dark:bg-orange-700 dark:text-orange-100 dark:hover:bg-orange-800 dark:focus:bg-orange-800"
                        href="#">
                        <svg class="inline-block size-3 self-center" xmlns="http://www.w3.org/2000/svg" width="16"
                          height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path
                            d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                        </svg>
                        <span class="inline-block text-[11px] font-semibold">
                          warning
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <!-- End Card -->
            </div>
            <!-- End Grid -->
          </div>
          <!-- End Card Section -->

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
      <!-- Transactions Tab -->
      <div v-if="activeTab === 'Transactions'" class="lg:pb-[100px]">
        <Transactions :transactions="transactions" @refresh-transactions="refreshTransactions" />
      </div>

    </div>


  </div>
</template>

<script>

import Info from "./info.vue"

import { themeStore } from "@/stores/theme.js"
import DepositorsTable from './DepositorsTable.vue'
import Transactions from './transactions.vue'
import Positions from "./positions.vue"
import Trades from "./trades.vue"
import Analysis from "./analysis.vue"
export default {
  name: 'VaultDetails',
  components: {

    Analysis,
    Trades,
    Positions,
    Info,
    DepositorsTable,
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
      tabs: ['About', 'Transactions', 'Positions', 'Trades'],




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
          pair: "BTC/USDT",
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
          pair: "AVAX/USDC",
          side: "sell",
          size: 85.0,
          price: 28.10,
          fee: 1.1935,
          pnl: -156.40,
          status: "filled",
          timestamp: "2024-01-15T08:30:17Z"
        },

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