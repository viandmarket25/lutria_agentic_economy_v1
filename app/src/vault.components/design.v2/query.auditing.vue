<template>
    <!-- lg:border-l lg:border-r lg:border -->
    <div
        class=" font-mono mt-4 lg:border  bg-columns z-0 pt-0 lg:pt-0 border-theme-lux  rounded-lg lg:rounded-box lg:px-0 px-0 w-full  mt-0.5">

        <div style="
      background-image:
       repeating-linear-gradient(190.5deg, transparent, transparent 2px, rgba(107, 114, 128, 0.05) 2px, rgba(107, 114, 128, 0.05) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(112.5deg, transparent, transparent 2px, rgba(55, 65, 81, 0.04) 2px, rgba(55, 65, 81, 0.04) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(157.5deg, transparent, transparent 2px, rgba(31, 41, 55, 0.03) 2px, rgba(31, 41, 55, 0.03) 3px, transparent 3px, transparent 8px)
    " class=" mb-20 flex lg:flex-row flex-col shadow-lg pb-4 lg:pb-4  h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-10.3rem)]  px-[0px] lg:px-0 pt-1 lg:pt-0 mt-0.5  border-theme-layout  
  rounded lg:rounded-box  px-0 w-full overflow-hidden mt-0.5 lg:gap-x-2.5 ">

            <!-- lg:w-1/2 -->
            <div class=" lg:w-full w-full  lg:block block lg:order-1 lg:mr-4 flex flex-col justify-between pt-1 lg:pt-1 mt-1  border-theme-layout  h-full
 shadow-lg   rounded-lg  bg-columns lg:rounded-box lg:px-0 px-0 w-full  overflow-scroll mt-0.5">

                <div class=" flex flex-col px-20 relative h-full w-full ">

                    <span class=" mt-2 rounded-box px-2  text-[11px] h-[60px] overflow-y-scroll ">

                    </span>

                    <span class=" px-2  text-[11px] h-[550px] overflow-y-scroll ">
                        <!-- Chat Bubble -->
                        <ul class="space-y-5">
                            <!-- Chat -->
                            <li class="max-w-lg flex gap-x-2 sm:gap-x-4 me-11">
                                <div>
                                    <!-- Card -->
                                    <div class="bg-layer  border-layer-line rounded-2xl p-4 space-y-3">
                                        <h2 class="font-medium text-foreground">
                                            How can we help?
                                        </h2>

                                    </div>
                                    <!-- End Card -->
                                </div>
                            </li>
                            <!-- End Chat -->
                            <!-- Chat -->
                            <li class="ms-auto  flex gap-x-2 sm:gap-x-4">
                                <div class="grow text-end space-y-3">
                                    <div class="inline-flex flex-col justify-end">
                                        <!-- Card -->
                                        <div class="inline-block bg-theme-tertiary rounded-box p-4 py-3 shadow-2xs">
                                            <p class=" text-theme-primary ">
                                                How much was spent in july?
                                            </p>
                                        </div>
                                        <!-- End Card -->

                                        <span
                                            class="mt-1.5 ms-auto flex items-center gap-x-1 text-xs text-theme-tertiary ">
                                            <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24"
                                                height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <path d="M18 6 7 17l-5-5" />
                                                <path d="m22 10-7.5 7.5L13 16" />
                                            </svg>
                                            Sent
                                        </span>
                                    </div>
                                </div>
                            </li>
                            <!-- End Chat -->

                            <!-- Chat Bubble -->
                            <li class="max-w-lg flex gap-x-2 sm:gap-x-4 me-11">
                                <div>
                                    <!-- Card -->
                                    <div class="bg-layer  border-layer-line rounded-2xl p-4 space-y-3">
                                        <p class=" text-foreground">
                                            Preline UI is an open-source set of prebuilt UI components based on the
                                            utility-first Tailwind CSS framework.
                                        </p>

                                    </div>
                                    <!-- End Card -->
                                </div>
                            </li>
                            <!-- End Chat Bubble -->
                        </ul>
                        <!-- End Chat Bubble -->
                    </span>


                    <div class="sticky bottom-0 z-10  border-layer-line pt-2 pb-3 sm:pt-0 sm:pb-2">
                        <!-- Textarea -->
                        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-0">

                            <!-- Input -->
                            <div
                                class="  rounded-box bg-theme-tertiary border border-theme-layout h-[110px] flex flex-col border relative">
                                <textarea class=" h-[50px] text-[12px] p-3 sm:p-4 pb-0  block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="Lets audit a wallet 🐒..."></textarea>

                                <!-- Toolbar -->
                                <div
                                    class="  border-theme-layout mt-3 absolute bottom-px inset-x-px px-2 pb-1.5 rounded-b-lg bg-layer">
                                    <div class="flex flex-wrap justify-between items-center gap-2">
                                        <!-- Button Group -->
                                        <div class="flex items-center">
                                            <!-- Mic Button -->
                                            <button type="button"
                                                class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-muted-foreground-1 hover:bg-muted-hover focus:z-10 focus:outline-hidden focus:bg-muted-focus">
                                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg"
                                                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                                    stroke-linejoin="round">
                                                    <rect width="18" height="18" x="3" y="3" rx="2" />
                                                    <line x1="9" x2="15" y1="15" y2="9" />
                                                </svg>
                                            </button>
                                            <!-- End Mic Button -->

                                            <!-- Attach Button -->
                                            <button type="button"
                                                class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-muted-foreground-1 hover:bg-muted-hover focus:z-10 focus:outline-hidden focus:bg-muted-focus">
                                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg"
                                                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                                    stroke-linejoin="round">
                                                    <path
                                                        d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                                                </svg>
                                            </button>
                                            <!-- End Attach Button -->
                                        </div>
                                        <!-- End Button Group -->

                                        <!-- Button Group -->
                                        <div class="flex items-center gap-x-1">
                                            <!-- Mic Button -->
                                            <button type="button"
                                                class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-muted-foreground-1 hover:bg-muted-hover focus:z-10 focus:outline-hidden focus:bg-muted-focus">
                                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg"
                                                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                                    stroke-linejoin="round">
                                                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                                    <line x1="12" x2="12" y1="19" y2="22" />
                                                </svg>
                                            </button>
                                            <!-- End Mic Button -->

                                            <!-- Send Button -->
                                            <button type="button"
                                                class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:z-10 focus:outline-hidden focus:bg-primary-focus">
                                                <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg"
                                                    width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                                    <path
                                                        d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471-.47 1.178Z" />
                                                </svg>
                                            </button>
                                            <!-- End Send Button -->
                                        </div>
                                        <!-- End Button Group -->
                                    </div>
                                </div>
                                <!-- End Toolbar -->
                            </div>
                            <!-- End Input -->
                        </div>
                        <!-- End Textarea -->
                    </div>
                </div>





            </div>
            <div class=" hidden lg:ml-2 lg:pl-0.5 overflow-hidden lg:w-3/5 w-full  lg:block block lg:order-0 lg:mr-4 flex flex-col justify-between pt-1 lg:pt-1 mt-1  border-theme-layout  h-full
 shadow-lg   rounded-lg  bg-columns lg:rounded-box lg:px-0 px-0 w-full   mt-0.5">
                <moneyTimeline />

            </div>

        </div>

    </div>
</template>

<script>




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
        this.vaults ? this.loading = false : this.loading = true;
        setTimeout(() => {
            this.loading = false;
        }, 2400)

        console.log(this.GLOBAL_PROGRAM_INSTANCE)
        this.connection = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection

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

<style scoped>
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
</style>