<template>
    <!-- lg:border-l lg:border-r lg:border bg-columns lg:border  -->

    <div class="h-full flex flex-col justify-between sm:justify-center max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">


        <div class="flex flex-1 flex-col gap-4 px-4 py-10">

            <div class=" mx-auto h-full w-full max-w-3xl rounded-xl">

                <!-- h-[550px]  -->
                <span class=" pb-0 px-2  text-[11.5px] overflow-y-scroll ">
                    <!-- Chat Bubble -->
                    <ul v-if="false" class="space-y-5">
                        <!-- Chat -->
                        <li class="max-w-lg flex gap-x-2 sm:gap-x-4 me-11">
                            <div>
                                <!-- Card -->
                                <div class="  border-layer-line rounded-2xl p-4 space-y-3">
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
                                    <div class="inline-block bg-layer rounded p-4 py-3 shadow-2xs">
                                        <p class=" max-w-[400px] text-theme-primary ">
                                            🎯 I Strongly Suspect This:

                                            Your circuit newRoot converted to Uint8Array
                                            is using different endian conversion than your JS tree root.

                                            Because your numbers look completely unrelated — not slightly
                                            off.

                                            That usually means:
                                        </p>
                                    </div>
                                    <!-- End Card -->

                                    <span class="mt-1.5 ms-auto flex items-center gap-x-1 text-xs text-theme-tertiary ">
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
                                <div class=" border-layer-line rounded-2xl p-4 space-y-3">
                                    <p class=" text-foreground">
                                        Bro, dont forget to go to the pet shop 🤥
                                    </p>

                                </div>
                                <!-- End Card -->
                            </div>
                        </li>
                        <!-- End Chat Bubble -->
                        <moneyDrops />
                    </ul>
                    <!-- End Chat Bubble -->
                </span>
            </div>
        </div>
        <!-- End Body -->

        <div class=" rounded-xl bg-layout  sticky bottom-20 z-10  border-layer-line pt-2 pb-3 sm:pt-0 sm:pb-2">

            <!-- Textarea -->
            <div class=" z-40 max-w-4xl mx-auto px-4 sm:px-6 lg:px-0">
                <!-- Input -->
                <div
                    class=" overflow-hidden rounded-md bg-columns border-1.5 border-theme-layout h-[98px] flex flex-col border relative">
                    <div v-if="dropping" class=" border-b px-1.5  -mt-[1.5px]  divide-x-[0.9px] divide-x-theme-table border-theme-layout overflow-hidden
                                     bg-theme-tertiary w-full flex space-x-[0.2px]">
                        <button
                            class=" border-r  border-theme-layout bg-theme-tertiary w-[90px]  px-2 py-2 text-[11.4px] font-medium  text-theme-secondary bg-columns  border-theme-lux hover:bg-theme-secondary  transition-colors">
                            GPT4.5
                        </button>
                    </div>
                    <textarea v-if="!dropping" resizeable="false" class=" h-[50px] text-[12px] p-3 sm:p-4 pb-0  block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="hi, ..."></textarea>

                    <!-- Toolbar -->
                    <div
                        class="  pt-0.5 bg-columns  border-theme-layout mt-3 absolute bottom-px inset-x-px px-2 pb-1.5 rounded-b-lg bg-layer">
                        <div class="flex flex-wrap justify-between items-center gap-2">
                            <!-- Button Group -->
                            <div class="flex items-center">
                                <button @click="startDrop()" :class="dropping ? 'border' : ''"
                                    class=" mr-1 h-[30px] border-theme-layout  bg-theme-tertiary text-theme-primary font-semibold  px-2 py-1 text-[12px] font-medium rounded transition-all duration-200">
                                    <!-- text-[#db2777] -->
                                    <svg :class="dropping ? ' text-red-400 ' : ' text-theme-tertiary opacity-60 '"
                                        class=" w-6 h-6 inline-flex" width="40" height="40" viewBox="0 0 40 40"
                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                            fill="currentColor" />
                                    </svg>
                                </button>



                                <button variant="outline"
                                    class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                                    <!-- text-[#db2777] -->
                                    <svg class="shrink-0 w-5 h-5 " xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                </button>
                            </div>
                            <!-- End Button Group -->

                            <!-- Button Group -->
                            <div class="flex items-center gap-x-1">


                                <!-- <button variant="outline"
                                    class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">  
                                    <svg class="shrink-0 w-5 h-5 " width="18" height="26" viewBox="0 0 18 26"
                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M1.92075 13.5692C1.70495 13.0609 1.11788 12.8237 0.609505 13.0395C0.10113 13.2553 -0.136043 13.8424 0.0797645 14.3508L1.92075 13.5692ZM17.9208 14.3508C18.1366 13.8424 17.8994 13.2553 17.391 13.0395C16.8826 12.8237 16.2956 13.0609 16.0798 13.5692L17.9208 14.3508ZM8.00026 25C8.00026 25.5523 8.44797 26 9.00026 26C9.55254 26 10.0003 25.5523 10.0003 25H8.00026ZM12.823 5.8V10.6H14.823V5.8H12.823ZM5.17755 10.6V5.8H3.17755V10.6H5.17755ZM9.00026 14.4C6.88458 14.4 5.17755 12.6942 5.17755 10.6H3.17755C3.17755 13.8077 5.78892 16.4 9.00026 16.4V14.4ZM12.823 10.6C12.823 12.6942 11.1159 14.4 9.00026 14.4V16.4C12.2116 16.4 14.823 13.8077 14.823 10.6H12.823ZM9.00026 2C11.1159 2 12.823 3.70576 12.823 5.8H14.823C14.823 2.5923 12.2116 0 9.00026 0V2ZM9.00026 0C5.78892 0 3.17755 2.5923 3.17755 5.8H5.17755C5.17755 3.70576 6.88458 2 9.00026 2V0ZM9.00026 18.24C5.81651 18.24 3.08575 16.3136 1.92075 13.5692L0.0797645 14.3508C1.54896 17.8117 4.99016 20.24 9.00026 20.24V18.24ZM16.0798 13.5692C14.9148 16.3136 12.184 18.24 9.00026 18.24V20.24C13.0104 20.24 16.4516 17.8117 17.9208 14.3508L16.0798 13.5692ZM8.00026 19.24V25H10.0003V19.24H8.00026Z"
                                            fill="currentColor" />
                                    </svg>
                                </button> -->
                                <!-- End Mic Button -->

                                <!-- Send Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-box bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:z-10 focus:outline-hidden focus:bg-primary-focus">
                                    <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 24 24" stroke-width="3.5" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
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
</template>

<script>

import moneyDrops from "./money.drops.chat.vue";
import dropdownDropFunds from "../micros/dropdown.drop.funds.vue";
import dropdownTokensInlineChat from "../micros/dropdown.tokens.inline.chat.vue";
import dropdownTokensInline from "../micros/dropdown.tokens.inline.vue";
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
        moneyDrops,
        dropdownDropFunds,
        dropdownTokensInlineChat,
        dropdownTokensInline,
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
            form: {
                recipientAddress: ``,
                amount: 0,
                poolMint: ``,
                proof: ``,
            },
            errors: {},
            dropping: false,
            denominationList: [
                0.15, 0.5, 10, 20, 50, 100, 1000  //
            ],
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
        setPoolDenomination(denomimation) {
            this.form.amount = denomimation;
        },
        startDrop() {
            if (this.dropping == true) {
                this.dropping = false
            } else {
                this.dropping = true
            }
            //alert(this.dropping)
            this.$forceUpdate()

        },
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