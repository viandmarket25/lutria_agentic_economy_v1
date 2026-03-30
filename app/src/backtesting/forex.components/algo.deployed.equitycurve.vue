<template>
  <div class="  relative w-full  p-3 h-[30px]" ref="chartContainer">
    <div id="tv-equity"  class="absolute inset-0 " ref="chart"></div>
  </div>
</template>

<script>
import { createChart } from 'lightweight-charts'

export default {
  name: 'EquityCurve',
  props: {
    trades: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      chart: null,
      series: null
    }
  },
  methods: {
    generateMockData() {
      const data = []
      let equity = 10000
      const startDate = new Date('2024-01-01')
      
      for (let i = 0; i < 100; i++) {
        const date = new Date(startDate)
        date.setDate(startDate.getDate() + i)
        
        // Simulate equity changes
        const change = (Math.random() - 0.45) * 200
        equity += change
        
        data.push({
          time: date.toISOString().split('T')[0],
          value: equity
        })
      }
      return data
    },

    initChart() {
      const chartOptions = {
        layout: {
          background: { color: 'transparent' },
          textColor: '#8889',
        },
        grid: {
          vertLines: { visible: false },
          horzLines: { visible: false }
        },
        rightPriceScale: {
          visible: false,
        },
        timeScale: {
          visible: false,
        },
        crosshair: {
          vertLine: {
            color: '#8889',
            width: 1,
            style: 2,
          },
          horzLine: {
            visible: false,
          }
        },
        handleScale: false,
        handleScroll: false,
      }

      this.chart = createChart(this.$refs.chart, chartOptions)
      
      this.series = this.chart.addAreaSeries({
        lineColor: '#7C3AED',
        topColor: '#7C3AED30',
        bottomColor: '#7C3AED05',
        lineWidth: 2,
        priceFormat: {
          type: 'price',
          precision: 2,
          minMove: 0.01,
        },
      })

      this.series.setData(this.generateMockData())

      // Add tooltip
      const toolTipEl = document.createElement('div')
      toolTipEl.className = 'floating-tooltip-2'
      this.$refs.chartContainer.appendChild(toolTipEl)

      this.chart.subscribeCrosshairMove(param => {
        if (!param.time || param.point.x < 0 || param.point.x > this.$refs.chart.clientWidth || 
            param.point.y < 0 || param.point.y > this.$refs.chart.clientHeight) {
          toolTipEl.style.display = 'none'
          return
        }

        const data = param.seriesData.get(this.series)
        if (!data) return

        toolTipEl.style.display = 'block'
        toolTipEl.style.left = `${param.point.x}px`
        toolTipEl.style.top = `${param.point.y}px`
        toolTipEl.innerHTML = `
          <div class="px-2 py-1 text-xs bg-theme-tertiary border border-theme-lux rounded-lg">
            <div class="text-theme-primary">$${Math.round(data.value)}</div>
            <div class="text-theme-muted">${data.time}</div>
          </div>`
      })
    },

    handleResize() {
      if (this.chart) {
        this.chart.applyOptions({
          width: this.$refs.chartContainer.clientWidth,
          height: this.$refs.chartContainer.clientHeight
        })
      }
    }
  },
  mounted() {
    this.initChart()
    window.addEventListener('resize', this.handleResize)
    // a#tv-attr-logo

    // document.querySelector("tv-equity a#tv-attr-logo").style.display = "none"
    //   document.querySelector("#tv-attr-logo>svg>g>path:nth-child(2)").style.display = "none"

  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
    if (this.chart) {
      this.chart.remove()
    }
  }
}
</script>

<style scoped>
.floating-tooltip-2 {
  position: absolute;
  z-index: 1000;
  pointer-events: none;
  transform: translate(-50%, -120%);
}
</style>
