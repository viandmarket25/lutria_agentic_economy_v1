<template>
    <div class="px-0 w-full overflow-scroll mt-0.5">
        <!-- Filters & Actions Bar -->
        <div class="mb-0.5 p-1 px-0">
            <div class="px-0.5 lg:px-0 flex flex-col gap-2">
                <span class="flex justify-between">
                    <div class="flex flex-wrap gap-1">
                        <!-- Search -->
                        <div class="ml-1 relative flex-1 min-w-[250px] max-w-md">
                            <input v-model="filters.search" type="text" placeholder="Search by address or ENS..."
                                class="w-full h-7 pl-9 pr-4 bg-theme-secondary rounded-md text-[12px] text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none" />
                            <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        <!-- Performance Filter -->
                        <div class="relative">
                            <select v-model="filters.performance"
                                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
                                <option value="all">All Performance</option>
                                <option value="profitable">Profitable</option>
                                <option value="losing">Losing</option>
                                <option value="breakeven">Break Even</option>
                            </select>
                            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                            </svg>
                        </div>

                        <!-- Share Range Filter -->
                        <div class="flex items-center gap-2">
                            <span class="text-[11px] text-theme-muted">Share %:</span>
                            <input v-model="filters.minShare" type="number" placeholder="Min"
                                class="w-16 h-6 px-2 bg-theme-primary rounded-md text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
                            <span class="text-[11px] text-theme-muted">-</span>
                            <input v-model="filters.maxShare" type="number" placeholder="Max"
                                class="w-16 h-6 px-2 bg-theme-primary rounded-md text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="ml-4 flex mt-2 lg:mt-0 gap-2 pr-1.5">
                        <button @click="refreshDepositors"
                            class="inline-flex items-center h-[26px] px-1.5 text-[12px] text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover"
                            :disabled="loading">
                            <svg class="w-4 h-4 text-theme-tertiary" :class="{ 'animate-spin': loading }" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </button>
                    </div>
                </span>
            </div>
        </div>

        <!-- Clear Filters -->
        <div class="flex mb-1 p-1 px-0" v-if="hasActiveFilters">
            <div class="pl-2 w-full flex gap-2 items-center">
                <button @click="clearAllFilters"
                    class="inline-flex items-center h-6 px-3 text-[11px] bg-theme-secondary text-theme-muted border border-theme-lux rounded hover:bg-theme-hover">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Clear
                </button>
                <span class="text-[11px] text-theme-muted">
                    {{ filteredDepositors.length }} of {{ depositors.length }} depositors
                </span>
            </div>
        </div>

        <div class="w-full border-theme-lux overflow-hidden">
            <!-- Empty State -->
            <div v-if="filteredDepositors.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
                <table class="w-full text-xs">
                    <tr>
                        <td colspan="6" class="px-4 py-8 text-center text-theme-muted">
                            <div class="flex flex-col items-center">
                                <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <p>No depositors found</p>
                            </div>
                        </td>
                    </tr>
                </table>
            </div>

            <!-- Header -->
            <div v-if="filteredDepositors.length > 0" :class="gridCols"
                class="grid divide-x-theme-table items-center bg-theme-tertiary font-normal text-[10px] text-theme-tertiary border-b border-theme-table">
                <div v-for="header in headers" :key="header" :class="[
                    'py-1',
                    header === 'Address' ? 'pl-4 pr-2 text-left' :
                        ['Deposit Amount', 'Current Value', 'Share %'].includes(header) ? 'px-2 text-right' :
                            ['Join Date', 'P&L'].includes(header) ? 'px-2 text-left' :
                                'px-2 text-left']">
                    <span>{{ header }}</span>
                    <span class="opacity-80" v-if="header.includes('Amount') || header.includes('Value')">(USDC)</span>
                </div>
            </div>

            <!-- Loading State -->
            <template v-if="loading && filteredDepositors.length > 0">
                <div v-for="i in 10" :key="i" :class="gridCols"
                    class="grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
                    <div v-for="j in headers.length" :key="j" class="px-0.5 py-0.5">
                        <div class="h-4 bg-theme-tertiary"></div>
                    </div>
                </div>
            </template>

            <!-- Rows -->
            <transition-group name="depositor-animation" v-if="!loading">
                <div v-for="(depositor, index) in paginatedDepositors" :key="depositor.id" :class="gridCols"
                    class="grid divide-x-theme-table text-theme-secondary items-center text-xs border-b border-theme-table hover:bg-theme-hover transition-all cursor-pointer"
                    @click="openAddressDetails(depositor)">

                    <!-- Address -->
                    <div class="gap-x-2 items-center flex pl-1.5 pr-2 py-1 text-left text-theme-primary">
                        <span class="items-center flex">
                            <div
                                class="w-5 h-5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-2">
                                <span class="text-white text-[8px] font-bold">
                                    {{ depositor.address.slice(2, 4).toUpperCase() }}
                                </span>
                            </div>
                        </span>
                        <div class="flex flex-col">
                            <span class="font-mono text-[11px]">{{ formatAddress(depositor.address) }}</span>
                            <span class="text-[10px] text-theme-muted">{{ depositor.ens || 'No ENS' }}</span>
                        </div>
                    </div>

                    <!-- Deposit Amount -->
                    <div class="px-2 py-1 text-right">
                        <span class="font-medium">
                            ${{ depositor.depositAmount.toLocaleString() }}
                        </span>
                    </div>

                    <!-- Share % -->
                    <div class="px-2 py-1 text-right">
                        <div class="flex items-center justify-end gap-2">
                            <div class="w-12 bg-theme-layout rounded-full h-1.5">
                                <div class="bg-blue-500 h-1.5 rounded-full"
                                    :style="{ width: Math.min(depositor.sharePercent, 100) + '%' }"></div>
                            </div>
                            <span class="text-[11px] font-medium">{{ depositor.sharePercent }}%</span>
                        </div>
                    </div>

                    <!-- Join Date -->
                    <div class="px-2 py-1 text-left">
                        <span class="text-theme-muted text-[11px]">{{ formatDate(depositor.joinDate) }}</span>
                    </div>

                    <!-- Current Value -->
                    <div class="px-2 py-1 text-right">
                        <span class="font-medium">
                            ${{ depositor.currentValue.toLocaleString() }}
                        </span>
                    </div>

                    <!-- P&L -->
                    <div class="px-2 py-1 text-left">
                        <div class="flex items-center gap-1">
                            <svg v-if="depositor.pnl > 0" class="w-3 h-3 text-green-600" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M7 17l9.2-9.2M17 17V7H7" />
                            </svg>
                            <svg v-else-if="depositor.pnl < 0" class="w-3 h-3 text-red-600" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M17 7l-9.2 9.2M7 7v10h10" />
                            </svg>
                            <svg v-else class="w-3 h-3 text-gray-500" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                            </svg>
                            <span :class="getPnLColor(depositor.pnl)" class="font-medium text-[11px]">
                                {{ depositor.pnl >= 0 ? '+' : '' }}{{ depositor.pnl.toFixed(2) }}%
                            </span>
                        </div>
                    </div>
                </div>
            </transition-group>
        </div>

        <!-- Pagination -->
        <div v-if="filteredDepositors.length > 0"
            class="bg-layout lg:w-[500px] fixed lg:bottom-12 bottom-2 right-1 w-full lg:right-10 flex items-center justify-between px-4 py-1 border-t border-theme-layout">
            <div class="flex items-center text-[11px] text-theme-muted">
                <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredDepositors.length) }} of {{
                    filteredDepositors.length }} depositors</span>
            </div>
            <div class="flex items-center space-x-2">
                <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1"
                    class="px-1 py-1 text-sm border-theme-layout rounded-md hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
                    <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                        stroke-width="2.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>
                </button>

                <div class="flex space-x-0.5">
                    <button v-for="page in visiblePages" :key="page" @click="goToPage(page)" :class="[
                        'px-2 py-0.5 text-[11px] border rounded',
                        page === currentPage
                            ? 'border-theme-layout hover:bg-theme-hover text-green-400'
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
</template>

<script>
export default {
    name: 'DepositorsTable',
    props: {
        depositors: {
            type: Array,
            default: () => []
        }
    },
    data() {
        return {
            loading: false,
            gridCols: 'grid-cols-[240px_140px_140px_120px_140px_120px]',
            headers: ['Address', 'Deposit Amount', 'Share %', 'Join Date', 'Current Value', 'P&L'],
            currentPage: 1,
            itemsPerPage: 15,
            filters: {
                search: '',
                performance: 'all',
                minShare: '',
                maxShare: ''
            }
        }
    },
    computed: {
        hasActiveFilters() {
            return this.filters.search !== '' ||
                this.filters.performance !== 'all' ||
                this.filters.minShare !== '' ||
                this.filters.maxShare !== ''
        },
        filteredDepositors() {
            let filtered = [...this.depositors]

            // Apply search filter
            if (this.filters.search) {
                const searchTerm = this.filters.search.toLowerCase()
                filtered = filtered.filter(depositor =>
                    depositor.address?.toLowerCase().includes(searchTerm) ||
                    depositor.ens?.toLowerCase().includes(searchTerm)
                )
            }

            // Apply performance filter
            if (this.filters.performance !== 'all') {
                if (this.filters.performance === 'profitable') {
                    filtered = filtered.filter(depositor => depositor.pnl > 0)
                } else if (this.filters.performance === 'losing') {
                    filtered = filtered.filter(depositor => depositor.pnl < 0)
                } else if (this.filters.performance === 'breakeven') {
                    filtered = filtered.filter(depositor => depositor.pnl === 0)
                }
            }

            // Apply share range filter
            if (this.filters.minShare !== '') {
                const minShare = parseFloat(this.filters.minShare)
                if (!isNaN(minShare)) {
                    filtered = filtered.filter(depositor => depositor.sharePercent >= minShare)
                }
            }
            if (this.filters.maxShare !== '') {
                const maxShare = parseFloat(this.filters.maxShare)
                if (!isNaN(maxShare)) {
                    filtered = filtered.filter(depositor => depositor.sharePercent <= maxShare)
                }
            }

            // Sort by share percentage (highest first)
            filtered.sort((a, b) => b.sharePercent - a.sharePercent)

            return filtered
        },
        paginatedDepositors() {
            const start = (this.currentPage - 1) * this.itemsPerPage
            const end = start + this.itemsPerPage
            return this.filteredDepositors.slice(start, end)
        },
        totalPages() {
            return Math.ceil(this.filteredDepositors.length / this.itemsPerPage)
        },
        startIndex() {
            return (this.currentPage - 1) * this.itemsPerPage
        },
        endIndex() {
            return Math.min(this.startIndex + this.itemsPerPage, this.filteredDepositors.length)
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
        formatAddress(address) {
            return `${address.slice(0, 6)}...${address.slice(-4)}`
        },
        formatDate(dateString) {
            return new Date(dateString).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            })
        },
        getPnLColor(pnl) {
            if (pnl > 0) return 'text-green-600'
            if (pnl < 0) return 'text-red-600'
            return 'text-gray-500'
        },
        openAddressDetails(depositor) {
            // Open address in block explorer
            const explorerUrl = `https://solscan.io/account/${depositor.address}`
            window.open(explorerUrl, '_blank')
        },
        async refreshDepositors() {
            this.loading = true
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                this.$emit('refresh-depositors')
            } catch (error) {
                console.error('Error refreshing depositors:', error)
            } finally {
                this.loading = false
            }
        },
        clearAllFilters() {
            this.filters = {
                search: '',
                performance: 'all',
                minShare: '',
                maxShare: ''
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
.depositor-animation-enter-active {
    transition: all 0.3s ease-out;
}

.depositor-animation-enter-from {
    opacity: 0;
    transform: translateY(10px);
}

.depositor-animation-enter-to {
    opacity: 1;
    transform: translateY(0);
}
</style>