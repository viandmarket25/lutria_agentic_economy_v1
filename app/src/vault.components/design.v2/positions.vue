<template>
    <div class=" pb-4 px-0 w-full lg:w-full overflow-scroll mt-0.5">
        <!-- Filters & Actions Bar -->
        <div v-if="false" class="mb-0.5 p-1 px-0">
            <div class="px-0.5 lg:px-0 flex flex-col gap-2">
                <span class="flex justify-between">
                    <div class="flex flex-wrap gap-1">
                        <!-- Search -->
                        <div class="ml-0.5 relative flex-1 min-w-[250px] max-w-md">
                            <input v-model="filters.search" type="text" placeholder="Search by token or address..."
                                class="w-full h-7 pl-9 pr-4 bg-theme-secondary rounded-md text-[12px] text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none" />
                            <svg class="absolute left-3 top-1.5 w-4 h-4 text-theme-muted" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        <!-- Status Filter -->
                        <div class="relative">
                            <select v-model="filters.status"
                                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="closed">Closed</option>
                                <option value="liquidated">Liquidated</option>
                            </select>
                            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        <!-- PnL Filter -->
                        <div class="relative">
                            <select v-model="filters.pnl"
                                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
                                <option value="all">All PnL</option>
                                <option value="profit">Profit</option>
                                <option value="loss">Loss</option>
                            </select>
                            <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        <!-- Size Range Filter -->
                        <div class="flex items-center gap-2">
                            <span class="text-[11px] text-theme-muted">Size:</span>
                            <input v-model="filters.minSize" type="number" placeholder="Min"
                                class="w-16 h-6 px-2 bg-theme-primary rounded-md text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
                            <span class="text-[11px] text-theme-muted">-</span>
                            <input v-model="filters.maxSize" type="number" placeholder="Max"
                                class="w-16 h-6 px-2 bg-theme-primary rounded-md text-[11px] text-theme-primary border border-theme-lux focus:ring-1 focus:ring-gray-600 outline-none" />
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="ml-4 flex mt-2 lg:mt-0 gap-2 pr-1.5">
                        <button @click="refreshPositions"
                            class="inline-flex items-center h-[26px] px-1.5 text-[12px] text-theme-primary border-theme-layout rounded-md hover:bg-theme-hover"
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
        <div class="flex mb-1 p-1 px-0" v-if="false && hasActiveFilters">
            <div class="pl-2 w-full flex gap-2 items-center">
                <button @click="clearAllFilters"
                    class="inline-flex items-center h-6 px-3 text-[11px] bg-theme-secondary text-theme-muted border border-theme-lux rounded hover:bg-theme-hover">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Clear
                </button>
                <span class="text-[11px] text-theme-muted">
                    {{ filteredPositions.length }} of {{ positions.length }} positions
                </span>
            </div>
        </div>

        <div class="w-full border-theme-lux overflow-hidden">
            <!-- Empty State -->
            <div v-if="filteredPositions.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
                <table class="w-full text-xs">
                    <tr>
                        <td colspan="6" class="px-4 py-8 text-center text-theme-muted">
                            <div class="flex flex-col items-center">
                                <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                                <p>No positions found</p>
                            </div>
                        </td>
                    </tr>
                </table>
            </div>

            <!-- Header -->
            <div v-if="filteredPositions.length > 0" :class="gridCols"
                class="rounded-md grid items-center font-normal text-[10px] text-theme-tertiary">
                <div v-for="header in headers" :key="header" :class="[
                    'py-1',
                    header === 'Position' ? 'pl-4 pr-2 text-left' :
                        header === 'Status' ? 'px-2 text-left' :
                            ['Size', 'PnL', 'Leverage'].includes(header) ? 'px-2 text-right' :
                                ['Coin', 'Entry Price', 'Current Price'].includes(header) ? 'px-2 text-left' :
                                    'px-2 text-left']">
                    <span>{{ header }}</span>
                </div>
            </div>

            <!-- Loading State -->
            <template v-if="loading && filteredPositions.length > 0">
                <div v-for="i in 10" :key="i" :class="gridCols"
                    class="grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
                    <div v-for="j in headers.length" :key="j" class="px-0.5 py-0.5">
                        <div class="h-4 bg-theme-tertiary"></div>
                    </div>
                </div>
            </template>

            <!-- Rows -->
            <transition-group name="position-animation" v-if="!loading">
                <div v-for="(position, index) in paginatedPositions" :key="position.id"
                    :class="[gridCols, index % 2 == 0 ? ' bg-ui-neutral-900 ' : '',]"
                    class="grid divide-x-theme-layout text-theme-secondary items-center text-xs border-theme-layout hover:bg-theme-hover transition-all cursor-pointer"
                    @click="openPositionDetails(position)">

                    <!-- Token -->
                    <div class="px-2 py-1 text-left">
                        <div class="flex items-center gap-2">
                            <span class="font-medium">{{ position.tokenSymbol }}</span>
                        </div>
                    </div>

                    <!-- Side -->
                    <div class="px-2 py-1 text-left">
                        <div class="flex items-center gap-2">
                            <span :class="[position.side == 'buy' ? 'text-green-600' : 'text-red-400']" class=" ">{{
                                position.side == 'buy' ? 'Long' : 'Short' }}</span>
                        </div>
                    </div>

                    <!-- Size -->
                    <div class="px-2 py-1 text-right">
                        <span class="font-medium">
                            ${{ position.size.toLocaleString() }}
                        </span>
                    </div>

                    <!-- Entry Price -->
                    <div class="px-2 py-1 text-left">
                        <span class="text-theme-muted text-[11px]">
                            ${{ position.entryPrice.toFixed(2) }}
                        </span>
                    </div>

                    <!-- Current Price -->
                    <div class="px-2 py-1 text-left">
                        <span class="text-theme-muted text-[11px]">
                            ${{ position.currentPrice.toFixed(2) }}
                        </span>
                    </div>

                    <!-- PnL -->
                    <div class="px-2 py-1 text-right">
                        <span :class="getPnLColor(position.pnl)" class="font-medium">
                            {{ position.pnl >= 0 ? '+' : '' }}{{ position.pnl.toFixed(2) }}%
                        </span>
                    </div>

                    <!-- Leverage -->
                    <div class="px-2 py-1 text-right">
                        <span class="text-theme-muted">
                            {{ position.leverage }}x
                        </span>
                    </div>
                </div>
            </transition-group>
        </div>

        <!-- Pagination -->
        <div v-if="filteredPositions.length > 0"
            class="rounded-md mt-2 bg-layout lg:bottom-12 bottom-2 right-1 w-full lg:w-full lg:right-2 flex items-center justify-between px-2 py-1 border-theme-layout">
            <div class="flex items-center text-[11px] text-theme-muted">
                <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredPositions.length) }} of {{
                    filteredPositions.length }} positions</span>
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
                        'px-2 py-0.5 text-[11px] border rounded bg-columns ',
                        page === currentPage
                            ? 'border-theme-layout hover:bg-theme-hover text-theme-primary '
                            : ' opacity-50 border-theme-layout hover:bg-theme-hover text-theme-tertiary'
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
    name: 'PositionsTable',
    props: {
        positions: {
            type: Array,
            default: () => []
        }
    },
    data() {
        return {
            loading: false,
            gridCols: 'grid-cols-[120px_120px_120px_190px_130px_120px_130px]',
            headers: ['Coin', 'Side', 'Size', 'Entry Price', 'Current Price', 'PnL', 'Leverage'],
            currentPage: 1,
            itemsPerPage: 15,
            filters: {
                search: '',
                status: 'all',
                pnl: 'all',
                minSize: '',
                maxSize: ''
            }
        }
    },
    computed: {
        hasActiveFilters() {
            return this.filters.search !== '' ||
                this.filters.status !== 'all' ||
                this.filters.pnl !== 'all' ||
                this.filters.minSize !== '' ||
                this.filters.maxSize !== ''
        },
        filteredPositions() {
            let filtered = [...this.positions]

            // Apply search filter
            if (this.filters.search) {
                const searchTerm = this.filters.search.toLowerCase()
                filtered = filtered.filter(pos =>
                    pos.id?.toLowerCase().includes(searchTerm) ||
                    pos.tokenSymbol?.toLowerCase().includes(searchTerm)
                )
            }

            // Apply status filter
            if (this.filters.status !== 'all') {
                filtered = filtered.filter(pos => pos.status === this.filters.status)
            }

            // Apply PnL filter
            if (this.filters.pnl !== 'all') {
                if (this.filters.pnl === 'profit') {
                    filtered = filtered.filter(pos => pos.pnl > 0)
                } else if (this.filters.pnl === 'loss') {
                    filtered = filtered.filter(pos => pos.pnl < 0)
                }
            }

            // Apply size range filter
            if (this.filters.minSize !== '') {
                const minSize = parseFloat(this.filters.minSize)
                if (!isNaN(minSize)) {
                    filtered = filtered.filter(pos => pos.size >= minSize)
                }
            }
            if (this.filters.maxSize !== '') {
                const maxSize = parseFloat(this.filters.maxSize)
                if (!isNaN(maxSize)) {
                    filtered = filtered.filter(pos => pos.size <= maxSize)
                }
            }

            // Sort by size (largest first)
            filtered.sort((a, b) => b.size - a.size)

            return filtered
        },
        paginatedPositions() {
            const start = (this.currentPage - 1) * this.itemsPerPage
            const end = start + this.itemsPerPage
            return this.filteredPositions.slice(start, end)
        },
        totalPages() {
            return Math.ceil(this.filteredPositions.length / this.itemsPerPage)
        },
        startIndex() {
            return (this.currentPage - 1) * this.itemsPerPage
        },
        endIndex() {
            return Math.min(this.startIndex + this.itemsPerPage, this.filteredPositions.length)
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
        formatId(id) {
            return `#${id.slice(0, 6)}`
        },
        getStatusColor(status) {
            switch (status) {
                case 'active':
                    return 'bg-green-100 text-green-800'
                case 'closed':
                    return 'bg-gray-100 text-gray-800'
                case 'liquidated':
                    return 'bg-red-100 text-red-800'
                default:
                    return 'bg-gray-100 text-gray-800'
            }
        },
        getPnLColor(pnl) {
            return pnl >= 0 ? 'text-green-600' : 'text-red-600'
        },
        openPositionDetails(position) {
            // Open position details in a modal or new view
            this.$emit('position-selected', position)
        },
        async refreshPositions() {
            this.loading = true
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                this.$emit('refresh-positions')
            } catch (error) {
                console.error('Error refreshing positions:', error)
            } finally {
                this.loading = false
            }
        },
        clearAllFilters() {
            this.filters = {
                search: '',
                status: 'all',
                pnl: 'all',
                minSize: '',
                maxSize: ''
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
.position-animation-enter-active {
    transition: all 0.3s ease-out;
}

.position-animation-enter-from {
    opacity: 0;
    transform: translateY(10px);
}

.position-animation-enter-to {
    opacity: 1;
    transform: translateY(0);
}
</style>