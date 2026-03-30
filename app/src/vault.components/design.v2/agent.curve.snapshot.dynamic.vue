<template>
    <!---  400 -->
    <!-- bg-columns  rounded-box  lg:rounded-box -->
    <div class=" ml-2 px-0.5 flex flex-col   border-theme-layout min-h-[20px]  lg:min-h-[20px]  ">
        <div class="   border-theme-layout relative">
            <div v-if="snapshotContainer" :ref="snapshotContainer"
                class="  mr-4 cursor-pointer max-w-[160px] h-[20px] border-theme-layout  w-full lg:h-[40px] relative">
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
            snapshotContainer: 'Snapshot',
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
        this.snapshotContainer = `${this.snapshotContainer}${Math.random() * 90000}`
        console.log('this.$refs >>>>>>>', this.$refs)
        this.chartData = this.generateMockChartData({
            startDate: "2024-01-01",
            months: 6,
            points: 120,
            startValue: 10000,
            trend: 0.03, // 0.06
            volatility: 0.9185 // 0.15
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
            startDate = "2025-01-01",
            months = 1,
            points = 1,     // total number of data points
            startValue = 400,
            trend = 10.22,     // ~2% monthly growth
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
            const lineColor = this.themeStateStore.theme == 'dark' ? '#707070' : '#404040'
            // #dddddd #9d174d #dc2626

            if (!this.$refs[this.snapshotContainer]) return
            this.chart = createChart(this.$refs[this.snapshotContainer], {
                width: this.$refs[this.snapshotContainer].clientWidth,
                layout: {
                    background: { type: 'solid', color: 'transparent' },
                    textColor: textColor,
                    fontSize: '10'
                },
                // grid: {
                //     vertLines: {
                //         color: '#606060',
                //         style: 2, // 0 = solid, 1 = dotted, 2 = dashed
                //         visible: true,
                //     },
                //     horzLines: {
                //         color: '#606060',
                //         style: 2,
                //         visible: true,
                //     }
                // },
                grid: {
                    vertLines: { visible: false },
                    horzLines: { visible: false },
                },
                rightPriceScale: {
                    visible: false,
                    borderColor: '#333333',
                    borderVisible: false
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
                crosshairMarkerVisible: false,
                crosshairMarkerRadius: 4,
                crosshairMarkerBorderColor: '#dc2626', // #505050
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
                if (this.chart && this.$refs[this.snapshotContainer]) {
                    this.chart.applyOptions({
                        width: this.$refs[this.snapshotContainer].clientWidth,
                    })
                }
            })

            // Hide chart watermark
            setTimeout(() => {
                const logo = this.$refs[this.snapshotContainer]?.querySelector('a#tv-attr-logo')
                if (logo) logo.style.display = 'none'
            }, 100)

            resizeObserver.observe(this.$refs[this.snapshotContainer])
        },
        updateTooltip(param, data) {
            if (!this.$refs[this.snapshotContainer] || !this.chart || !param.point) {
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
            const chartRect = this.$refs[this.snapshotContainer].getBoundingClientRect()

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
