<template>
    <!-- bg-columns  border   rounded-box lg:rounded-box -->
    <div
        class=" bg-columns  pb-4 lg:pb-0  shadow-lg  rounded-box  lg:rounded-box  px-2 lg:px-0 py-1  lg:min-h-[400px] border  border-theme-layout  ">

        <!-- Header  lg:border-t lg:border-l lg:border-b -->
        <div class="  pt-1 lg:px-3 py-0.5 ">
            <div class=" border-theme-layout  pl-1  rounded flex items-center justify-between">
                <div
                    class=" mb-2 border rounded-xl border-theme-layout px-1 py-1 h-[33px] text-theme-tertiary flex items-center space-x-0.5   ">
                    <button @click="activeFundType = 'deposit'"
                        :class="activeFundType === 'deposit' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                        class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                        Deposit

                    </button>
                    <button @click="activeFundType = 'withdraw'"
                        :class="activeFundType === 'withdraw' ? ' border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                        class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                        Withdraw

                    </button>
                </div>
            </div>
        </div>

        <!-- Deposit Content -->
        <div v-if="activeFundType === 'deposit'" class=" lg:p-3 space-y-3">
            <!-- Info Banner -->
            <div class="px-1 py-0.5  border-theme-lux rounded-lg">
                <div class="flex items-center space-x-2">
                    <svg class="w-3 h-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                        fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                            clip-rule="evenodd" />
                    </svg>
                    <p class="text-[11px] text-theme-tertiary">You can only withdraw after lockup period</p>
                </div>
            </div>

            <!-- Amount Input border border-theme-layout
             rounded-xl
              -->
            <div class="space-y-2">
                <label v-if="false" class="block text-[11px] font-medium text-theme-tertiary">Amount</label>
                <div class="relative">
                    <span v-if="false"
                        class="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-theme-secondary">Amount</span>
                    <!-- pl-16 -->
                    <input v-model="depositAmount" type="number" placeholder="0.00" class=" w-full p-2 pr-20 pl-2 text-[16px] font-normal  bg-theme-secondary  text-theme-primary 
                         focus:ring-gray-600 outline-none" @input="updateDepositAmountUsd" />
                    <div class="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                        <div class="flex items-center space-x-1  border-theme-layout rounded-box px-2 py-1">
                            <div class="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                                <span class="text-[8px] font-bold text-white">
                                    <svg class=" w-5 h-5 " xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 16 16" id="Usdc--Streamline-Cryptocurrency" height="16" width="16">
                                        <path fill="#3e73c4"
                                            d="M8 16c4.4183 0 8 -3.5817 8 -8 0 -4.41828 -3.5817 -8 -8 -8C3.58172 0 0 3.58172 0 8c0 4.4183 3.58172 8 8 8Z"
                                            stroke-width="0.5"></path>
                                        <path fill="#ffffff"
                                            d="M10.01105 9.062c0 -1.062 -0.64 -1.426 -1.92 -1.578 -0.914 -0.1215 -1.0965 -0.364 -1.0965 -0.789 0 -0.425 0.305 -0.698 0.914 -0.698 0.5485 0 0.8535 0.182 1.0055 0.6375 0.0158 0.04405 0.04475 0.0822 0.08295 0.10925 0.03815 0.0271 0.0837 0.04185 0.13055 0.04225h0.4875c0.02815 0.00075 0.05615 -0.0042 0.08235 -0.0146 0.02615 -0.0104 0.04995 -0.02605 0.0699 -0.0459 0.01995 -0.01985 0.0357 -0.0436 0.0462 -0.0697 0.01055 -0.02615 0.01565 -0.05415 0.01505 -0.0823v-0.03c-0.0596 -0.32955 -0.22635 -0.6302 -0.47435 -0.85525 -0.248 -0.22505 -0.5634 -0.36185 -0.89715 -0.38925V4.571005c0 -0.1215 -0.0915 -0.2125 -0.2435 -0.243h-0.4575c-0.1215 0 -0.213 0.091 -0.2435 0.243V5.269c-0.9145 0.121 -1.493 0.728 -1.493 1.487 0 1.001 0.609 1.3955 1.889 1.5475 0.8535 0.1515 1.1275 0.334 1.1275 0.8195 0 0.485 -0.4265 0.819 -1.0055 0.819 -0.7925 0 -1.0665 -0.3335 -1.158 -0.789 -0.03 -0.121 -0.122 -0.182 -0.2135 -0.182h-0.518c-0.02815 -0.0007 -0.0561 0.00435 -0.0822 0.0148 -0.02615 0.0104 -0.04985 0.02605 -0.0698 0.0459 -0.0199 0.01985 -0.03555 0.04355 -0.04605 0.06965 -0.0105 0.0261 -0.0156 0.05405 -0.01495 0.08215v0.03c0.1215 0.759 0.6095 1.305 1.615 1.457v0.7285c0 0.121 0.0915 0.2125 0.2435 0.2425h0.4575c0.1215 0 0.213 -0.091 0.2435 -0.2425V10.67c0.9145 -0.1515 1.5235 -0.789 1.5235 -1.6085v0.0005Z"
                                            stroke-width="0.5"></path>
                                        <path fill="#ffffff"
                                            d="M6.446 12.2485c-2.37698 -0.85 -3.59598 -3.49 -2.71198 -5.8265 0.457 -1.275 1.46248 -2.2455 2.71198 -2.701 0.122 -0.0605 0.1825 -0.1515 0.1825 -0.3035v-0.425c0 -0.121 -0.0605 -0.212 -0.1825 -0.2425 -0.0305 0 -0.0915 0 -0.122 0.03 -0.68575 0.21416 -1.3224 0.561865 -1.87327 1.023085 -0.550855 0.461225 -1.00503 1.026855 -1.336385 1.664315 -0.331355 0.6375 -0.53334 1.3342 -0.59432 2.05005 -0.06098 0.71585 0.020245 1.4367 0.238995 2.12105 0.548 1.7 1.8585 3.005 3.56498 3.551 0.122 0.0605 0.244 0 0.274 -0.1215 0.0305 -0.03 0.0305 -0.061 0.0305 -0.1215v-0.425c0 -0.091 -0.091 -0.212 -0.1825 -0.273Zm3.23 -9.468c-0.122 -0.061 -0.244 0 -0.274 0.121 -0.0305 0.0305 -0.0305 0.061 -0.0305 0.1215v0.425c0 0.1215 0.091 0.2425 0.1825 0.3035 2.377 0.85 3.596 3.49 2.712 5.8265 -0.457 1.275 -1.4625 2.2455 -2.712 2.701 -0.122 0.0605 -0.1825 0.1515 -0.1825 0.3035v0.425c0 0.121 0.0605 0.212 0.1825 0.2425 0.0305 0 0.0915 0 0.122 -0.03 0.6858 -0.21415 1.32245 -0.56185 1.8733 -1.0231 0.55085 -0.4612 1.00505 -1.02685 1.3364 -1.6643 0.33135 -0.6375 0.53335 -1.3342 0.5943 -2.05005 0.061 -0.71585 -0.02025 -1.4367 -0.239 -2.12105 -0.548 -1.73 -1.889 -3.035 -3.565 -3.581Z"
                                            stroke-width="0.5"></path>
                                    </svg>
                                </span>
                            </div>

                        </div>
                    </div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-[10px] text-theme-secondary">Available: {{ balance.walletUsdc.toFixed(2) }}
                        USDC</span>
                    <button @click="depositAmount = balance.walletUsdc"
                        class="text-[10px] font-medium text-red-500 hover:text-blue-400 border border-theme-lux px-2 py-0.5  bg-theme-tertiary">
                        Max
                    </button>
                </div>
            </div>

            <!-- Swap Icon -->
            <div v-if="false" class="  flex justify-center py-0 ">
                <button @click="activeFundType = 'withdraw'"
                    class="p-1.5  border border-theme-lux hover:bg-theme-secondary rounded-lg transition-colors">
                    <svg class="w-3 h-3 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </button>
            </div>

            <!-- Destination bg-theme-tertiary border border-theme-lux -->
            <div class="px-0 py-1  rounded-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-[10px] font-medium text-theme-tertiary">To Vault</p>
                        <p class="text-[11px] font-medium text-theme-primary">{{ vault.name }}</p>
                    </div>
                </div>
            </div>

            <!-- Action Button  {{ depositAmount || '0' }} {{ selectedToken.symbol }}  -->
            <button @click="executeDeposit" :disabled="!depositAmount || parseFloat(depositAmount) <= 0"
                class=" shadow-lg w-full bg-green-600 text-theme-primary hover:opacity-90 disabled:bg-theme-tertiary disabled:text-theme-secondary disabled:cursor-not-allowed font-medium py-2 px-4 rounded text-[12px] transition-all">
                Deposit
            </button>

            <!-- Footer -->
            <div class="text-center border-t border-theme-layout pt-2 mt-3">
                <p class="text-[10px] text-theme-secondary">
                    Management Fee: {{ vault.fees.management }}% • Performance Fee: {{ vault.fees.performance }}%
                </p>
            </div>
        </div>

        <!-- Withdraw Content -->
        <div v-if="activeFundType === 'withdraw'" class="lg:p-3 space-y-3">
            <!-- Info Banner -->
            <div class="px-1 py-0.5  border-theme-lux rounded-lg">
                <div class="flex items-start space-x-2">
                    <svg class="w-3 h-3 text-amber-500 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                        fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z"
                            clip-rule="evenodd" />
                    </svg>
                    <div>
                        <p class="text-[11px] text-theme-tertiary font-medium">Withdraw from your portfolio</p>

                    </div>
                </div>
            </div>

            <!-- Amount Input  rounded-xl -->
            <div class="space-y-3  ">
                <label v-if="false" class="block text-[11px] font-medium text-theme-tertiary">Amount</label>
                <div class="  relative">
                    <span v-if="false"
                        class="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-theme-secondary">Amount</span>
                    <input v-model="withdrawAmount" type="number" placeholder="0.00" class="  w-full p-2 pr-20 pl-2 text-[16px]  bg-theme-secondary  border-theme-layout text-theme-primary 
                         focus:ring-gray-600 outline-none" @input="updateWithdrawAmountUsd"
                        @keyup="calculateWithdrawShares" />
                    <div class="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                        <div class="flex items-center space-x-1  border-theme-layout rounded-box px-2 py-1">
                            <div class="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                                <span class="text-[8px] font-bold text-white">
                                    <svg class=" w-5 h-5 " xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 16 16" id="Usdc--Streamline-Cryptocurrency" height="16" width="16">
                                        <path fill="#3e73c4"
                                            d="M8 16c4.4183 0 8 -3.5817 8 -8 0 -4.41828 -3.5817 -8 -8 -8C3.58172 0 0 3.58172 0 8c0 4.4183 3.58172 8 8 8Z"
                                            stroke-width="0.5"></path>
                                        <path fill="#ffffff"
                                            d="M10.01105 9.062c0 -1.062 -0.64 -1.426 -1.92 -1.578 -0.914 -0.1215 -1.0965 -0.364 -1.0965 -0.789 0 -0.425 0.305 -0.698 0.914 -0.698 0.5485 0 0.8535 0.182 1.0055 0.6375 0.0158 0.04405 0.04475 0.0822 0.08295 0.10925 0.03815 0.0271 0.0837 0.04185 0.13055 0.04225h0.4875c0.02815 0.00075 0.05615 -0.0042 0.08235 -0.0146 0.02615 -0.0104 0.04995 -0.02605 0.0699 -0.0459 0.01995 -0.01985 0.0357 -0.0436 0.0462 -0.0697 0.01055 -0.02615 0.01565 -0.05415 0.01505 -0.0823v-0.03c-0.0596 -0.32955 -0.22635 -0.6302 -0.47435 -0.85525 -0.248 -0.22505 -0.5634 -0.36185 -0.89715 -0.38925V4.571005c0 -0.1215 -0.0915 -0.2125 -0.2435 -0.243h-0.4575c-0.1215 0 -0.213 0.091 -0.2435 0.243V5.269c-0.9145 0.121 -1.493 0.728 -1.493 1.487 0 1.001 0.609 1.3955 1.889 1.5475 0.8535 0.1515 1.1275 0.334 1.1275 0.8195 0 0.485 -0.4265 0.819 -1.0055 0.819 -0.7925 0 -1.0665 -0.3335 -1.158 -0.789 -0.03 -0.121 -0.122 -0.182 -0.2135 -0.182h-0.518c-0.02815 -0.0007 -0.0561 0.00435 -0.0822 0.0148 -0.02615 0.0104 -0.04985 0.02605 -0.0698 0.0459 -0.0199 0.01985 -0.03555 0.04355 -0.04605 0.06965 -0.0105 0.0261 -0.0156 0.05405 -0.01495 0.08215v0.03c0.1215 0.759 0.6095 1.305 1.615 1.457v0.7285c0 0.121 0.0915 0.2125 0.2435 0.2425h0.4575c0.1215 0 0.213 -0.091 0.2435 -0.2425V10.67c0.9145 -0.1515 1.5235 -0.789 1.5235 -1.6085v0.0005Z"
                                            stroke-width="0.5"></path>
                                        <path fill="#ffffff"
                                            d="M6.446 12.2485c-2.37698 -0.85 -3.59598 -3.49 -2.71198 -5.8265 0.457 -1.275 1.46248 -2.2455 2.71198 -2.701 0.122 -0.0605 0.1825 -0.1515 0.1825 -0.3035v-0.425c0 -0.121 -0.0605 -0.212 -0.1825 -0.2425 -0.0305 0 -0.0915 0 -0.122 0.03 -0.68575 0.21416 -1.3224 0.561865 -1.87327 1.023085 -0.550855 0.461225 -1.00503 1.026855 -1.336385 1.664315 -0.331355 0.6375 -0.53334 1.3342 -0.59432 2.05005 -0.06098 0.71585 0.020245 1.4367 0.238995 2.12105 0.548 1.7 1.8585 3.005 3.56498 3.551 0.122 0.0605 0.244 0 0.274 -0.1215 0.0305 -0.03 0.0305 -0.061 0.0305 -0.1215v-0.425c0 -0.091 -0.091 -0.212 -0.1825 -0.273Zm3.23 -9.468c-0.122 -0.061 -0.244 0 -0.274 0.121 -0.0305 0.0305 -0.0305 0.061 -0.0305 0.1215v0.425c0 0.1215 0.091 0.2425 0.1825 0.3035 2.377 0.85 3.596 3.49 2.712 5.8265 -0.457 1.275 -1.4625 2.2455 -2.712 2.701 -0.122 0.0605 -0.1825 0.1515 -0.1825 0.3035v0.425c0 0.121 0.0605 0.212 0.1825 0.2425 0.0305 0 0.0915 0 0.122 -0.03 0.6858 -0.21415 1.32245 -0.56185 1.8733 -1.0231 0.55085 -0.4612 1.00505 -1.02685 1.3364 -1.6643 0.33135 -0.6375 0.53335 -1.3342 0.5943 -2.05005 0.061 -0.71585 -0.02025 -1.4367 -0.239 -2.12105 -0.548 -1.73 -1.889 -3.035 -3.565 -3.581Z"
                                            stroke-width="0.5"></path>
                                    </svg>
                                </span>
                            </div>

                        </div>
                    </div>
                </div>
                <div class=" mt-1 flex items-center justify-between">
                    <span class="text-[10px] text-theme-secondary">Available: {{ balance.userUsdc.toFixed(2) }}
                        USDC</span>
                </div>

                <!-- Quick Percentage Buttons -->
                <div class="flex space-x-0.5">
                    <button v-for="percent in withdrawPercentList" :key="percent" @click="setWithdrawPercent(percent)"
                        class="px-2 py-1 text-[10px] font-medium text-theme-secondary bg-theme-tertiary border border-theme-lux hover:bg-theme-secondary  transition-colors">
                        {{ percent }}%
                    </button>
                </div>
            </div>

            <!-- Swap Icon -->
            <div v-if="false" class="flex justify-center py-1">
                <button @click="activeFundType = 'deposit'"
                    class="p-1.5  border border-theme-lux hover:bg-theme-secondary rounded-lg transition-colors">
                    <svg class="w-3 h-3 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </button>
            </div>

            <!-- Destination bg-theme-tertiary border border-theme-lux -->
            <div class="px-0 py-1   rounded-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-[10px] font-medium text-theme-tertiary">To Wallet</p>
                        <p class="text-[10px] font-mono text-theme-secondary">{{ userWalletAddress.slice(0, 6) }}...{{
                            userWalletAddress.slice(-4) }}</p>
                    </div>

                    <svg class="w-4 h-4 text-red-400 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                        fill="currentColor">
                        <path
                            d="M2.273 5.625A4.483 4.483 0 0 1 5.25 4.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 3H5.25a3 3 0 0 0-2.977 2.625ZM2.273 8.625A4.483 4.483 0 0 1 5.25 7.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 6H5.25a3 3 0 0 0-2.977 2.625ZM5.25 9a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3H15a.75.75 0 0 0-.75.75 2.25 2.25 0 0 1-4.5 0A.75.75 0 0 0 9 9H5.25Z" />
                    </svg>

                </div>
            </div>

            <!-- Action Button {{ withdrawAmount || '0' }} {{ selectedToken.symbol }} -->
            <button @click="executeWithdraw" :disabled="!withdrawAmount || parseFloat(withdrawAmount) <= 0"
                class="w-full bg-red-500 hover:bg-red-600 disabled:bg-theme-tertiary disabled:text-theme-secondary disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded text-[12px] transition-all">
                Withdraw
            </button>

            <!-- Footer -->
            <div class="text-center border-t border-theme-layout pt-2 mt-3">
                <p class="text-[10px] text-theme-secondary">
                    Withdrawal Fee: {{ vault.fees.deposit }}% • Gas Fee: ~$0.01
                </p>
            </div>
        </div>

    </div>
</template>

<script>

import { useCustomToasts } from '@/composables/useCustomToasts'
const { showDepositToast, showWithdrawalToast } = useCustomToasts()
//showDepositToast.success({ amount: 2.5, txHash: 'abc123' })

import { createChart } from 'lightweight-charts'
import { themeStore } from "@/stores/theme.js";
export default {
    name: 'VaultFunding',
    watch: {

    },
    props: {
        vaultId: {
            type: String,
            required: true
        },
        _vault: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            withdrawShares: 0, // display
            wShares: 0,

            withdrawPercentList: [
                0.5, 10, 30, 50, 100
            ],
            balance: {

                shares: 0,
                usdc: 0,
                userUsdc: 0,
                walletUsdc: 0,
            },
            activeFundType: 'deposit',
            symbolIcons: {
                btc: ``
            },
            themeStateStore: themeStore(),
            activeTab: 'About',
            tabs: ['About', 'Positions', 'Trades', 'Depositors', 'Transactions'],
            chart: null,
            vault: {
                description: "This token represents a Curve liquidity pool. Holders earn fees from users trading in the pool, and can also deposit the LP to Curve's gauges to earn CRV emissions. This pool contains DOLA and Resolv's USR.",
                weeklyAPY: 10.04,
                netAPY: 12.30,
                monthlyAPY: 12.30,
                inceptionAPY: 8.37,
                fees: {
                    deposit: 0,
                    management: 1.2,
                    performance: 15
                },
                userBalance: 89400
            },


            tooltipData: {
                visible: false,
                x: 0,
                y: 0,
                date: '',
                value: 0,
                change: 0
            },
            // Modal data
            showDepositModal: false,
            showWithdrawModal: false,
            depositAmount: '',
            depositAmountUsd: '0.00',
            withdrawAmount: '',
            withdrawAmountUsd: '0.00',
            selectedToken: {
                symbol: 'USDC',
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
    async mounted() {
        this.initChart();
        this.vault = {
            ...this._vault,
            ...this.vault
        }
        console.log(this.vault)
        //  alert(this.themeStateStore.theme)
        console.log('this.GLOBAL_VAULT_INSTANCE====', this.GLOBAL_VAULT_INSTANCE);
        await this.getVault();

        // this.balance.shares = await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.getUserSharesBalance(this.vaultId);
        // this.balance.usdc = await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.getVaultUsdcBalance(this.vaultId);

        this.updateBalance();

    },
    beforeUnmount() {
        if (this.chart) {
            this.chart.remove()
        }
    },
    methods: {
        async updateBalance() {

            const b = await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.getUserVaultBalance(this.vaultId);
            const ub = await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.getSplTokenBalance();
            this.balance.shares = b.shares;
            this.balance.userUsdc = b.userUsdc;
            this.balance.walletUsdc = ub.uiAmount;

            console.log(b, ub)

        },
        async getVault() {
            const vault = await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.getVault(this.vaultId);
            console.log(vault)

        },
        async executeDeposit() {
            console.log(this.GLOBAL_VAULT_INSTANCE)

            // this.emitter.emit('alert', {
            //     type: 'alert',
            //     title: 'Deposit to vault complete.',
            //     message: 'Algo deleted successfully'
            // })


            // Usage examples:
            // showDepositToast.loading({ amount: 2.5, token: 'SOL' })
            // showDepositToast.success({ amount: 2.5, txHash: '...', token: 'SOL' })
            // showWithdrawalToast.error({ amount: 1.8, address: '...', description: 'Failed' })



            //return;


            if (!this.depositAmount || parseFloat(this.depositAmount) <= 0) {
                alert('Please enter a valid deposit amount')
                return
            }
            showDepositToast.loading({ amount: this.depositAmount, token: 'USDC' })
            await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.deposit(this.vaultId, this.depositAmount);
            // Here you would integrate with your blockchain transaction logic
            console.log(`Deposit ${this.depositAmount} ${this.selectedToken.symbol} to ${this.vaultShort}`)
            //alert(`Deposit transaction initiated for ${this.depositAmount} ${this.selectedToken.symbol}`)
            //    this.emitter.emit('alert', {
            //         type: 'alert',
            //         title: `${this.depositAmount}$ 🌱 Seed planted successfully 🎉 `,
            //         description: 'harvest.'
            //     })


            showDepositToast.success({ amount: this.depositAmount, txHash: '...', token: 'USDC' })

        },
        async executeWithdraw() {
            await this.updateBalance();
            if (!this.withdrawAmount || parseFloat(this.withdrawAmount) <= 0) {
                alert('Please enter a valid withdrawal amount')
                return
            }
            if (parseFloat(this.withdrawAmount) > this.balance.userUsdc) {
                alert('Insufficient vault balance')
                return
            }

            showWithdrawalToast.loading({ amount: this.withdrawAmount, token: 'USDC' })
            await this.GLOBAL_VAULT_INSTANCE.useVault.localAdapter.withdraw(this.vaultId, this.wShares);
            showWithdrawalToast.success({ amount: this.withdrawAmount, txHash: '...', token: 'USDC' })
            // -----------
            this.updateBalance();
            // Here you would integrate with your blockchain transaction logic
            console.log(`Withdraw ${this.withdrawAmount} ${this.selectedToken.symbol} from ${this.vaultShort} to ${this.userWalletAddress}`)
            // alert(`Withdrawal transaction initiated for ${this.withdrawAmount} ${this.selectedToken.symbol}`);
            //   this.emitter.emit('alert', {
            //         type: 'alert',
            //         title: `${this.withdrawAmount}$ Harvest successful, `,
            //         description: 'harvest.'
            //     })


        },
        initChart() {
            const textColor = this.themeStateStore.theme == 'dark' ? '#888888' : '#374151'
            const bgColor = this.themeStateStore.theme == 'dark' ? '#f1f1f1' : '#374151'
            const lineColor = this.themeStateStore.theme == 'dark' ? '#e5e5e5' : '#404040'
            const pointBorderColor = this.themeStateStore.theme == 'dark' ? '#e5e5e5' : '#9CA3AF'
            const pointBgColor = this.themeStateStore.theme == 'dark' ? '#e5e5e5' : '#9CA3AF'



            if (!this.$refs.chartContainer) return

            this.chart = createChart(this.$refs.chartContainer, {
                width: this.$refs.chartContainer.clientWidth,
                height: 216,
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
                lineWidth: 3,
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
                if (this.chart && this.$refs.chartContainer) {
                    this.chart.applyOptions({
                        width: this.$refs.chartContainer.clientWidth,
                    })
                }
            })


            document.querySelector(`#vt-chart a#tv-attr-logo`).style.display = "none"
            document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"
            resizeObserver.observe(this.$refs.chartContainer)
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
        calculateWithdrawShares() {
            console.log('input update')
            // get share value of input
            if (this.withdrawAmount < this.balance.userUsdc) {
                const pSh = (this.withdrawAmount / this.balance.userUsdc) * 100
                console.log('percent shares==', pSh)
                // shares percent to withdraw from usdc value
                this.wShares = Math.floor(((this.balance.shares * pSh) / 100) * 1000000);
            } else {
                this.withdrawAmount = 0;
                this.emitter.emit('alert-warn', {
                    type: 'alert',
                    title: 'Insufficient funds.',
                    description: 'You do not have enough funds.'
                })
            }
        },
        setWithdrawPercent(percent) {
            console.log(percent)
            this.withdrawShares = ((this.balance.shares * percent) / 100);
            this.wShares = Math.floor(((this.balance.shares * percent) / 100) * 1000000);
            this.withdrawAmount = ((this.balance.userUsdc * percent) / 100)
        },

    }
}
</script>

<style scoped>
/* Additional custom styles if needed */
</style>