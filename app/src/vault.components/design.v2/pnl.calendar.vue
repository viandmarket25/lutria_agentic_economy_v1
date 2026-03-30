<template>
    <div class=" pt-2 py-1 p-1 mt-0 h-full flex flex-col">
        <!-- Calendar Header -->
        <div
            class=" flex-col lg:flex-row gap-y-2 border-theme-layout rounded flex items-center justify-between mb-2 px-1.5 ">
            <div class=" p-0.5 px-1 border rounded flex items-center gap-3">
                <h3 class="text-[12px] font-semibold text-theme-secondary ">{{ currentMonthName }} {{ currentYear }}
                </h3>

                <span class="  text-[10px] text-theme-tertiary   ">
                    <div class=" ml-1 border-theme-lux  px-0 sm:px-0 px-0  lg:px-0  ">
                        <div class=" flex lg:flex lg:justify-between lg:items-center">
                            <span
                                class="  flex  ml-1.5  lg:mt-0 h-[18px] py-1  items-center gap-x-1  px-1.5 text-white/80  rounded-md "
                                href="#">
                                <span class=" text-[10.6px] ">✦</span>
                                <span class=" text-[10px] font-semibold">
                                    {{ totalTradesThisMonth }}
                                </span>
                            </span>
                            <span class=" flex text-[11px] lg:text-[12px]  text-gray-800 dark:text-neutral-200">
                                {{ monthlyProfitLoss >= 0 ? '+' : '' }}${{
                                    monthlyProfitLoss.toLocaleString()
                                }}
                                <span class=" opacity-60 ml-0.5 inline-flex   font-medium text-theme-tertiary ">
                                    .03
                                </span>
                            </span>
                            <span
                                class="  flex  ml-1.5  lg:mt-0 h-[18px] py-1  items-center gap-x-1  px-1.5 text-white/80  rounded-md "
                                href="#">

                                <span class=" text-[10.6px] ">▲</span>
                                <span v-if="false" class=" text-[10px] inline-block size-2">▼</span>
                                <span class=" text-[10px] ">
                                    {{ monthlyWinRate.toFixed(0) }}%
                                </span>
                            </span>

                        </div>
                    </div>
                </span>

            </div>
            <div class="flex items-center gap-1">
                <button @click="previousMonth" class="p-1.5 hover:bg-theme-lux/10 rounded-lg transition-colors">
                    <svg class="w-4 h-4 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button @click="nextMonth" class="p-1.5 hover:bg-theme-lux/10 rounded-lg transition-colors">
                    <svg class="w-4 h-4 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
                <button @click="goToToday"
                    class="ml-1 px-3 py-1 text-xs bg-blue-500/30 hover:bg-blue-500/20 text-blue-400 rounded transition-colors font-semibold">
                    Today
                </button>
            </div>
        </div>

        <!-- Calendar Grid  border-b  gap-x-0.5 gap-y-0.5 overflow-hidden -->
        <div
            class=" space-[0.1px] overflow-hidden   rounded   z-1  border-theme-layout flex-1 grid grid-cols-7 gap-px bg-theme-lux/20 rounded ">
            <!-- Day Headers -->
            <div v-for="day in dayHeaders" :key="day"
                class=" border-l border-b  border-theme-layout bg-theme-secondary/30 text-center text-[11px] font-medium text-theme-tertiary py-0.5">
                {{ day }}
            </div>
            <!-- Calendar Days bg-theme-primary 
       
       'text-[#329a75]' : 'text-theme-primary';
  
          getDayClass(day),

          bg-[#0c240c]  border-[#176a1d]

          bg-[#2d0c10]  border-[#a91830]

          bg-theme-tertiary 


  bg-[#0c240c]   bg-[#2d0c10] 

   bg-columns
       -->
            <div v-for="day in calendarDays" :key="`${day.date}-${day.month}-${day.year}`" :class="[
                '  rounded lg:rounded-none relative min-h-[48px] p-1 transition-all duration-200 cursor-pointer',
                day.netProfit > 0 && day.trades > 0 ? ' bg-theme-tertiary shadow-sm border-[#14c644] ' : '  border-[#a91830]',
                day.trades == 0 ? ' ' : '    '

            ]" @click="handleDayClick(day)" @mouseenter="showTooltip(day)" @mouseleave="hideTooltip()"
                :ref="`day-${day.date}-${day.month}-${day.year}`" :data-calendar-day="true">

                <!-- Day Number -->
                <div class=" border-theme-layout flex items-start justify-end mb-1">
                    <span v-if="false" :class="[
                        'text-xs font-medium leading-none',
                        day.isCurrentMonth ? 'text-theme-primary' : 'text-theme-secondary/40',
                        day.isToday ? 'bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm' : '',
                        day.isSelected ? 'bg-theme-secondary text-theme-primary rounded-full w-5 h-5 flex items-center justify-center text-[10px]' : ''
                    ]">
                        {{ day.date }}
                    </span>
                    <span class=" w-full flex justify-between ">
                        <!---- 
                        day.isCurrentMonth ? 'text-theme-primary' : 'text-theme-secondary/40',
                        day.isToday ? 'bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm' : '',
                        day.isSelected ? 'bg-theme-secondary text-theme-primary rounded-full w-5 h-5 flex items-center justify-center text-[10px]' : ''
                        font-medium
                    -->
                        <span :class="[
                            'text-xs font-medium leading-none',
                            day.isToday ? ' text-blue-500 ' : '',

                        ]">
                            {{ day.date }}
                        </span>
                        <!-- text-theme-tertiary -->
                        <span v-if="day.trades > 0" :class="[
                            'hidden lg:block text-[11px] text-theme-tertiary font-medium leading-none',

                        ]">
                            {{ day.trades }} <svg class=" relative -top-[1px] w-[9px] h-[9px] inline-flex"
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6Z" />
                            </svg>
                        </span>
                    </span>
                </div>

                <span class="  mt-2 w-full flex justify-between ">
                    <span v-if="day.trades > 0" :class="[
                        ' text-[10.5px] lg:text-[12px]  leading-none',
                        day.netProfit > 0 ? 'text-[#329a75]' : ' text-[#dc2626]',
                    ]">
                        ${{ formatNumber(day.netProfit) }}
                    </span>
                </span>

                <!-- Enhanced Tooltip -->
                <div v-if="day.trades > 0 && activeTooltip === `${day.date}-${day.month}-${day.year}`"
                    :ref="`tooltip-${day.date}-${day.month}-${day.year}`" class=" hidden rounded-box z-50 calendar-day-tooltip absolute top-full left-0 mt-1 z-[100]
                    bg-columns border border-theme-layout rounded shadow-2xl p-3 w-[200px] text-xs"
                    @mouseenter="clearTimeout(tooltipTimeout)" @mouseleave="hideTooltip()">
                    <div class="space-y-2">
                        <!-- Date Header -->
                        <div class="flex justify-between items-center border-b border-theme-lux pb-2">
                            <span class="font-medium text-theme-primary">
                                {{ formatDateHeader(day.fullDate) }}
                            </span>
                            <span class="text-theme-secondary">
                                {{ getDayOfWeek(day.fullDate) }}
                            </span>
                        </div>

                        <!-- Trade Breakdown -->
                        <div class="space-y-2 text-[10px]">
                            <div class="flex justify-between">
                                <span class="text-theme-secondary">Win Rate</span>
                                <span class="font-medium">
                                    {{ day.winRate.toFixed(0) }}%
                                </span>
                            </div>

                            <div class="flex justify-between items-center">
                                <span class="text-theme-secondary">Win/Loss Ratio</span>
                                <div class="flex items-center gap-1">
                                    <span class="text-emerald-400 font-medium">{{ day.wins }}W</span>
                                    <span class="text-theme-secondary">/</span>
                                    <span class="text-rose-400 font-medium">{{ day.losses }}L</span>
                                </div>
                            </div>

                            <div class="flex justify-between">
                                <span class="text-theme-secondary">Average Trade</span>
                                <span :class="day.avgTrade >= 0 ? 'text-emerald-400' : 'text-rose-400'"
                                    class="font-medium">
                                    ${{ day.avgTrade.toFixed(2) }}
                                </span>
                            </div>

                            <div class="flex justify-between">
                                <span class="text-theme-secondary">Volume Traded</span>
                                <span class="text-theme-primary font-medium">${{ day.totalVolume.toFixed(0) }}</span>
                            </div>
                        </div>

                        <!-- Best/Worst Trade -->
                        <div class="border-t border-theme-lux pt-2 text-[10px] space-y-1">
                            <div class="flex justify-between">
                                <span class="text-theme-secondary">Best Trade</span>
                                <span class="text-emerald-400 font-medium">+${{ day.bestTrade.toFixed(2) }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-theme-secondary">Worst Trade</span>
                                <span class="text-rose-400 font-medium">${{ day.worstTrade.toFixed(2) }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-theme-secondary">Trade Range</span>
                                <span class="text-theme-primary font-medium">${{ (day.bestTrade -
                                    day.worstTrade).toFixed(2) }}</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
export default {
    name: 'PnlCalendar',
    props: {
        // trades: {
        //     type: Array,
        //     //  required: true,
        //     default: () => []
        // }
    },
    data() {
        return {
            currentDate: new Date(),
            selectedDate: null,
            dayHeaders: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            calendarDays: [],
            activeTooltip: null,
            tooltipTimeout: null,
            trades: []
        }
    },
    computed: {
        currentMonthName() {
            return this.currentDate.toLocaleString('en-US', { month: 'long' });
        },
        currentYear() {
            return this.currentDate.getFullYear();
        },
        totalTradesThisMonth() {
            return this.calendarDays.reduce((sum, day) => sum + day.trades, 0);
        },
        profitableDays() {
            return this.calendarDays.filter(day => day.isCurrentMonth && day.netProfit > 0).length;
        },
        lossDays() {
            return this.calendarDays.filter(day => day.isCurrentMonth && day.netProfit < 0).length;
        },
        activeDays() {
            return this.calendarDays.filter(day => day.isCurrentMonth && day.trades > 0).length;
        },
        monthlyProfitLoss() {
            return this.calendarDays
                .filter(day => day.isCurrentMonth)
                .reduce((sum, day) => sum + day.netProfit, 0);
        },
        monthlyWinRate() {
            const currentMonthTrades = this.calendarDays
                .filter(day => day.isCurrentMonth)
                .reduce((sum, day) => sum + day.trades, 0);
            const currentMonthWins = this.calendarDays
                .filter(day => day.isCurrentMonth)
                .reduce((sum, day) => sum + day.wins, 0);
            return currentMonthTrades > 0 ? (currentMonthWins / currentMonthTrades) * 100 : 0;
        }
    },
    mounted() {
        this.generateFakeTrades(100, 90)
        this.generateCalendar();
        this.setupGlobalClickHandler();
    },

    beforeUnmount() {
        if (this.tooltipTimeout) {
            clearTimeout(this.tooltipTimeout);
        }
        if (this.globalClickHandler) {
            document.removeEventListener('click', this.globalClickHandler);
        }
    },
    watch: {
        trades() {
            this.generateCalendar();
        },
        currentDate() {
            this.generateCalendar();
        }
    },
    methods: {

        generateFakeTrades(count = 100, daysBack = 90) {
            const trades = []
            const symbols = ['BTCUSD', 'ETHUSD', 'SOLUSD', 'XRPUSD', 'ADAUSD', 'DOTUSD', 'LINKUSD', 'AVAXUSD']
            const now = Date.now()

            for (let i = 0; i < count; i++) {
                const daysAgo = Math.random() * daysBack
                const openTime = now - (daysAgo * 24 * 60 * 60 * 1000)
                const tradeDuration = Math.random() * 24 * 60 * 60 * 1000 // 0-24 hours
                const closeTime = openTime + tradeDuration

                // Generate realistic profit/loss with 65% win rate
                const isWin = Math.random() < 0.65
                let profit

                if (isWin) {
                    // Winning trades: $10 to $2000
                    profit = Math.random() * 1990 + 10
                } else {
                    // Losing trades: -$5 to -$800
                    profit = -(Math.random() * 795 + 5)
                }

                const symbol = symbols[Math.floor(Math.random() * symbols.length)]
                const type = Math.random() > 0.5 ? 'buy' : 'sell'
                const volume = Math.random() * 10 + 0.1

                trades.push({
                    id: `trade-${i}`,
                    symbol,
                    type,
                    profit: Math.round(profit * 100) / 100,
                    volume: Math.round(volume * 100) / 100,
                    openTime: Math.floor(openTime),
                    closeTime: Math.floor(closeTime)
                })
            }

            // Sort by close time
            this.trades = trades.sort((a, b) => a.closeTime - b.closeTime)
        },


        formatNumber(num) {
            return new Intl.NumberFormat('en-US', {
                notation: 'compact',
                maximumFractionDigits: 2
            }).format(num);
        },
        generateCalendar() {
            const year = this.currentDate.getFullYear();
            const month = this.currentDate.getMonth();

            // Get first day of month and number of days
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const daysInMonth = lastDay.getDate();
            const startingDayOfWeek = firstDay.getDay();

            // Calculate previous month days to show
            const prevMonth = new Date(year, month - 1, 0);
            const daysFromPrevMonth = startingDayOfWeek;

            const days = [];

            // Previous month days
            for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
                const date = prevMonth.getDate() - i;
                const fullDate = new Date(year, month - 1, date);
                days.push(this.createDayObject(date, fullDate, false));
            }

            // Current month days
            for (let date = 1; date <= daysInMonth; date++) {
                const fullDate = new Date(year, month, date);
                days.push(this.createDayObject(date, fullDate, true));
            }

            // Next month days to fill the grid (6 weeks max)
            const totalCells = Math.ceil(days.length / 7) * 7;
            const remainingDays = totalCells - days.length;
            for (let date = 1; date <= remainingDays; date++) {
                const fullDate = new Date(year, month + 1, date);
                days.push(this.createDayObject(date, fullDate, false));
            }

            this.calendarDays = days;
        },

        createDayObject(date, fullDate, isCurrentMonth) {
            const dayTrades = this.getTradesForDay(fullDate);
            const wins = dayTrades.filter(t => t.profit > 0).length;
            const losses = dayTrades.length - wins;
            const netProfit = dayTrades.reduce((sum, t) => sum + t.profit, 0);
            const totalVolume = dayTrades.reduce((sum, t) => sum + Math.abs(t.profit), 0);
            const bestTrade = dayTrades.length > 0 ? Math.max(...dayTrades.map(t => t.profit)) : 0;
            const worstTrade = dayTrades.length > 0 ? Math.min(...dayTrades.map(t => t.profit)) : 0;

            // Get top symbols for the day
            const symbolCounts = {};
            dayTrades.forEach(trade => {
                symbolCounts[trade.symbol] = (symbolCounts[trade.symbol] || 0) + 1;
            });
            const topSymbols = Object.entries(symbolCounts)
                .map(([symbol, count]) => ({ symbol, count }))
                .sort((a, b) => b.count - a.count);

            return {
                date,
                month: fullDate.getMonth(),
                year: fullDate.getFullYear(),
                fullDate,
                isCurrentMonth,
                isToday: this.isToday(fullDate),
                isSelected: this.selectedDate && this.selectedDate.toDateString() === fullDate.toDateString(),
                trades: dayTrades.length,
                wins,
                losses,
                netProfit,
                totalVolume,
                avgTrade: dayTrades.length > 0 ? netProfit / dayTrades.length : 0,
                winRate: dayTrades.length > 0 ? (wins / dayTrades.length) * 100 : 0,
                bestTrade,
                worstTrade,
                topSymbols
            };
        },

        getTradesForDay(date) {
            if (!this.trades || this.trades.length === 0) {
                return [];
            }

            const dayStart = new Date(date);
            dayStart.setHours(0, 0, 0, 0);
            const dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);

            const dayTrades = this.trades.filter(trade => {
                if (!trade || !trade.closeTime) return false;

                const tradeDate = new Date(trade.closeTime);

                // Check if trade date is valid
                if (isNaN(tradeDate.getTime())) return false;

                // Use local date comparison instead of UTC
                const tradeDateLocal = new Date(tradeDate.getFullYear(), tradeDate.getMonth(), tradeDate.getDate());
                const dayLocal = new Date(date.getFullYear(), date.getMonth(), date.getDate());

                return tradeDateLocal.getTime() === dayLocal.getTime();
            });



            return dayTrades;
        },

        isToday(date) {
            const today = new Date();
            return date.toDateString() === today.toDateString();
        },

        getDayClass(day) {
            let classes = [];

            if (!day.isCurrentMonth) {
                classes.push('opacity-40');
            }

            if (day.trades === 0) {
                classes.push('hover:bg-theme-secondary/10');
            } else {
                if (day.netProfit >= 0) {
                    // classes.push('bg-emerald-500/5 hover:bg-emerald-500/15 border-l-2 border-emerald-500/30');
                } else {
                    // classes.push('bg-rose-500/5 hover:bg-rose-500/15 border-l-2 border-rose-500/30');
                }
            }

            if (day.isToday) {
                // classes.push('ring-1 ring-blue-500/30');
            }

            if (day.isSelected) {
                classes.push('border border-theme-layout ');
            }

            return classes.join(' ');
        },

        getProfitIntensity(day) {
            if (day.trades === 0) return 0;
            const maxProfit = Math.max(...this.calendarDays.map(d => Math.abs(d.netProfit)));
            return maxProfit > 0 ? Math.min(100, (Math.abs(day.netProfit) / maxProfit) * 100) : 0;
        },

        formatDateHeader(date) {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        },

        getDayOfWeek(date) {
            return date.toLocaleDateString('en-US', { weekday: 'long' });
        },

        selectDay(day) {
            this.selectedDate = day.fullDate;
            this.generateCalendar(); // Refresh to update selection
        },

        previousMonth() {
            this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
        },

        nextMonth() {
            this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
        },

        goToToday() {
            this.currentDate = new Date();
            this.selectedDate = new Date();
        },

        getTradeCountBadgeClass(day) {
            if (day.trades >= 10) return 'bg-purple-500/20 text-purple-400';
            if (day.trades >= 5) return 'bg-blue-500/20 text-blue-400';
            if (day.netProfit >= 0) return 'bg-emerald-500/20 text-emerald-400';
            return 'bg-rose-500/20 text-rose-400';
        },

        handleDayClick(day) {
            this.selectDay(day);
            if (day.trades > 0) {
                const dayKey = `${day.date}-${day.month}-${day.year}`;
                if (this.activeTooltip === dayKey) {
                    this.hideTooltip();
                } else {
                    this.showTooltip(day);
                }
            }
        },

        showTooltip(day) {
            if (day.trades === 0) return;
            clearTimeout(this.tooltipTimeout);
            const dayKey = `${day.date}-${day.month}-${day.year}`;
            this.activeTooltip = dayKey;
            // Position tooltip after DOM update
            this.$nextTick(() => {
                this.positionTooltip(day);
            });
        },

        hideTooltip() {
            this.tooltipTimeout = setTimeout(() => {
                this.activeTooltip = null;
            }, 100);
        },

        positionTooltip(day) {
            const dayKey = `${day.date}-${day.month}-${day.year}`;
            const tooltipRef = this.$refs[`tooltip-${dayKey}`];
            const dayRef = this.$refs[`day-${dayKey}`];

            if (!tooltipRef || !dayRef) return;

            const tooltip = Array.isArray(tooltipRef) ? tooltipRef[0] : tooltipRef;
            const dayElement = Array.isArray(dayRef) ? dayRef[0] : dayRef;

            if (!tooltip || !dayElement) return;

            const dayRect = dayElement.getBoundingClientRect();
            const tooltipRect = tooltip.getBoundingClientRect();
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            // Reset positioning
            tooltip.style.left = '0px';
            tooltip.style.right = 'auto';
            tooltip.style.top = '100%';
            tooltip.style.bottom = 'auto';

            // Check if tooltip goes off right edge
            if (dayRect.left + tooltipRect.width > viewportWidth - 20) {
                tooltip.style.left = 'auto';
                tooltip.style.right = '0px';
            }

            // Check if tooltip goes off bottom edge
            if (dayRect.bottom + tooltipRect.height > viewportHeight - 20) {
                tooltip.style.top = 'auto';
                tooltip.style.bottom = '100%';
                tooltip.style.marginTop = '0';
                tooltip.style.marginBottom = '4px';
            }
        },

        setupGlobalClickHandler() {
            this.globalClickHandler = (event) => {
                if (!event.target.closest('.calendar-day-tooltip') &&
                    !event.target.closest('[data-calendar-day]')) {
                    this.activeTooltip = null;
                }
            };
            document.addEventListener('click', this.globalClickHandler);
        }
    }
}
</script>
