<template>
    <div class=" w-[140px] flex flex-col h-full">
        <div class="px-4 py-2 border-b border-theme-lux flex items-center justify-between">
            <span class="text-[12px] text-theme-tertiary">Market Depth</span>
            <div class="flex space-x-2">
                <button @click="zoomLevel = Math.max(1, zoomLevel - 1)" 
                    class="text-theme-tertiary hover:text-theme-primary">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20 12H4" stroke-width="2"/>
                    </svg>
                </button>
                <button @click="zoomLevel = Math.min(5, zoomLevel + 1)"
                    class="text-theme-tertiary hover:text-theme-primary">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 4v16M4 12h16" stroke-width="2"/>
                    </svg>
                </button>
            </div>
        </div>

        <div class="flex-1 relative" ref="chartContainer">
            <canvas ref="canvas" class="w-full h-full"></canvas>
            
            <!-- Price Overlay -->
            <div class="absolute top-2 right-2 bg-theme-lux/80 rounded px-2 py-1">
                <span class="text-[11px] text-theme-primary">{{ currentPrice }}</span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'MarketDepth',
    data() {
        return {
            zoomLevel: 2,
            currentPrice: '52,145.00',
            bids: [],
            asks: [],
            chart: null,
            canvas: null,
            ctx: null,
            animationFrame: null
        }
    },
    methods: {
        initChart() {
            this.canvas = this.$refs.canvas
            this.ctx = this.canvas.getContext('2d')
            this.resizeCanvas()
            window.addEventListener('resize', this.resizeCanvas)
            this.startAnimation()
        },

        resizeCanvas() {
            const container = this.$refs.chartContainer
            this.canvas.width = container.clientWidth * window.devicePixelRatio
            this.canvas.height = container.clientHeight * window.devicePixelRatio
            this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
        },

        drawChart() {
            if (!this.ctx) return
            
            const ctx = this.ctx
            const width = this.canvas.width / window.devicePixelRatio
            const height = this.canvas.height / window.devicePixelRatio

            // Clear canvas
            ctx.clearRect(0, 0, width, height)

            // Generate depth data
            const midPrice = parseFloat(this.currentPrice.replace(',', ''))
            const range = midPrice * 0.1 * this.zoomLevel // 10% * zoom
            
            // Draw asks (red)
            ctx.beginPath()
            ctx.fillStyle = 'rgba(239, 68, 68, 0.2)'
            let cumSum = 0
            for (let p = midPrice; p <= midPrice + range; p += range/100) {
                cumSum += Math.random() * 10
                const x = width/2 + (p - midPrice)/(range/2) * width/2
                const y = height - (cumSum/1000 * height)
                if (p === midPrice) ctx.moveTo(x, height)
                ctx.lineTo(x, y)
            }
            ctx.lineTo(width, height)
            ctx.closePath()
            ctx.fill()

            // Draw bids (green)
            ctx.beginPath()
            ctx.fillStyle = 'rgba(34, 197, 94, 0.2)'
            cumSum = 0
            for (let p = midPrice; p >= midPrice - range; p -= range/100) {
                cumSum += Math.random() * 10
                const x = width/2 + (p - midPrice)/(range/2) * width/2
                const y = height - (cumSum/1000 * height)
                if (p === midPrice) ctx.moveTo(x, height)
                ctx.lineTo(x, y)
            }
            ctx.lineTo(0, height)
            ctx.closePath()
            ctx.fill()

            // Draw center line
            ctx.beginPath()
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
            ctx.moveTo(width/2, 0)
            ctx.lineTo(width/2, height)
            ctx.stroke()
        },

        startAnimation() {
            const animate = () => {
                this.drawChart()
                this.animationFrame = requestAnimationFrame(animate)
            }
            animate()
        },

        stopAnimation() {
            if (this.animationFrame) {
                cancelAnimationFrame(this.animationFrame)
            }
        }
    },
    mounted() {
        this.initChart()
    },
    beforeUnmount() {
        this.stopAnimation()
        window.removeEventListener('resize', this.resizeCanvas)
    }
}
</script>
