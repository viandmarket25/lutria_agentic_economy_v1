<template>
    <div class="flex flex-col h-full">
        <!-- Header -->
        <div class="px-2 py-1 border-b border-theme-lux flex items-center justify-between">
            <span class="text-[12px] flex  items-center  text-theme-tertiary ">
Order book <span class=" text-theme-secondary font-medium">

</span></span>
            <div class="flex items-center space-x-2">
                <span class="text-[11px] text-theme-tertiary">Depth: {{ depth }}</span>
                <button @click="toggleView" class="text-theme-tertiary hover:text-theme-primary">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M4 4h16v16H4V4z" stroke-width="2"/>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Order Book Content -->
        <div class="flex-1 flex flex-col">
            <!-- Sells -->
            <div class="flex-1 overflow-y-auto">
                <div v-for="(order, index) in sells.slice().reverse()" :key="'sell-'+index"
                    class="grid grid-cols-3 px-2 py-[1px] text-[11px] relative">
                    <div class="text-theme-tertiary">{{ order.price }}</div>
                    <div class="text-right text-theme-tertiary">{{ order.size }}</div>
                    <div class="text-right text-red-500">{{ order.total }}</div>
                    <div class="absolute left-0 top-0 h-full bg-red-500/20"
                        :style="{ width: `${order.percentage}%` }"></div>
                </div>
            </div>

            <!-- Current Price -->
            <div class="px-2 py-1 border-y border-theme-lux bg-theme-lux/20">
                <div class="flex justify-between items-center">
                    <span class="text-[13px] font-medium text-theme-primary">{{ currentPrice }}</span>
                    <span class="text-[11px] text-green-500">+{{ priceChange }}%</span>
                </div>
            </div>

            <!-- Buys -->
            <div class="flex-1 overflow-y-auto">
                <div v-for="(order, index) in buys" :key="'buy-'+index"
                    class="grid grid-cols-3 px-2 py-[1px] text-[11px] relative">
                    <div class="text-theme-tertiary">{{ order.price }}</div>
                    <div class="text-right text-theme-tertiary">{{ order.size }}</div>
                    <div class="text-right text-green-500">{{ order.total }}</div>
                    <div class="absolute left-0 top-0 h-full bg-green-500/20"
                        :style="{ width: `${order.percentage}%` }"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'OrderBook',
    data() {
        return {
            bookLength:10,
            depth: 0.1,
            currentPrice: '52,145.00',
            priceChange: '1.45',
            sells: [],
            buys: [],
            updateInterval: null,
            basePrice: 52145,
            volatility: 0.001, // 0.1% volatility
        }
    },
    methods: {
        toggleView() {
            // Toggle between different view modes
            console.log('Toggle view')
        },
        
        generateOrders() {
            const price = this.basePrice * (1 + (Math.random() - 0.5) * this.volatility);
            
            // Generate sells
            this.sells = Array(this.bookLength).fill().map((_, i) => {
                const orderPrice = price + (i + 1) * (price * 0.0001); // 0.01% price steps
                const size = this.generateVolume();
                return {
                    price: orderPrice.toFixed(2),
                    size: size.toFixed(3),
                    total: (orderPrice * size).toFixed(2),
                    percentage: Math.min(size * 20, 100) // Visual bar percentage
                }
            });

            // Generate buys
            this.buys = Array(this.bookLength).fill().map((_, i) => {
                const orderPrice = price - (i + 1) * (price * 0.0001);
                const size = this.generateVolume();
                return {
                    price: orderPrice.toFixed(2),
                    size: size.toFixed(3),
                    total: (orderPrice * size).toFixed(2),
                    percentage: Math.min(size * 20, 100)
                }
            });

            this.currentPrice = price.toFixed(2);
            this.priceChange = ((price / this.basePrice - 1) * 100).toFixed(2);
        },

        generateVolume() {
            // Pareto distribution for more realistic volume distribution
            const alpha = 1.5;
            const min = 0.1;
            return min / Math.pow(Math.random(), 1 / alpha);
        },

        startSimulation() {
            this.generateOrders();
            this.updateInterval = setInterval(() => {
                // Simulate market movements
                if (Math.random() < 0.5) {
                    this.basePrice *= (1 + (Math.random() - 0.5) * this.volatility);
                }
                this.generateOrders();
            }, 1000); // Update every second
        },

        stopSimulation() {
            if (this.updateInterval) {
                clearInterval(this.updateInterval);
            }
        }
    },
    mounted() {
        this.startSimulation();
    },
    beforeUnmount() {
        this.stopSimulation();
    }
}
</script>

<style scoped>
/* Add smooth transitions for price updates */
.grid-cols-3 {
    transition: background-color 0.2s ease;
}
</style>