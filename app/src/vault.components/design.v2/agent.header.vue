<template>
    <div class=" pb-4 pt-1 px-0 w-full ">
        <label
            class="   px-2  text-[16px] font-bold text-ui-neutral-300  flex items-start transition-colors duration-300 ">
            <br />{{ selectedVault.name }}<br />
        </label>

        <label
            class=" px-2 mt-3 text-[11px] font-medium text-ui-neutral-400  flex items-start transition-colors duration-300 ">
            Quantum BTC Trading Strategy: Precision in Volatility
            Harness Market Momentum with Data-Driven Bitcoin Trading
            Our proprietary Bitcoin trading strategy combines quantitative analysis with
            market sentiment
            it<br /><br />

        </label>

        <span class=" flex-col lg:flex-row font-mono  w-full flex justify-between ">
            <span class="  flex  ">
                <span class=" cursor-pointer relative " v-html="selectedVault.icon"></span>
                <span class="  border px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-purple-400 ">
                    SOL </span> <span
                    class="  border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-red-400 ">
                    MELANIA </span> <span
                    class=" uppercase border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-blue-400 ">
                    Raydium Spot </span>
                <span
                    class=" uppercase border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-ui-neutral-400 ">
                    low Risk </span>
            </span>
            <span class=" mt-1 lg:mt-0 mr-2  flex lg:justify-end  ">
                <span class=" ml-2 text-[10px] lg:ml-8 cursor-pointer relative text-neutral-500 ">
                    70%/WR </span> <span class=" text-[10px] ml-3 cursor-pointer relative text-neutral-500 ">
                    +45/ROI </span> <span class=" text-[10px] ml-1 cursor-pointer relative text-neutral-500 ">

                </span>
            </span>
        </span>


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