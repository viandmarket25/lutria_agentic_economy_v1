<template>
    <div class=" h-full  z-40 pt-0 lg:pt-0 border-theme-layout  lg:px-0 px-0 w-full  ">



        <div class="  pb-4 lg:pb-4  px-[2px] lg:px-0 pt-1 lg:pt-0 mt-0.5  border-theme-layout  
     px-0 w-full overflow-hidden mt-0.5">

            <div class="  flex flex-col justify-start pt-1 lg:pt-0 mt-0  border-theme-layout  h-full
 lg:px-0 px-0 w-full mt-0 ">
                <div class=" px-1 lg:px-2  w-full border-theme-lux overflow-hidden">
                    <!-- mobile search , desktop -->
                    <div class="  px-1 lg:px-0 block  mb-1 border-theme-layout 
    gap-x-0.5 lg:h-[32px] items-center flex  px-0 w-full  mt-0.5">

                        <div class="  w-full lg:mb-0.5 p-1 px-0">
                            <!-- Search overflow-hidden -->
                            <div
                                class=" rounded overflow-hidden  h-[30px]  border-theme-layout   border   relative flex items-center ">
                                <input v-model="filters.search" type="text" placeholder="Search by Agent ..." class="  font-medium w-full  h-full pl-9 pr-4 bg-transparent
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                                <svg class="absolute left-1 w-4 h-4  lg:w-5 lg:h-5 text-theme-muted"
                                    xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path d="m21 21-4.34-4.34" />
                                    <circle cx="11" cy="11" r="8" />
                                </svg>
                            </div>
                        </div>
                        <div class="  h-full border-theme-layout    rounded flex items-center justify-between">
                            <div
                                class=" rounded relative -top-[1.0px] h-[30px] border bg-theme-secondary  border-theme-layout px-1 py-0  text-theme-tertiary flex items-center space-x-0.5   ">
                                <button @click="gainsPanel = 'all'"
                                    :class="gainsPanel === 'all' ? '  rounded border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                    class=" px-3 py-1 text-[11px] font-medium transition-all duration-200">
                                    All
                                </button>
                                <button @click="gainsPanel = 'bull'"
                                    :class="gainsPanel === 'bull' ? '  rounded border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                    class="px-3 py-1 text-[11px] font-medium transition-all duration-200">
                                    Bull
                                </button>
                                <button @click="gainsPanel = 'bear'"
                                    :class="gainsPanel === 'bear' ? '  rounded border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                    class="px-3 py-1 text-[11px] font-medium  transition-all duration-200">
                                    Bear
                                </button>
                                <!-- <button @click="primaryPanel = 'chat'"
                                            :class="primaryPanel === 'chat' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                            class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                                            Talk
                                            <svg class=" relative -top-[1px] inline-flex w-3 h-3 text-red-400 "
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97-1.94.284-3.916.455-5.922.505a.39.39 0 0 0-.266.112L8.78 21.53A.75.75 0 0 1 7.5 21v-3.955a48.842 48.842 0 0 1-2.652-.316c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </button> -->

                            </div>
                        </div>



                    </div>
                    <!-- Empty State -->
                    <div v-if="filteredVaults.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
                        <table class="w-full text-xs">
                            <tr>
                                <td colspan="7" class="px-4 py-8 text-center text-theme-muted">
                                    <div class=" text-ui-neutral-600 flex flex-col items-center">

                                        <svg class="w-7 h-7 mb-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                            fill="currentColor">
                                            <path
                                                d="M21 6.375c0 2.692-4.03 4.875-9 4.875S3 9.067 3 6.375 7.03 1.5 12 1.5s9 2.183 9 4.875Z" />
                                            <path
                                                d="M12 12.75c2.685 0 5.19-.586 7.078-1.609a8.283 8.283 0 0 0 1.897-1.384c.016.121.025.244.025.368C21 12.817 16.97 15 12 15s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.285 8.285 0 0 0 1.897 1.384C6.809 12.164 9.315 12.75 12 12.75Z" />
                                            <path
                                                d="M12 16.5c2.685 0 5.19-.586 7.078-1.609a8.282 8.282 0 0 0 1.897-1.384c.016.121.025.244.025.368 0 2.692-4.03 4.875-9 4.875s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.284 8.284 0 0 0 1.897 1.384C6.809 15.914 9.315 16.5 12 16.5Z" />
                                            <path
                                                d="M12 20.25c2.685 0 5.19-.586 7.078-1.609a8.282 8.282 0 0 0 1.897-1.384c.016.121.025.244.025.368 0 2.692-4.03 4.875-9 4.875s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.284 8.284 0 0 0 1.897 1.384C6.809 19.664 9.315 20.25 12 20.25Z" />
                                        </svg>
                                        <p class="  text-ui-neutral-700 ">Yoo! No Agents</p>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </div>
                    <!-- Loading State -->
                    <template v-if="loading && filteredVaults.length > 0">
                        <div v-for="i in 20" :key="i" :class="gridCols"
                            class=" hidden grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
                            <div v-for="j in headers.length" :key="j" class="px-0.5 py-0.5">
                                <div class="h-4 bg-theme-tertiary"></div>
                            </div>
                        </div>
                        <div v-for="i in 2" :key="i" :class="gridCols"
                            class="  lg:hidden grid  divide-x-theme-lux animate-pulse border-b border-theme-lux">
                            <div v-for="j in 1" :key="j" class="  px-0.5 py-0.5">
                                <div class=" w-full h-4 bg-theme-tertiary"></div>
                            </div>
                        </div>
                    </template>
                </div>


                <div class=" px-2  lg:p-0 lg:pb-6 lg:px-2   w-full  ">
                    <label
                        class=" mt-2 text-[11px] font-medium text-neutral-400  flex items-start transition-colors duration-300 ">
                        <br />TOP AGENTS (100)<br />
                    </label>
                    <label
                        class=" mt-2 text-[11px] font-medium text-neutral-400  flex items-start transition-colors duration-300 ">
                        -
                        <br />
                    </label>
                    <div class=" mt-2 lg:px-0 flex flex-col "> <transition-group name="vault-animation" v-if="!loading">
                            <div class=" px-0 py-1 lg:py-1 border-theme-layout  ">
                                <!-- Grid -->
                                <div class="grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-4 sm:gap-6">
                                    <!-- Card -->
                                    <template v-for="(vault, index) in paginatedVaults" :key="index">
                                        <div class=" rounded cursor-pointer pb-4 border  pt-1 px-0  ">
                                            <label
                                                class=" font-medium lg:font-medium mt-2  px-2  text-[13px]  text-ui-neutral-300  flex items-start transition-colors duration-300 ">
                                                {{ vault.name }}
                                            </label>

                                            <label
                                                class=" px-2 mt-3 text-[11px] font-medium text-ui-neutral-400  flex items-start transition-colors duration-300 ">

                                                it<br /><br />

                                            </label>

                                            <span class=" font-mono  w-full flex justify-between ">
                                                <span class="  flex  ">

                                                    <span
                                                        class="  border px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-purple-400 ">
                                                        SOL </span> <span
                                                        class="  border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-red-400 ">
                                                        MELANIA </span><span
                                                        class=" uppercase border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-green-500 ">
                                                        +{{ Math.floor((0 + Math.random() * 5)) }}</span> <span
                                                        class=" uppercase border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-blue-400 ">
                                                        Raydium Spot </span>
                                                    <span
                                                        class=" uppercase border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-ui-neutral-400 ">
                                                        low Risk </span>
                                                </span>

                                            </span>

                                            <span class=" mt-4 font-mono  w-full flex justify-between ">
                                                <span class=" mr-2  flex justify-start  ">
                                                    <span
                                                        class=" text-[10px] ml-2 cursor-pointer relative text-neutral-500 ">
                                                        70%/WR </span> <span
                                                        class=" text-[10px] ml-3 cursor-pointer relative text-neutral-500 ">
                                                        +45/ROI </span> <span
                                                        class=" text-[10px] ml-1 cursor-pointer relative text-neutral-500 ">

                                                    </span>
                                                </span>
                                                <span class=" mr-2  flex justify-start  ">

                                                    <agentCurveSnapshot />

                                                </span>

                                            </span>

                                        </div>
                                    </template>

                                </div>
                                <!-- End Grid -->
                            </div>
                        </transition-group></div>
                </div>




                <div v-if="false" class=" mt-2 lg:px-2 flex flex-col "> <transition-group name="vault-animation"
                        v-if="!loading">
                        <template v-for="(vault, index) in paginatedVaults" :key="index">
                            <div :class="[`${index / 2 > 1 ? 'bg-theme-secondary' : ''} `, gridCols]"
                                @click="callback && callback(vault, index)"
                                class="   hidden lg:grid  text-theme-secondary items-center text-xs  border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
                                <div class="  gap-x-2 items-center flex pl-0.5 pr-2 py-1 text-left text-theme-primary">
                                    <span v-if="false" class=" items-center flex ">
                                        <div v-if="false" class="relative">
                                            <div
                                                class=" bg-theme-tertiary h-[26px] w-[26px] rounded overflow-hidden ring-[0px] ring-gray-600">
                                                <span v-html="TRAvatar({ seed: `token${vault.name}` }, 'male')"></span>
                                            </div>
                                        </div>
                                        <div v-if="false"
                                            class="   bg-[#666666] border-theme-layout rounded-[2px] h-5 w-5 ">
                                            <span v-if="VTAvatar" class="  mx-auto  "
                                                v-html="VTAvatar({ seed: vault.name }, 'female')"></span>
                                        </div>
                                    </span>
                                    <span class="  "> {{ vault.name }}</span>

                                    <span class=" text-[10px] text-theme-tertiary"> / USDC</span>

                                    <a v-if="vault.roi > 1000"
                                        class=" lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-[1px] px-1 text-purple-200 bg-purple-500/70   rounded-md "
                                        href="#">
                                        <svg class="inline-block size-3.5 self-center"
                                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                            <path fill-rule="evenodd"
                                                d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </a>
                                </div>
                                <div class="px-2 py-1 text-left">{{ vault.strategy == '' ? '-' :
                                    vault.strategy.substring(0,
                                        40) }}{{
                                        vault.strategy
                                            && vault.strategy.length > 40 ? '...' : '' }}</div>
                                <div class="px-2 py-1 text-right">
                                    <span
                                        :class="vault.roi >= 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
                                        {{ (vault.roi).toFixed(1) }}%
                                    </span>
                                </div>

                                <div class="px-2 py-1 text-left">
                                    {{ vault.lockedUpTime == 0 ? '-' : vault.lockedUpTime }} /
                                    {{ ui && ui.getlockupTimeString ? ui.getlockupTimeString(vault.lockedUntil) :
                                        (vault.lockedUntil ?
                                            'Locked'
                                            :
                                            'Unlocked') }}
                                </div>
                                <div class="px-2 py-1 text-right">{{ vault.tvl ? formatNumber(vault.tvl) : 0 }} / {{
                                    vault.depositCap ?
                                        formatNumber(vault.depositCap) : 0 }}

                                    <div class=" ml-2 text-[7px]  radial-progress text-red-400 "
                                        style="--value:70; --size:1.0rem; --thickness: 1.7px; " aria-valuenow="70"
                                        role="progressbar"></div>

                                </div>
                                <div class="px-2 py-1 text-right">
                                    <span class="text-theme-primary font-medium">
                                        ${{ vault.balance.toFixed(2) }}
                                    </span>
                                </div>
                                <div class="px-2 py-1 text-left">
                                    <span class="text-theme-muted text-[11px]">2 days</span>
                                </div>
                            </div>
                        </template>

                    </transition-group></div>


                <!-- Pagination -->
                <div v-if="filteredVaults.length > 0"
                    class=" border-t mb-2 px-2 mt-2  lg:bg-layout lg:w-full  lg:bottom-3 bottom-0 right-1 w-full lg:right-0 flex items-center justify-between px-0 py-1  border-theme-layout">
                    <div class="flex lg:pl-1 items-center text-[11px] text-theme-muted">
                        <!-- <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredVaults.length) }} of {{
                            filteredVaults.length }}
                            Agents 🎉</span> -->
                    </div>
                    <div class="flex items-center space-x-2">
                        <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1"
                            class="px-1 py-1 text-sm border-theme-layout  hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
                            <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="2.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                            </svg>
                        </button>

                        <div class="flex space-x-0.5">
                            <button v-for="page in visiblePages" :key="page" @click="goToPage(page)" :class="[
                                'px-2 py-0.5 text-[11px] border  ',
                                page === currentPage
                                    ? 'border-theme-layout hover:bg-theme-hover text-theme-primary '
                                    : 'border-theme-layout hover:bg-theme-hover text-theme-tertiary'
                            ]">
                                {{ page }}
                            </button>
                        </div>

                        <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages"
                            class="px-1 py-1 text-sm border-theme-layout rounded-md hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
                            <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="2.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

        </div>

    </div>
</template>

<script>

import agentCurveSnapshot from "../design.v2/agent.curve.snapshot.vue";

import Create from './create.vue';
export default {
    name: 'AgentsPublic',

    props: {
        callback: {
            type: Function,
            required: false,
        },
        vaults: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    name: 'Tokyo Growth',
                    strategy: 'High Yield Strategy',
                    apy: 12.3,
                    roi: 12.3,
                    tvl: 500000,
                    depositCap: 1000000,
                    balance: 250.00,
                    status: 'Open',
                    lockedUpTime: 30,
                    lockedUntil: Date.now() + 86400000 * 30,
                    logo: 'https://img.daisyui.com/images/profile/demo/2@94.webp'
                },

            ]
        }
    },
    components: {
        agentCurveSnapshot,
        Create
    },
    async mounted() {
        this.vaults ? this.loading = false : this.loading = true;
        setTimeout(() => {
            this.loading = false;
        }, 2400)
    },
    data() {
        return {
            gainsPanel: 'all',
            loading: true,
            gridCols: 'grid-cols-[390px_200px_220px_140px_160px_170px_180px]',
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
        }
    }
}
</script>

<style scoped>
.vault-animation-enter-active {
    transition: all 0.3s ease-out;
}

.vault-animation-enter-from {
    opacity: 0;
    transform: translateY(10px);
}

.vault-animation-enter-to {
    opacity: 1;
    transform: translateY(0);
}
</style>