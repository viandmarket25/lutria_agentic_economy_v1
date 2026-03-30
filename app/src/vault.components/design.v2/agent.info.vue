<template>
    <div class=" pt-1 px-0.5 w-full  ">

        <div v-if="selectedVault" class=" flex flex-col ">
            <!--- 
            details above funding 
            border-b  -->

            <div class="  lg:mx-0 mx-1 min-h-[170px] mt-[0px]  my-1  rounded-md   ">

                <div class=" mt-3 grid grid-cols-1 gap-1 text-[11px]">
                    <div class=" gap-x-2 flex ">Balance <div class=" text-[10px] text-right text-theme-tertiary">
                            $2,344.00
                        </div>
                    </div>
                    <div class=" gap-x-2 flex ">Unrealized PNL <div class=" text-[10px] text-right text-theme-tertiary">
                            $0.00
                        </div>
                    </div>

                    <div class=" gap-x-2 flex ">Roi, USDC <div class=" text-[10px] text-right text-theme-tertiary">
                            $0.00
                        </div>
                    </div>

                    <div class=" gap-x-2 flex ">Max Drawdown <div class=" text-[10px] text-right text-theme-tertiary">
                            {{ selectedVault.inceptionAPY }}%
                        </div>
                    </div>

                    <div class=" gap-x-2 flex ">Win Rate <div class=" text-[10px] text-right text-theme-tertiary">
                            {{ selectedVault.inceptionAPY }}%
                        </div>
                    </div>

                    <div class=" gap-x-2 flex ">Trades<div class=" text-[10px] text-right text-theme-tertiary">
                            1,203
                        </div>
                    </div>

                    <div class=" gap-x-2 flex items-center ">Agent explorer <div class="text-right text-theme-primary">
                            <span
                                class=" flex  justify-end items-center space-x-0.5  flex text-theme-secondary text-[10px]  ">
                                <span>0xA7b68...</span>
                                <Copy :content="'ss'" />
                                <span class=" text-theme-primary text-[11px]  ">
                                </span>
                            </span>
                        </div>
                    </div>


                    <div class=" gap-x-2 flex items-center ">Agent (Delegate) <div
                            class="text-right text-theme-primary"> <span
                                class=" flex  justify-end items-center space-x-0.5  flex text-theme-secondary text-[10px]  ">
                                <span>0xA7b68...</span>
                                <Copy :content="'ss'" />
                                <span class=" text-theme-primary text-[11px]  ">
                                </span>
                            </span></div>
                    </div>

                    <div class=" gap-x-2 flex items-center ">Owner Authority <div class="text-right text-theme-primary">
                            <span
                                class=" flex  justify-end items-center space-x-0.5  flex text-theme-secondary text-[10px]  ">
                                <span>0xA7b68...</span>
                                <Copy :content="'ss'" />
                                <span class=" text-theme-primary text-[11px]  ">
                                </span>
                            </span>
                        </div>
                    </div>

                    <div class=" gap-x-2 flex items-center ">Agent Treasury <div class="text-right text-theme-primary">
                            <button
                                class="  font-medium inline-flex items-center h-[26px] px-0.5 text-[12px]  text-theme-primary  border-theme-lux rounded-lg ">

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
                                        <linearGradient id="paint0_linear_112_1380" x1="16.2255" y1="-2.15662"
                                            x2="2.97926" y2="23.2272" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#00FFA3" />
                                            <stop offset="1" stop-color="#DC1FFF" />
                                        </linearGradient>
                                        <linearGradient id="paint1_linear_112_1380" x1="16.2255" y1="-2.15662"
                                            x2="2.97926" y2="23.2272" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#00FFA3" />
                                            <stop offset="1" stop-color="#DC1FFF" />
                                        </linearGradient>
                                        <linearGradient id="paint2_linear_112_1380" x1="16.2255" y1="-2.15662"
                                            x2="2.97926" y2="23.2272" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#00FFA3" />
                                            <stop offset="1" stop-color="#DC1FFF" />
                                        </linearGradient>
                                        <clipPath id="clip0_112_1380">
                                            <rect width="24" height="24" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class=" gap-x-2 flex ">Age (days)<div class=" text-[10px] text-right text-theme-tertiary">
                            153
                        </div>
                    </div>
                </div>

                <div class=" border-t border-theme-layout mt-2 pt-2 border-t border-b pb-4 border-theme-lux">
                    <div class="flex justify-between text-[11px]">
                        <span class=" flex text-theme-tertiary">Rent until
                        </span>
                        <span class="text-theme-primary">6 months
                            <a class=" ml-1 relative mt-1 lg:mt-0 min-h-3 inline-flex items-center gap-x-1 py-[1px] px-1 text-purple-700 bg-purple-200/70 hover:bg-orange-200 focus:outline-hidden focus:bg-orange-200 rounded-[4px] "
                                href="#">
                                <svg class="inline-block size-2 self-center" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24" fill="currentColor">
                                    <path fill-rule="evenodd"
                                        d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z"
                                        clip-rule="evenodd" />
                                </svg>
                                <span class="inline-block text-[9px] font-semibold">
                                    Active
                                </span>
                            </a>
                        </span>
                    </div>
                    <div class="flex justify-between text-[11px] mt-0.5">
                        <span class="text-theme-tertiary">Fees</span>
                        <span class="text-theme-primary"></span>
                    </div>
                    <div class="flex justify-between text-[11px] mt-0.5">
                        <span class="text-theme-tertiary">Creation</span>
                        <span class="text-theme-primary">0.04 SOL</span>
                    </div>
                    <div class="flex justify-between text-[11px] mt-0.5">
                        <span class="text-theme-tertiary">Withdrawal</span>
                        <span class="text-theme-primary">0.04 SOL/ 0.000%</span>
                    </div>
                    <div class="flex justify-between text-[11px] mt-0.5">
                        <span class="text-theme-tertiary">Transaction (gas) </span>
                        <span class="text-theme-primary">~0.00005 SOL</span>
                    </div>
                </div>
            </div>


        </div>


    </div>
</template>

<script>

import Copy from '../micros/copy.vue';

export default {
    name: 'VaultTable',
    components: {

        Copy,
    },
    props: {
        callback: {
            type: Function,
            required: false,
        },
        selectedVault: {
            type: Object,
            required: false,
        }

    },
    async mounted() {
        this.vaults ? this.loading = false : this.loading = true;
        setTimeout(() => {
            this.loading = false;
        }, 2400)
    },
    data() {
        return {
            loading: true,
            gridCols: 'grid-cols-[360px_200px_120px_240px_180px_160px_80px]',
            headers: ['Farm', 'Description', 'ROI', 'Lockup / Locked Until', 'TVL / Cap', 'Your Balance', 'Age'],
            currentPage: 1,
            itemsPerPage: 25,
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