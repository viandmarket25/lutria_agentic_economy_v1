<template>
    <div class=" items-center mx-auto pt-2 py-1 p-1 mt-0 h-full flex flex-col">

        <!-- Input -->
        <div class="relative w-[300px] ">
            <textarea
                class=" bg-theme-tertiary w-full p-3 sm:p-4 pb-12 sm:pb-12 block bg-gray-100 border-gray-200 rounded-lg sm:text-sm  "
                placeholder="Talk..."></textarea>

            <!-- Toolbar -->
            <div class="absolute bottom-px inset-x-px p-2 rounded-b-lg ">
                <div class="flex flex-wrap justify-between items-center gap-2">
                    <!-- Button Group -->
                    <div class="flex items-center">
                        <!-- Mic Button -->
                        <button type="button"
                            class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-white focus:z-10 focus:outline-hidden focus:bg-white dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                            <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <rect width="18" height="18" x="3" y="3" rx="2" />
                                <line x1="9" x2="15" y1="15" y2="9" />
                            </svg>
                        </button>
                        <!-- End Mic Button -->

                        <!-- Attach Button -->
                        <button type="button"
                            class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-white focus:z-10 focus:outline-hidden focus:bg-white dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                            <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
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
                            class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-white focus:z-10 focus:outline-hidden focus:bg-white dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                            <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                <line x1="12" x2="12" y1="19" y2="22" />
                            </svg>
                        </button>
                        <!-- End Mic Button -->

                        <!-- Send Button -->
                        <button type="button"
                            class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-white bg-blue-600 hover:bg-blue-500 focus:z-10 focus:outline-hidden focus:bg-blue-500">
                            <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                fill="currentColor" viewBox="0 0 16 16">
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
</template>

<script>
export default {
    name: 'Talk',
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
