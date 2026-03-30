<template>

    <!-- lg:border-l lg:border-r lg:border bg-columns lg:border :class="PATTERNS.P1"
     
    style="
  font-family: 'IBM Plex Mono', monospace"
    -->
    <div class="  font-plexmono   z-0 pt-0 lg:pt-0 border-theme-lux  rounded-lg lg:rounded lg:px-0 px-0 w-full  ">

        <div class=" mb-4 flex lg:flex-row flex-col  pb-4 lg:pb-4  h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-7.3rem)]  px-[0px] lg:px-0 pt-1 lg:pt-0 mt-0.5  border-theme-layout  
 px-0 w-full  mt-0.5  ">
            <div class=" lg:w-full w-full  lg:block block  flex flex-col justify-center pt-1 lg:pt-1 mt-0  border-theme-layout  h-full
   mt-0.5   lg:px-0 px-0 w-full   overflow-hidden">
                <div class="  lg:px-2 lg:px-0 ">
                    <!--  h-[470px] max-w-4xl  px-2 lg:px-20  -->
                    <div class="  items-center  flex flex-1 flex-col gap-4 overflow-y-auto p-0.5 pt-0">
                        <div class="   justify-center items-center w-full max-w-full flex flex-col z-10">
                            <span
                                class="  lg:gap-x-3 py-0 lg:flex-row flex-col  flex w-full overflow-y-scroll h-screen ">
                                <!-- w-3/5 -->
                                <span v-if="false" class=" border-r  w-[370px] px-0 pr-0.5 flex  flex-col  ">
                                    <div v-if="!vaultSelected"
                                        class="  rounded-box  mb-20 min-h-[650px] unperp-tdata-c   border-theme-layout  px-0 lg:px-0 lg:py-2   ">
                                        <agents :vaults="vaults" :callback="(vault, index) => {
                                            loadingDetails = true
                                            selectedVault = vault
                                            loadingDetails = false
                                            vaultSelected = true
                                        }" class=" " />
                                    </div>
                                </span>

                                <span class="  min-h-full flex lg:w-5/6 w-full ">
                                    <div
                                        class=" border pb-6    pt-0   overflow-hidden -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
                                        <!-- animated-gradient-path  overflow-y-scroll h-[860px] -->
                                        <div
                                            class="  scrollbar-custom lg:border-r overflow-y-scroll h-screen lg:p-0 lg:rounded  w-full  p-0 pb-10 ">

                                            <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                                                class=" lg:mt-0 mt-4 mx-auto h-[30px] w-full  ">
                                                <template v-if="selectedVault">
                                                    <div class="  px-1 lg:px-0  mb-1 border-theme-layout 
    gap-x-0.5 lg:h-[32px] items-center flex  px-0 w-full  mt-0.5">

                                                        <div class="  w-full lg:mb-0 p-1 px-0">
                                                            <dropdownAgentsInlineSquare v-if="vaults.length > 0"
                                                                class=" w-full mr-2 lg:ml-0 z-0 " :callback="(item, index) => {
                                                                    selectedToken = index
                                                                    selectedVault = vaults[index]
                                                                }" :dropdown="{
                                                                    title: '',
                                                                    selected: 0,
                                                                    useSearch: true,
                                                                    list: vaults.map((agent) => {
                                                                        return {
                                                                            ...agent,
                                                                            // icon: ``,
                                                                            // name: token.name,
                                                                            // totalTrades: 4,
                                                                        }
                                                                    }),
                                                                }" />
                                                            <!-- Search overflow-hidden -->
                                                            <div v-if="false"
                                                                class=" rounded overflow-hidden  h-[30px]  border-theme-layout  shadow-sm border   relative flex items-center ">
                                                                <input v-model="filters.search" type="text"
                                                                    placeholder="Search by agent name, id ..." class="  font-medium w-full  h-full pl-9 pr-4 bg-theme-tertiary 
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                                                                <svg class="absolute left-1 w-4 h-4  lg:w-5 lg:h-5 text-theme-muted"
                                                                    xmlns="http://www.w3.org/2000/svg" width="24"
                                                                    height="24" viewBox="0 0 24 24" fill="none"
                                                                    stroke="currentColor" stroke-width="2"
                                                                    stroke-linecap="round" stroke-linejoin="round">
                                                                    <path d="m21 21-4.34-4.34" />
                                                                    <circle cx="11" cy="11" r="8" />
                                                                </svg>
                                                            </div>
                                                        </div>


                                                        <!-- <div class="  lg:mb-0.5 py-1 px-0">
                                                            <Create />
                                                        </div> -->

                                                        <div class="  lg:mb-0.5 py-1 px-0">
                                                            <agentCreate />
                                                        </div>

                                                    </div>

                                                </template>
                                            </div>

                                            <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                                                class="   mx-auto min-h-[170px] w-full  ">
                                                <template v-if="selectedVault">
                                                    <agentHeader v-if="selectedVault.id" :selectedVault="selectedVault"
                                                        :vaultId="selectedVault.id" />
                                                </template>
                                            </div>

                                            <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                                                class="   mx-auto min-h-[100px] w-full  ">
                                                <template v-if="selectedVault">
                                                    <div
                                                        class=" px-0 py-1 lg:py-1 border-theme-layout border-b border-t  mx-auto">
                                                        <!-- Grid -->
                                                        <div class="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
                                                            <!-- Card -->
                                                            <div class="flex flex-col   rounded-xl">
                                                                <div class="p-0 px-2 py-3">
                                                                    <div class="flex items-center gap-x-2">
                                                                        <p
                                                                            class="text-[10px] uppercase text-muted-foreground-1">
                                                                            Total trades
                                                                        </p>
                                                                    </div>
                                                                    <div class="mt-1 flex items-center gap-x-2">
                                                                        <h3
                                                                            class="text-[12px]  font-medium text-foreground">
                                                                            1,540
                                                                        </h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="flex flex-col   rounded-xl">
                                                                <div class="p-0 px-2 py-3">
                                                                    <div class="flex items-center gap-x-2">
                                                                        <p
                                                                            class="text-[10px] uppercase text-muted-foreground-1">
                                                                            SUCCESS RATE
                                                                        </p>
                                                                    </div>
                                                                    <div class="mt-1 flex items-center gap-x-2">
                                                                        <h3
                                                                            class="text-[12px]  font-medium text-foreground">
                                                                            12/15
                                                                        </h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="flex flex-col   rounded-xl">
                                                                <div class="p-0 px-2 py-3">
                                                                    <div class="flex items-center gap-x-2">
                                                                        <p
                                                                            class="text-[10px] uppercase text-muted-foreground-1">
                                                                            TPM
                                                                        </p>
                                                                    </div>
                                                                    <div class="mt-1 flex items-center gap-x-2">
                                                                        <h3
                                                                            class="text-[12px]  font-medium text-foreground">
                                                                            300
                                                                        </h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="flex flex-col   rounded-xl">
                                                                <div class="p-0 px-2 py-3">
                                                                    <div class="flex items-center gap-x-2">
                                                                        <p
                                                                            class="text-[10px] uppercase text-muted-foreground-1">
                                                                            Win Rate
                                                                        </p>
                                                                    </div>
                                                                    <div class="mt-1 flex items-center gap-x-2">
                                                                        <h3
                                                                            class="text-[12px]  font-medium text-foreground">
                                                                            56%
                                                                        </h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="flex flex-col   rounded-xl">
                                                                <div class="p-0 px-2 py-3">
                                                                    <div class="flex items-center gap-x-2">
                                                                        <p
                                                                            class="text-[10px] uppercase text-muted-foreground-1">
                                                                            ROI %
                                                                        </p>
                                                                    </div>
                                                                    <div class="mt-1 flex items-center gap-x-2">
                                                                        <h3
                                                                            class="text-[12px]  font-medium text-foreground">
                                                                            10
                                                                        </h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="flex flex-col   rounded-xl">
                                                                <div class="p-0 px-2 py-3">
                                                                    <div class="flex items-center gap-x-2">
                                                                        <p
                                                                            class="text-[10px] uppercase text-muted-foreground-1">
                                                                            ROI (USDC)
                                                                        </p>
                                                                    </div>
                                                                    <div class="mt-1 flex items-center gap-x-2">
                                                                        <h3
                                                                            class="text-[12px]  font-medium text-foreground">
                                                                            72,540
                                                                        </h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <!-- End Card -->


                                                        </div>
                                                        <!-- End Grid -->
                                                    </div>
                                                </template>
                                            </div>

                                            <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                                                class="border-t border-b  mx-auto min-h-[200px] w-full  ">
                                                <PnlCalendar />
                                            </div>

                                            <span :class="maxw" class=" gap-x-2 flex mx-auto  w-full   ">
                                                <GrowthChart class=" w-full  " />
                                            </span>
                                            <!-- v-if="primaryPanel == 'pnl-calendar'" -->
                                            <!-- <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                                                class="border-t border-b  mx-auto min-h-[200px] w-full  ">
                                                <PnlCalendar />
                                            </div> -->
                                            <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                                                class=" border-t  mb-20  mx-auto  w-full   ">
                                                <template v-if="selectedVault">
                                                    <agentDetails v-if="selectedVault.id" :selectedVault="selectedVault"
                                                        :vaultId="selectedVault.id" />
                                                </template>
                                            </div>
                                        </div>
                                    </div>
                                </span>
                                <span class=" px-1.5 h-full flex flex-col lg:w-[340px]  ">

                                    <div
                                        class=" flex justify-between mt-0.5  h-[30px] border-theme-layout    rounded flex items-center justify-between">
                                        <div
                                            class="mt-0.5  h-[30px] border-theme-layout  rounded flex items-center justify-between">
                                            <div
                                                class=" rounded relative  h-[30px]  bg-theme-secondary  border-theme-layout px-1 py-0  text-theme-tertiary flex items-center space-x-0.5   ">
                                                <button @click="cashPanel = 'deposit'"
                                                    :class="cashPanel === 'deposit' ? '  rounded border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                                    class=" px-3 py-1 text-[11px] font-medium transition-all duration-200">
                                                    DEPOSIT
                                                </button>
                                                <button @click="cashPanel = 'withdraw'"
                                                    :class="cashPanel === 'withdraw' ? '  rounded border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                                    class="px-3 py-1 text-[11px] font-medium transition-all duration-200">
                                                    WITHDRAW
                                                </button>
                                            </div>
                                        </div>
                                        <agentManage />
                                    </div>
                                    <agentCash class=" border-b" />
                                    <!-- <agentActivity /> -->
                                    <div class=" border-b  lg:p-0   w-full  ">
                                        <label
                                            class=" mt-2 text-[11px] font-medium text-neutral-400  flex items-start transition-colors duration-300 ">
                                            <br />LAST TRANSACTIONS<br />
                                        </label>
                                        <label
                                            class=" mt-2 text-[11px] font-medium text-neutral-400  flex items-start transition-colors duration-300 ">
                                            -
                                            <br /><br />
                                        </label>
                                    </div>

                                    <template v-if="selectedVault">
                                        <agentInfo v-if="selectedVault.id" :selectedVault="selectedVault"
                                            :vaultId="selectedVault.id" />
                                    </template>

                                </span>
                            </span>
                        </div>

                    </div>
                </div>


                <!--   <moneySendQuickFlatDivided class="   lg:w-full " />  -->
            </div>
        </div>
    </div>

</template>
<script>
import agentManage from "./agent.manage.vue";
import agentCash from "./agent.cash.vue";
import agentCreate from "./agent.create.vue";
import agentDetails from "./agent.details.vue";
import agentInfo from "./agent.info.vue";
import info from "./info.vue";
import dropdownAgentsInlineSquare from "../micros/dropdown.agents.inline.square.vue";
import dropdownTokensInlineSquare from "../micros/dropdown.tokens.inline.square.vue";
import agentHeader from "./agent.header.vue";
import agentActivity from "./agent.activity.vue";
import moneyDrops from "./money.drops.vue";
import { vaultStore } from "@/stores/vaults.js";
import agents from "./agents.inline.vue";
import GrowthChart from "./growth.chart.vue"
import Funding from "./funding.vue"
import PnlCalendar from "./pnl.calendar.vue";
import Details from "./details.vue"
import moneySendQuickFlatDivided from "./money.send.quick.flat.divided.vue";
import heroMoneyFlow from "./hero.money.flow.vue";
import moneyTimeline from "./money.timeline.vue";
import messageMoneyList from "./message.money.list.vue";
import tokens from "@/data/tokens";
console.log(tokens)
import dropdownTokens from "../micros/dropdown.tokens.vue";

import desktopMoneySend from './desktop.money.send.vue';
import copy from '../micros/copy.vue';
import moneyClaimQuick from "./money.claim.quick.vue";
import moneySendQuickFlat from "./money.send.quick.flat.vue";
import moneySendQuick from './money.send.quick.vue';
import Create from './create.vue';


export default {
    name: 'Transfers',

    props: {
        callback: {
            type: Function,
            required: false,
        },
        // vaults: {
        //     type: Array,
        //     default: () => [
        //         {
        //             id: 1,
        //             name: 'Tokyo Growth',
        //             strategy: 'High Yield Strategy',
        //             apy: 12.3,
        //             roi: 12.3,
        //             tvl: 500000,
        //             depositCap: 1000000,
        //             balance: 250.00,
        //             status: 'Open',
        //             lockedUpTime: 30,
        //             lockedUntil: Date.now() + 86400000 * 30,
        //             logo: 'https://img.daisyui.com/images/profile/demo/2@94.webp'
        //         },

        //     ]
        // }
    },
    components: {
        agentManage,
        agentCash,
        agentCreate,
        agentDetails,
        agentInfo,
        info,
        dropdownAgentsInlineSquare,
        dropdownTokensInlineSquare,
        agentHeader,
        agentActivity,
        moneyDrops,
        agents,
        GrowthChart,
        Funding,
        PnlCalendar,
        Details,
        moneySendQuickFlatDivided,
        heroMoneyFlow,
        moneyTimeline,
        messageMoneyList,
        moneyClaimQuick,
        moneySendQuickFlat,
        dropdownTokens,
        desktopMoneySend,
        copy,
        moneySendQuick,
        Create
    },
    async mounted() {
        this.vaults = this.vaultStateStore.vaults;
        this.vaults ? this.loading = false : this.loading = true;
        this.selectedVault = this.vaults[0]
        // setTimeout(() => {
        //     this.loading = false;
        // }, 2400)

        console.log(this.GLOBAL_PROGRAM_INSTANCE)
        this.connection = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection


        const field = document.getElementById("binary-field");

        function createCell() {
            const span = document.createElement("span");
            span.textContent = Math.random() > 0.5 ? "1" : "0";
            span.style.opacity = Math.random() * 0.6 + 0.2;
            return span;
        }

        // generate grid
        for (let i = 0; i < 1200; i++) {
            field.appendChild(createCell());
        }

        // subtle evolution
        setInterval(() => {
            const cells = field.children;
            for (let i = 0; i < 50; i++) {
                const index = Math.floor(Math.random() * cells.length);
                cells[index].textContent = Math.random() > 0.5 ? "1" : "0";
            }
        }, 400);

        //      await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection
        //
        //await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.getUserVaultBalance(this.vaultId);

        // this.accounts = new ACCOUNTS(this.connection, null);
        // this.pools = await this.accounts.getPools();
        // this.commitments = await this.accounts.getCommitments();
        // console.log(this.pools, this.commitments);

        // setTimeout(() => {
        //     for (const v in this.vaults) {
        //         this.vaults.push(v);
        //         this.filteredVaults();
        //     }
        // }, 20000)

    },
    data() {
        return {
            cashPanel: 'deposit',
            selectedVault: null,
            vaults: [],
            vaultStateStore: vaultStore(),
            selectedToken: 0,
            tokens: tokens,
            gainsPanel: 'all',
            loading: true,
            gridCols: 'grid-cols-[320px_120px_120px_140px_160px_170px_180px]',
            headers: ['Vault', 'Description', 'ROI', 'Lockup / Locked Until', 'TVL / Cap', 'Your Balance', 'Age'],
            currentPage: 1,
            itemsPerPage: 16,
            filters: {
                search: '',
                status: 'all',
                performance: 'all',
                minTvl: '',
                maxTvl: '',
                sortBy: 'createdAt',
                sortDesc: true
            },
        };
    },
    computed: {
        hasActiveFilters() {
            return this.filters.search !== '' ||
                this.filters.status !== 'all' ||
                this.filters.performance !== 'all' ||
                this.filters.minTvl !== '' ||
                this.filters.maxTvl !== ''
        },
        filteredVaults() {
            let filtered = [...this.vaults]

            // Apply search filter
            if (this.filters.search) {
                const searchTerm = this.filters.search.toLowerCase()
                filtered = filtered.filter(vault =>
                    vault.name?.toLowerCase().includes(searchTerm) ||
                    vault.strategy?.toLowerCase().includes(searchTerm) ||
                    vault.symbol?.toLowerCase().includes(searchTerm)
                )
            }

            // Apply status filter
            if (this.filters.status !== 'all') {
                filtered = filtered.filter(vault => vault.status === this.filters.status)
            }

            // Apply performance filter
            if (this.filters.performance !== 'all') {
                if (this.filters.performance === 'profitable') {
                    filtered = filtered.filter(vault => vault.roi > 0)
                } else if (this.filters.performance === 'losing') {
                    filtered = filtered.filter(vault => vault.roi < 0)
                }
            }

            // Apply TVL range filter
            if (this.filters.minTvl !== '') {
                const minTvl = parseFloat(this.filters.minTvl)
                if (!isNaN(minTvl)) {
                    filtered = filtered.filter(vault => vault.tvl >= minTvl)
                }
            }
            if (this.filters.maxTvl !== '') {
                const maxTvl = parseFloat(this.filters.maxTvl)
                if (!isNaN(maxTvl)) {
                    filtered = filtered.filter(vault => vault.tvl <= maxTvl)
                }
            }

            // Apply sorting
            filtered.sort((a, b) => {
                const aVal = a[this.filters.sortBy]
                const bVal = b[this.filters.sortBy]
                const modifier = this.filters.sortDesc ? -1 : 1

                if (typeof aVal === 'string') {
                    return aVal.localeCompare(bVal) * modifier
                }
                return (aVal - bVal) * modifier
            })

            return filtered
        },
        paginatedVaults() {
            const start = (this.currentPage - 1) * this.itemsPerPage
            const end = start + this.itemsPerPage
            return this.filteredVaults.slice(start, end)
        },
        totalPages() {
            return Math.ceil(this.filteredVaults.length / this.itemsPerPage)
        },
        startIndex() {
            return (this.currentPage - 1) * this.itemsPerPage
        },
        endIndex() {
            return Math.min(this.startIndex + this.itemsPerPage, this.filteredVaults.length)
        },
        visiblePages() {
            const pages = []
            const total = this.totalPages
            const current = this.currentPage

            if (total <= 7) {
                for (let i = 1; i <= total; i++) {
                    pages.push(i)
                }
            } else {
                if (current <= 4) {
                    for (let i = 1; i <= 5; i++) {
                        pages.push(i)
                    }
                    pages.push('...')
                    pages.push(total)
                } else if (current >= total - 3) {
                    pages.push(1)
                    pages.push('...')
                    for (let i = total - 4; i <= total; i++) {
                        pages.push(i)
                    }
                } else {
                    pages.push(1)
                    pages.push('...')
                    for (let i = current - 1; i <= current + 1; i++) {
                        pages.push(i)
                    }
                    pages.push('...')
                    pages.push(total)
                }
            }

            return pages.filter(page => page !== '...' || pages.indexOf(page) === pages.lastIndexOf(page))
        }
    },
    methods: {
        formatNumber(num) {
            if (num >= 1000000) {
                return (num / 1000000).toFixed(1) + 'M';
            } else if (num >= 1000) {
                return (num / 1000).toFixed(0) + 'k';
            }
            return num.toString();
        },
        async refreshVaults() {
            this.loading = true
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                this.$emit('refresh-vaults')
            } catch (error) {
                console.error('Error refreshing vaults:', error)
            } finally {
                this.loading = false
            }
        },
        clearAllFilters() {
            this.filters = {
                search: '',
                status: 'all',
                performance: 'all',
                minTvl: '',
                maxTvl: '',
                sortBy: 'createdAt',
                sortDesc: true
            }
            this.currentPage = 1
        },
        goToPage(page) {
            if (page >= 1 && page <= this.totalPages && page !== '...') {
                this.currentPage = page
            }
        },
        launchConfetti(event) { }
    }
}
</script>

<style>
/* Transfer Drop-in Animation */
.transfer-drop-enter-active {
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    animation: dropIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.transfer-drop-enter-from {
    opacity: 0;
    transform: translateY(-50px) scale(0.8);
}

.transfer-drop-enter-to {
    opacity: 1;
    transform: translateY(0) scale(1);
}

.transfer-drop-move {
    transition: transform 0.5s ease;
}

/* Individual transfer item animation */
.transfer-item {
    animation: slideInFromTop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Keyframes for drop-in effect */
@keyframes dropIn {
    0% {
        opacity: 0;
        transform: translateY(-60px) scale(0.85);
        filter: blur(4px);
    }

    50% {
        opacity: 0.8;
        transform: translateY(10px) scale(0.95);
        filter: blur(2px);
    }

    100% {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

@keyframes slideInFromTop {
    0% {
        opacity: 0;
        transform: translateY(-40px) rotateX(-90deg);
        filter: blur(3px);
    }

    60% {
        opacity: 0.7;
        transform: translateY(5px) rotateX(0deg);
        filter: blur(1px);
    }

    100% {
        opacity: 1;
        transform: translateY(0) rotateX(0deg);
        filter: blur(0);
    }
}

/* Container for staggered animations */
.transfer-items-container {
    position: relative;
}

/* Hover effects for transfer items */
.transfer-item:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Mobile optimization */
@media (max-width: 768px) {
    .transfer-drop-enter-active {
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .transfer-item {
        animation: slideInFromTop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
}

#binary-field {
    display: grid;
    grid-template-columns: repeat(40, 1fr);
    grid-auto-rows: 18px;
    font-family: monospace;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.18);
    overflow: hidden;
}
</style>