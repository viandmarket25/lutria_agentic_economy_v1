<template>
    <div class=" pt-1 px-1.5 w-full overflow-scroll ">

        <div v-if="selectedVault" class=" flex flex-col ">
            <!--- 
            details above funding 
            border-b  -->

            <div class=" lg:mx-0 mx-1 min-h-[170px] mt-[0px]  my-1  rounded-md   ">
                <div class="  pt-1  border-theme-layout pb-1.5  text-xs font-medium text-theme-primary mb-3">
                    <div class="  border-theme-lux   w-full flex  items-center justify-start pl-0.5 ">
                        <!--   ring-[#e4f430]  bg-[#e6f435] -->
                        <div class=" mr-1 shadow-lg bg-[#e6f435] ring-1 ring-[#333333] rounded-[1px] h-4 w-4 ">
                            <span v-if="VTAvatar" class="  mx-auto bg-purple-200 "
                                v-html="VTAvatar({ seed: selectedVault.name }, 'female')"></span>
                        </div>
                        <span class=" text-theme-primary   ">{{ selectedVault.name }}</span>
                        <a v-if="selectedVault.roi > 1000"
                            class=" ml-1 lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-[1px] px-1 text-purple-200 bg-purple-500/70   rounded-md "
                            href="#">
                            <svg class="inline-block size-3.5 self-center" xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24" fill="currentColor">
                                <path fill-rule="evenodd"
                                    d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                                    clip-rule="evenodd" />
                            </svg>
                        </a>
                    </div>
                </div>
                <div class=" mt-3 grid grid-cols-2 gap-1 text-[11px]">
                    <div class="text-theme-tertiary">Balance</div>
                    <div class="text-right text-theme-primary">$2,344.00</div>

                    <div class="text-theme-tertiary">Unrealized PNL</div>
                    <div class="text-right text-theme-primary">$0.00</div>

                    <div class="text-theme-tertiary">Roi, USDC</div>
                    <div class="text-right text-theme-primary">0.00</div>

                    <div class="text-theme-tertiary">Max Drawdown</div>
                    <div class="text-right text-theme-primary">{{ selectedVault.inceptionAPY }}%</div>



                    <div class="text-theme-tertiary">Trades</div>
                    <div class="text-right text-theme-primary">1,203</div>


                    <div class="text-theme-tertiary">Vault explorer</div>
                    <div class="text-right text-theme-primary"> <span
                            class=" flex  justify-end items-center space-x-0.5  flex text-theme-secondary text-[10px]  ">
                            <span>0xA7b68...</span>
                            <Copy :content="'ss'" />
                            <span class=" text-theme-primary text-[11px]  ">
                            </span>
                        </span></div>


                    <div class="text-theme-tertiary">Deposit token</div>
                    <div class="text-right text-theme-primary"> <button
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
                                    <linearGradient id="paint0_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926"
                                        y2="23.2272" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#00FFA3" />
                                        <stop offset="1" stop-color="#DC1FFF" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926"
                                        y2="23.2272" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#00FFA3" />
                                        <stop offset="1" stop-color="#DC1FFF" />
                                    </linearGradient>
                                    <linearGradient id="paint2_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926"
                                        y2="23.2272" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#00FFA3" />
                                        <stop offset="1" stop-color="#DC1FFF" />
                                    </linearGradient>
                                    <clipPath id="clip0_112_1380">
                                        <rect width="24" height="24" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </button></div>


                    <div class="text-theme-tertiary">TVL, USDC</div>
                    <div class="text-right text-theme-primary">0.00</div>

                    <div class="text-theme-tertiary">Age (days)</div>
                    <div class="text-right text-theme-primary">N/A</div>
                </div>

                <div class="mt-2 pt-2 border-t border-b pb-3 border-theme-lux">
                    <div class="flex justify-between text-[11px]">
                        <span class=" flex text-theme-tertiary">Locked until

                        </span>
                        <span class="text-theme-primary">6 months
                            <a class=" ml-1 relative mt-1 lg:mt-0 min-h-3 inline-flex items-center gap-x-1 py-[1px] px-1 text-orange-700 bg-orange-200/70 hover:bg-orange-200 focus:outline-hidden focus:bg-orange-200 rounded-[4px] dark:bg-orange-700 dark:text-orange-100 dark:hover:bg-orange-800 dark:focus:bg-orange-800"
                                href="#">
                                <svg class="inline-block size-2 self-center" xmlns="http://www.w3.org/2000/svg"
                                    width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path
                                        d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                                </svg>
                                <span class="inline-block text-[9px] font-semibold">
                                    locked
                                </span>
                            </a>
                        </span>

                    </div>
                    <div class="flex justify-between text-[11px] mt-0.5">
                        <span class="text-theme-tertiary">Fees</span>
                        <span class="text-theme-primary">0.010% / 0.050%</span>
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