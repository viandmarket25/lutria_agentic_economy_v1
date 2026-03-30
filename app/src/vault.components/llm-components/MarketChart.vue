<template>
    <!-- class="border border-theme-lux mr-1 bg-theme-tertiary mb-2 mt-1 rounded w-[700px] cursor-pointer pb-4 pt-1 px-0" -->
    <div class="w-full max-w-[660px] bg-theme-tertiary rounded  border-theme-lux  cursor-pointer pb-3 pt-1 px-0 ">
        <div class="px-0">
            <div class=" px-2 flex items-start justify-between gap-4">
                <!-- <div>
                    <label
                        class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        {{ headerMeta.symbol }}
                    </label>
                    <label
                        class="mt-2 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        {{ headerMeta.timeframe }} · live candles
                    </label>
                </div> -->
                <div
                    class=" px-0.5 w-full flex flex-row justify-between items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">

                    <div class="flex items-center gap-2 text-[11px]">
                        <div
                            class="flex items-center justify-between text-[10px] tracking-[0.22em] text-ui-neutral-400">
                        </div>
                        <span class="text-ui-neutral-300">{{ lastCandle.close }}</span>
                        <span :style="priceDeltaStyle">
                            {{ priceDelta.value }}
                        </span>
                    </div>
                    <span class="border px-1.5 text-[10px] font-medium text-green-500">bullish</span>
                </div>
            </div>

            <div class=" px-2 mt-2 flex flex-wrap items-center gap-1 text-[10px] text-ui-neutral-400">
                <sol class=" text-ui-neutral-300 " />
                <span class=" py-1 border px-1.5 text-[10px] font-medium text-green-500"> {{ headerMeta.symbol }}</span>
                <span class=" py-1 border px-1.5 text-[10px] font-medium text-ui-neutral-400"> {{ headerMeta.timeframe
                }} ·
                    SNAPSHOT . at {{
                        lastCandleTime
                    }}</span>


                <div class="inline-flex items-center gap-2  border border-theme-layout bg-theme-tertiary px-2 py-1">
                    <span>O: <span :style="candleColorStyle">{{ lastCandle.open }}</span></span>
                    <span>H: <span :style="candleColorStyle">{{ lastCandle.high }}</span></span>
                    <span>L: <span :style="candleColorStyle">{{ lastCandle.low }}</span></span>
                    <span>C: <span :style="candleColorStyle">{{ lastCandle.close }}</span></span>
                    <span>Vol: <span :style="candleColorStyle">{{ lastCandle.volume }}</span></span>
                </div>
            </div>

            <!-- <div class=" rounded bg-columns border mt-0.5  border-theme-layout  p-0 ">

                <div class="mt-2">
                    <div ref="chartContainer" class="h-[200px] w-full"></div>
                </div>
            </div> -->

            <div class=" px-0.5 mt-0.5 rounded  border-theme-lux bg-theme-tertiary px-0.5 py-0.5 ">
                <div class="flex flex-wrap items-center gap-0.5 text-[11px] text-ui-neutral-300">
                    <span v-for="insight in insights" :key="insight.label"
                        class="inline-flex items-center gap-1.5 rounded border border-theme-lux bg-columns px-2 py-1 text-[11px]">
                        <span class="text-ui-neutral-400">{{ insight.label }}:</span>
                        <span>{{ insight.value }}</span>
                        <span v-if="insight.note" class="text-[10px] font-mono text-ui-neutral-400">· {{ insight.note
                            }}</span>
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import sol from '@/components/svgs/sol.vue';
import { createChart } from 'lightweight-charts'

export default {
    name: 'MarketChart',
    props: {
        symbol: {
            type: String,
            default: 'SOL/USDT'
        },
        timeframe: {
            type: String,
            default: '1H'
        },
        insights: {
            type: Array,
            default: () => [
                { label: 'Trend', value: 'Bullish', note: 'strong' },
                { label: 'Range', value: '10.20 - 12.05', note: 'tight' },
                { label: 'Momentum', value: 'Accelerating', note: '4h' },
                { label: 'Volatility', value: '1.2%', note: 'cooling' },
                { label: 'Flow', value: 'Net buy', note: 'spot' },
                { label: 'Structure', value: 'Higher lows', note: 'swing' }
            ]
        }
    },
    components: {
        sol

    },
    data() {
        return {
            chart: null,
            candlestickSeries: null,
            volumeSeries: null,
            resizeObserver: null,
            candleData: [],
            headerMeta: {
                symbol: this.symbol,
                timeframe: this.timeframe
            }
        }
    },
    computed: {
        lastCandle() {
            if (!this.candleData.length) {
                return { open: '-', high: '-', low: '-', close: '-', volume: '-', range: '-' }
            }
            const last = this.candleData[this.candleData.length - 1]
            const range = (last.high - last.low).toFixed(2)
            return {
                open: last.open.toFixed(2),
                high: last.high.toFixed(2),
                low: last.low.toFixed(2),
                close: last.close.toFixed(2),
                volume: last.volume.toLocaleString(),
                range
            }
        },
        priceDelta() {
            if (this.candleData.length < 2) return { value: '--', positive: true }
            const last = this.candleData[this.candleData.length - 1]
            const prev = this.candleData[this.candleData.length - 2]
            const delta = last.close - prev.close
            const pct = prev.close ? (delta / prev.close) * 100 : 0
            const sign = delta >= 0 ? '+' : ''
            return {
                value: `${sign}${delta.toFixed(2)} (${sign}${pct.toFixed(2)}%)`,
                positive: delta >= 0
            }
        },
        priceDeltaStyle() {
            if (this.candleData.length < 2) return { color: '#9ca3af' }
            return { color: this.priceDelta.positive ? '#2fbf7f' : '#d04c5a' }
        },
        candleColorStyle() {
            if (!this.candleData.length) return { color: '#9ca3af' }
            const last = this.candleData[this.candleData.length - 1]
            return { color: last.close >= last.open ? '#2fbf7f' : '#d04c5a' }
        },
        lastCandleTime() {
            if (!this.candleData.length) return '--:--'
            const last = this.candleData[this.candleData.length - 1]
            return new Date(last.time * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    },
    mounted() {
        // this.initChart();
        // document.querySelector("#tv-attr-logo").style.display = "none"
        // document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"

    },
    beforeUnmount() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect()
            this.resizeObserver = null
        }
        if (this.chart) {
            this.chart.remove()
            this.chart = null
        }
    },
    methods: {
        initChart() {
            const container = this.$refs.chartContainer
            if (!container) return

            this.chart = createChart(container, {
                width: container.clientWidth,
                height: container.clientHeight,
                layout: {
                    background: { type: 'solid', color: 'transparent' },
                    textColor: '#94a3b8',
                    fontSize: 10
                },
                grid: {
                    vertLines: { visible: false },
                    horzLines: { visible: false }
                },
                rightPriceScale: {
                    visible: true,
                    borderVisible: false,
                    scaleMargins: { top: 0.2, bottom: 0.2 }
                },
                leftPriceScale: { visible: false },
                timeScale: { visible: true, borderVisible: false, fixLeftEdge: true, fixRightEdge: true },
                crosshair: {
                    mode: 1,
                    vertLine: { width: 0.8, color: 'rgba(148, 163, 184, 0.35)', style: 0 },
                    horzLine: { visible: false }
                },
                handleScroll: true,
                handleScale: true
            })

            this.candlestickSeries = this.chart.addCandlestickSeries({
                upColor: '#2fbf7f',
                downColor: '#d04c5a',
                borderUpColor: '#2fbf7f',
                borderDownColor: '#d04c5a',
                wickUpColor: '#2fbf7f',
                wickDownColor: '#d04c5a'
            })

            this.volumeSeries = this.chart.addHistogramSeries({
                priceScaleId: 'volume',
                color: 'rgba(47, 191, 127, 0.35)',
                scaleMargins: {
                    top: 0.8,
                    bottom: 0
                }
            })
            this.candlestickSeries.priceScale().applyOptions({
                scaleMargins: { top: 0.1, bottom: 0.28 }
            })
            this.chart.priceScale('volume').applyOptions({
                visible: false,
                scaleMargins: { top: 0.8, bottom: 0 }
            })

            const { candles, volumes } = this.buildDemoData(1064)
            this.candleData = candles
            this.candlestickSeries.setData(candles)
            this.volumeSeries.setData(volumes)
            this.chart.timeScale().fitContent()

            this.resizeObserver = new ResizeObserver(entries => {
                for (const entry of entries) {
                    const { width, height } = entry.contentRect
                    this.chart.applyOptions({ width: Math.floor(width), height: Math.floor(height) })
                }
            })
            this.resizeObserver.observe(container)
        },
        buildDemoData(count) {
            const candles = []
            const volumes = []
            const now = Math.floor(Date.now() / 1000)
            let lastClose = 11.2
            for (let i = count - 1; i >= 0; i -= 1) {
                const time = now - i * 3600
                const open = lastClose + (Math.random() - 0.5) * 0.4
                const high = open + Math.random() * 0.6
                const low = open - Math.random() * 0.6
                const close = low + Math.random() * (high - low)
                const volume = Math.floor(2000 + Math.random() * 4500)

                const upColor = '#2fbf7f'
                const downColor = '#d04c5a'
                const candleColor = close >= open ? upColor : downColor

                candles.push({
                    time,
                    open,
                    high,
                    low,
                    close,
                    volume,
                    color: candleColor,
                    borderColor: candleColor,
                    wickColor: candleColor
                })
                volumes.push({
                    time,
                    value: volume,
                    color: close >= open ? 'rgba(47, 191, 127, 0.45)' : 'rgba(208, 76, 90, 0.45)'
                })
                lastClose = close
            }
            return { candles, volumes }
        }
    }
}
</script>
