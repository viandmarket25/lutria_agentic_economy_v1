<template>
    <!---  400 -->
    <!-- bg-columns  rounded-box  lg:rounded-box -->
    <div :class="PATTERNS.P_GRID"
        class="  px-0.5 flex flex-col   border-theme-layout min-h-[100px]  lg:min-h-[170px] rounded-box  lg:rounded-box ">
        <div class="  mt-2 border-theme-layout relative">
            <div ref="chartContainer"
                class="  cursor-pointer h-[110px] border-theme-layout  w-full lg:h-[140px] relative">
            </div>
            {{ theme }}
            <!-- Custom Tooltip  left: tooltipData.x + 'px',
                top: (tooltipData.y - 28) + 'px',     position: 'fixed', -->
            <div v-if="tooltipData.visible" :style="{
                zIndex: 9999,
                pointerEvents: 'none'
            }" class="pointer-events-none">
                <div :class="themeStateStore.theme == 'dark' ? ' border-theme-lux   text-theme-primary' : ' '"
                    class=" border z-50 shadow-sm rounded absolute top-0 left-0.5  border-theme-layout gap-x-2 items-center  flex lg:flex-row flex-col  p-[1px] px-0.5 min-w-[160px] ">
                    <div class="text-right flex items-center space-x-1 text-theme-primary ">
                        <div class=" relative text-[11px] "></div>
                        <span
                            class=" hover:text-neutral-300  cursor-pointer mb-1  mr-3  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                            <div class="flex lg:mb-0.5 px-0">
                                <div
                                    class="relative -bottom-[1px] h-[24px] flex items-center mr-2 border-theme-layout px-0 sm:px-0 px-0 lg:px-0">
                                    <div class="flex lg:flex lg:justify-between lg:items-center">
                                        <div class="text-right flex items-center space-x-1 text-theme-primary">
                                            <span class=" flex items-center  mr-1  rounded-md  px-1">
                                                <div
                                                    class="  border border-theme-layout hover:border-theme-layout  mr-2 cursor-pointer ml-0.5 bg-theme-secondary overflow-hidden h-[20px] w-[20px] rounded-md">
                                                    <span v-if="TRAvatar" class=" mx-auto bg-purple-200 "
                                                        v-html="TRAvatar({ seed: 'trader12334..' }, 'female')"></span>
                                                </div>

                                                <!-- :class="themeStateStore.theme == 'dark' ? 'text-white' : 'text-gray-900'" -->
                                                <div class=" flex text-[11px] font-medium text-ui-neutral-300 ">
                                                    <div class="mr-2 text-[11px] text-theme-tertiary ">{{
                                                        tooltipData.date }}</div>
                                                    ${{ tooltipData.value?.toLocaleString() }}
                                                </div>
                                                <div class=" ml-2 flex items-center gap-1">
                                                    <span
                                                        :class="tooltipData.change >= 0 ? 'text-green-500' : 'text-red-400'"
                                                        class="text-[11px] font-medium">
                                                        {{ tooltipData.change >= 0 ? '+' : '' }}{{
                                                            tooltipData.change?.toFixed(1) }}%
                                                    </span>
                                                    <span class="text-[11px] text-gray-400">vs prev</span>
                                                </div>

                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </span>


                    </div>

                </div>
            </div>
        </div>

        <div class="  mt-0.5 flex justify-between items-center mb-1 px-0 lg:px-0.5 ">
            <div class=" ml-1 border-theme-lux  px-0 py-1 sm:px-0 px-0  lg:px-0 lg:py-1 ">
                <div class=" flex lg:flex lg:justify-between lg:items-center">
                    <span class=" flex text-[12px] lg:text-[14px]  font-medium text-gray-800 dark:text-neutral-200">
                        $403,999
                        <span class=" opacity-60 ml-0.5 inline-flex   font-medium text-theme-tertiary ">
                            .03
                        </span>
                        <span
                            class=" border flex  ml-1.5  lg:mt-0 h-[18px] py-1   items-center gap-x-1  px-1.5 text-green-500 bg-theme-secondary "
                            href="#">
                            <span class=" text-[10.6px] mb-[1px] ">▲</span>
                            <span v-if="false" class=" text-[10px] inline-block size-2">▼</span>
                            <span class=" text-[10px] font-semibold">
                                3.66%
                            </span>
                        </span>
                    </span>

                </div>
            </div>

            <!-- Period Selector -->
            <div class=" border  border-theme-layout  flex gap-1  rounded p-0 px-0.5 lg:px-3 ">
                <button v-for="period in periods" :key="period.value" @click="selectedPeriod = period.value" :class="[
                    ' px-1.5 lg:px-2.5 py-1 text-[11px] rounded transition-all duration-200',
                    selectedPeriod === period.value
                        ? ' font-bold border-theme-layout bg-theme-secondary text-theme-secondary '
                        : 'opacity-50 text-theme-tertiary hover:text-theme-primary hover:bg-theme-secondary/10'
                ]">
                    {{ period.label }}
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { createChart } from 'lightweight-charts'
import { themeStore } from '@/stores/theme.js'

export default {
    name: 'GrowthChart',
    props: {

    },
    data() {
        return {
            chartData: null,
            themeStateStore: themeStore(),
            chart: null,
            lineSeries: null,
            selectedPeriod: 'ALL',
            periods: [
                { label: '24H', value: '24H' },
                { label: '1W', value: '1W' },
                { label: '1M', value: '1M' },
                { label: '3M', value: '3M' },
                { label: '1Y', value: '1Y' },
                { label: 'ALL', value: 'ALL' }
            ],
            tooltipData: {
                visible: false,
                x: 0,
                y: 0,
                date: '',
                value: 0,
                change: 0
            }
        }
    },
    computed: {
        filteredChartData() {
            if (!this.chartData || this.chartData.length === 0) return []

            const now = new Date()
            let cutoffDate = new Date()

            switch (this.selectedPeriod) {
                case '24H':
                    cutoffDate.setHours(now.getHours() - 24)
                    break
                case '1W':
                    cutoffDate.setDate(now.getDate() - 7)
                    break
                case '1M':
                    cutoffDate.setMonth(now.getMonth() - 1)
                    break
                case '3M':
                    cutoffDate.setMonth(now.getMonth() - 3)
                    break
                case '1Y':
                    cutoffDate.setFullYear(now.getFullYear() - 1)
                    break
                case 'ALL':
                    return this.chartData
                default:
                    return this.chartData
            }

            return this.chartData.filter(item => new Date(item.time) >= cutoffDate)
        }
    },
    watch: {
        filteredChartData: {
            handler() {
                this.updateChartData()
            },
            deep: true
        },
        theme: {
            handler(newTheme) {
                // Update color classes
                //alert(newTheme)
                // document.documentElement.classList.toggle('dark', newTheme === 'dark')
                // this.chartStore.setTheme(newTheme)
                //  this.themeStateStore.setTheme(newTheme);
            },
            immediate: true
        }
    },
    mounted() {
        // Generate data first
        this.chartData = this.generateMockChartData({
            startDate: "2024-01-01",
            months: 12,
            points: 120,
            startValue: 10000,
            trend: 2.06, // 0.06
            volatility: 0.5185 // 0.15
        });
        // Initialize chart after data is ready
        this.$nextTick(() => {
            this.initChart();
        });

        this.themeStateStore.theme = 'dark'
    },
    beforeUnmount() {
        if (this.chart) {
            this.chart.remove()
        }
    },
    methods: {
        formatVolume(vol) {
            //return 'm'
            if (vol >= 1e9) {
                return `${(vol / 1e9).toFixed(1)}B`;
            } else if (vol >= 1e6) {
                return `${(vol / 1e6).toFixed(1)}M`;
            } else if (vol >= 1e3) {
                return `${(vol / 1e3).toFixed(1)}K`;
            }
            if (vol <= 0) {
                return vol.toFixed();
            }

            return (vol = 0 ? 0 : vol.toFixed(3));
        },
        generateMockChartData({
            startDate = "2024-01-01",
            months = 12,
            points = 10,     // total number of data points
            startValue = 45000,
            trend = 0.22,     // ~2% monthly growth
            volatility = 10.01  // randomness ±10%
        } = {}) {
            const chartData = [];
            let currentValue = startValue;

            const start = new Date(startDate);
            const end = new Date(start);
            end.setMonth(end.getMonth() + months);

            const totalTime = end.getTime() - start.getTime();

            for (let i = 0; i < points; i++) {
                // Pick a time evenly spaced with slight randomness
                const t = (i / (points - 1)) * totalTime;
                const date = new Date(start.getTime() + t + (Math.random() - 0.5) * (totalTime / points) * 0.3);

                // Apply trend + volatility gradually
                const progress = i / (points - 1); // 0 → 1 over the whole range
                const monthlySteps = progress * months;
                const drift = startValue * (1 + trend) ** monthlySteps;

                const randomFactor = 1 + (Math.random() * 2 - 1) * volatility;
                currentValue = Math.max(1000, Math.round(drift * randomFactor));

                chartData.push({
                    time: date.toISOString().split("T")[0],
                    value: currentValue
                });
            }

            // Sort by time
            chartData.sort((a, b) => new Date(a.time) - new Date(b.time));

            return chartData;
        },

        initChart() {
            const textColor = this.themeStateStore.theme == 'dark' ? '#888888' : '#374151'
            const lineColor = this.themeStateStore.theme == 'dark' ? '#808080' : '#404040'
            // #dddddd #9d174d #dc2626

            if (!this.$refs.chartContainer) return

            this.chart = createChart(this.$refs.chartContainer, {
                width: this.$refs.chartContainer.clientWidth,
                layout: {
                    background: { type: 'solid', color: 'transparent' },
                    textColor: textColor,
                    fontSize: '10'
                },
                // grid: {
                //     vertLines: {
                //         color: '#606060',
                //         style: 0, // 0 = solid, 1 = dotted, 2 = dashed
                //         visible: true,
                //     },
                //     horzLines: {
                //         color: '#606060',
                //         style: 0,
                //         visible: true,
                //     }
                // },
                grid: {
                    vertLines: { visible: false },
                    horzLines: { visible: false },
                },
                rightPriceScale: {
                    visible: true,
                    borderColor: '#333333',
                    borderVisible: true
                },
                leftPriceScale: {
                    visible: false,
                },
                timeScale: {
                    visible: false,
                    borderVisible: false,
                    fixLeftEdge: true,
                    fixRightEdge: true,
                },
                crosshair: {
                    mode: 1,
                    vertLine: {
                        width: 0.8,
                        color: lineColor,
                        style: 0,
                    },
                    horzLine: {
                        visible: false,
                    },
                },
                handleScroll: false,
                handleScale: false,
            })

            this.lineSeries = this.chart.addLineSeries({
                priceLineVisible: false,
                color: lineColor,
                lineWidth: 1.0,
                crosshairMarkerVisible: true,
                crosshairMarkerRadius: 4,
                crosshairMarkerBorderColor: '#efefef', // #505050 #dc2626
                crosshairMarkerBackgroundColor: '#303030',
                priceFormat: {
                    type: 'custom',
                    formatter: (price) => this.formatVolume(price), // Ensures full precision (5 decimal places)
                },
            })

            // Set initial data
            if (this.filteredChartData && this.filteredChartData.length > 0) {
                this.lineSeries.setData(this.filteredChartData)
                this.chart.timeScale().fitContent()
            }

            // Subscribe to crosshair move events
            this.chart.subscribeCrosshairMove((param) => {
                if (!param) {
                    this.hideTooltip()
                    return
                }

                if (param.time && param.point) {
                    let data = null

                    // Try to get data from seriesData Map if it exists
                    if (param.seriesData && param.seriesData instanceof Map) {
                        data = param.seriesData.get(this.lineSeries)

                        // If not found, try iterating through the Map
                        if (!data && param.seriesData.size > 0) {
                            // Get the first available series data
                            const firstEntry = param.seriesData.values().next().value
                            if (firstEntry) {
                                data = firstEntry
                            }
                        }
                    }

                    // Fallback: get data directly from our chart data array
                    if (!data && param.time) {
                        // Convert param.time to string format for comparison
                        let timeStr
                        if (typeof param.time === 'string') {
                            timeStr = param.time
                        } else if (typeof param.time === 'number') {
                            // Unix timestamp
                            timeStr = new Date(param.time * 1000).toISOString().split('T')[0]
                        } else {
                            timeStr = new Date(param.time).toISOString().split('T')[0]
                        }

                        // Find exact match first
                        let closestPoint = this.filteredChartData.find(item => {
                            const itemTime = typeof item.time === 'string'
                                ? item.time
                                : new Date(item.time * 1000).toISOString().split('T')[0]
                            return itemTime === timeStr
                        })

                        // If no exact match, find closest by date
                        if (!closestPoint && this.filteredChartData.length > 0) {
                            const targetDate = new Date(timeStr).getTime()
                            let minDiff = Infinity

                            for (const item of this.filteredChartData) {
                                const itemDate = new Date(item.time).getTime()
                                const diff = Math.abs(itemDate - targetDate)
                                if (diff < minDiff) {
                                    minDiff = diff
                                    closestPoint = item
                                }
                            }
                        }

                        if (closestPoint) {
                            data = { value: closestPoint.value, time: closestPoint.time }
                        }
                    }

                    if (data && data.value !== undefined) {
                        this.updateTooltip(param, data)
                    } else {
                        this.hideTooltip()
                    }
                } else {
                    this.hideTooltip()
                }
            })

            const resizeObserver = new ResizeObserver(() => {
                if (this.chart && this.$refs.chartContainer) {
                    this.chart.applyOptions({
                        width: this.$refs.chartContainer.clientWidth,
                    })
                }
            })

            // Hide chart watermark
            setTimeout(() => {
                const logo = this.$refs.chartContainer?.querySelector('a#tv-attr-logo')
                if (logo) logo.style.display = 'none'
            }, 100)

            resizeObserver.observe(this.$refs.chartContainer)
        },
        updateTooltip(param, data) {
            if (!this.$refs.chartContainer || !this.chart || !param.point) {
                return
            }

            // Find the data point - param.time might be a string or timestamp
            let timeStr
            if (typeof param.time === 'string') {
                timeStr = param.time
            } else if (typeof param.time === 'number') {
                // Convert Unix timestamp to date string
                timeStr = new Date(param.time * 1000).toISOString().split('T')[0]
            } else {
                timeStr = new Date(param.time).toISOString().split('T')[0]
            }

            const currentIndex = this.filteredChartData.findIndex(item => {
                const itemTime = typeof item.time === 'string'
                    ? item.time
                    : new Date(item.time * 1000).toISOString().split('T')[0]
                return itemTime === timeStr
            })

            const previousValue = currentIndex > 0 ? this.filteredChartData[currentIndex - 1].value : data.value
            const change = ((data.value - previousValue) / previousValue) * 100

            // Use fixed positioning - get absolute screen coordinates
            // Use the chartContainer ref directly instead of chart.container()
            const chartRect = this.$refs.chartContainer.getBoundingClientRect()

            // param.point is relative to the chart canvas, convert to screen coordinates
            const x = param.point.x + chartRect.left
            const y = param.point.y + chartRect.top

            // Format date
            let dateStr
            try {
                if (typeof param.time === 'string') {
                    dateStr = new Date(param.time).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    })
                } else if (typeof param.time === 'number') {
                    dateStr = new Date(param.time * 1000).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    })
                } else {
                    dateStr = new Date(param.time).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    })
                }
            } catch (e) {
                dateStr = timeStr
            }

            this.tooltipData = {
                visible: true,
                x: x,
                y: y,
                date: dateStr,
                value: data.value,
                change: change
            }
        },
        hideTooltip() {
            // this.tooltipData.visible = false
        },
        updateChartData() {
            if (this.lineSeries && this.filteredChartData.length > 0) {
                this.lineSeries.setData(this.filteredChartData)
                this.chart.timeScale().fitContent()
            }
        }
    }
}
</script>
