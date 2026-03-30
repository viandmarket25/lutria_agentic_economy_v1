<template>

<div class="market-pressure">
      <!-- Header -->
      <div class="header">
        <h3>Market Pressure</h3>
      </div>
      
      <!-- Pressure Meter -->
      <div class="pressure-container">
        <div class="meter-wrapper">
          <!-- Buy Side -->
          <div 
            class="meter-section buy"
            :style="{ width: `${buyPressure}%` }">
          </div>
          <!-- Sell Side -->
          <div 
            class="meter-section sell"
            :style="{ width: `${sellPressure}%` }">
          </div>
        </div>
        <div class="pressure-labels">
          <span class="buy-label">Buy {{ buyPressure.toFixed(1) }}%</span>
          <span class="sell-label">Sell {{ sellPressure.toFixed(1) }}%</span>
        </div>
      </div>

      <!-- Large Orders -->
      <div class="large-orders">
        <div class="orders-header">Large Orders (>${largeOrderThreshold})</div>
        <transition-group name="order-update" tag="div" class="orders-list">
          <div 
            v-for="order in largeOrders" 
            :key="order.id"
            :class="{'buy-order': order.side === 'buy', 'sell-order': order.side === 'sell'}"
            class="order-item">
            <span>{{ formatPrice(order.price) }}</span>
            <span>{{ formatAmount(order.amount) }}</span>
          </div>
        </transition-group>
      </div>
    </div>



 
    <div class="market-pressure text-xs p-2  ">
      <!-- Header -->
      <div class="mb-2 border-b pb-1">
        <h3 class="font-medium text-[11px] ">Market Pressure</h3>
      </div>
      
      <!-- Imbalance Meter -->
      <div class="mb-3">
        <div class="relative h-[8px] rounded-[1px] bg-gray-200">
          <div 
            class="absolute h-full rounded transition-all duration-300"
            :class="{
              'bg-green-500': imbalanceRatio > 50,
              'bg-red-500': imbalanceRatio <= 50
            }"
            :style="{ width: `${imbalanceRatio}%` }">
          </div>
        </div>
        <div class="flex justify-between text-xs mt-1 text-gray-500">
          <span>Buy {{ buyPressure.toFixed(2) }}%</span>
          <span>Sell {{ sellPressure.toFixed(2) }}%</span>
        </div>
      </div>
  
      <!-- Large Orders -->
      <div class="large-orders">
        <div class="text-[11px] font-semibold mb-1 text-gray-700">Large Orders (&gt; {{ largeOrderThreshold }})</div>
        <transition-group name="order-update" tag="div">
          <div 
            v-for="order in largeOrders" 
            :key="order.id"
            :class="{
              'text-green-600': order.side === 'buy',
              'text-red-600': order.side === 'sell'
            }"
            class="flex justify-between p-1 border-b border-gray-100 last:border-none text-[11px]">
            <span>{{ formatPrice(order.price) }}</span>
            <span class="font-medium">{{ formatAmount(order.amount) }}</span>
          </div>
        </transition-group>
      </div>
    </div>
  </template>
<script>
export default {
    name: 'MarketPressure',
    props: {
        symbol: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            buyPressure: 50,
            sellPressure: 50,
            largeOrderThreshold: 10,
            largeOrders: [],
            imbalanceWindow: 50
        }
    },
    computed: {
        imbalanceRatio() {
            return (this.buyPressure / (this.buyPressure + this.sellPressure)) * 100;
        }
    },
    methods: {
        formatPrice(price) {
            return price.toFixed(2);
        },
        formatAmount(amount) {
            return amount.toFixed(4);
        },
        updatePressure(order) {
            const volume = order.amount;
            const side = order.side;
            
            if (side === 'bid') {
                this.buyPressure = Math.min(100, this.buyPressure + (volume / this.largeOrderThreshold) * 10);
                this.sellPressure = Math.max(0, this.sellPressure - (volume / this.largeOrderThreshold) * 5);
            } else {
                this.sellPressure = Math.min(100, this.sellPressure + (volume / this.largeOrderThreshold) * 10);
                this.buyPressure = Math.max(0, this.buyPressure - (volume / this.largeOrderThreshold) * 5);
            }

            if (volume > this.largeOrderThreshold) {
                this.largeOrders.unshift({
                    id: Date.now(),
                    price: order.price,
                    amount: volume,
                    side: side === 'bid' ? 'buy' : 'sell'
                });

                if (this.largeOrders.length > 5) {
                    this.largeOrders.pop();
                }
            }

            this.$emit('pressure-update', {
                buyPressure: this.buyPressure,
                sellPressure: this.sellPressure,
                imbalanceRatio: this.imbalanceRatio
            });
        },
        startMockUpdates() {
            setInterval(() => {
                const mockOrder = {
                    price: 3482.25 + (Math.random() * 2 - 1),
                    amount: Math.random() * 15,
                    side: Math.random() > 0.5 ? 'bid' : 'ask'
                };
                this.updatePressure(mockOrder);
            }, 1000);
        }
    },
    mounted() {
        this.QSignal.subscribe('orderbook-update', (message) => {
            this.updatePressure(message.data);
        });
        
        // For testing
        this.startMockUpdates();
    }
}
</script>
<style scoped>
.order-update-enter-active,
.order-update-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.order-update-enter-from {
  opacity: 0;
  transform: translateY(-5px);
}
.order-update-leave-to {
  opacity: 0;
  transform: translateY(5px);
}

.market-pressure {
  border-radius: 6px;
}

.imbalance-bar {
  transition: width 0.3s ease-in-out;
}




/***/
.market-pressure {
  @apply bg-white rounded-xl p-4 shadow-sm;
  border: 1px solid rgba(0,0,0,0.05);
}

.header {
  @apply mb-4 pb-2 border-b border-gray-100;
}

.header h3 {
  @apply text-sm font-semibold text-gray-800;
}

.pressure-container {
  @apply mb-6;
}

.meter-wrapper {
  @apply flex h-3 rounded-full overflow-hidden;
  background: rgba(0,0,0,0.03);
}

.meter-section {
  @apply transition-all duration-300 ease-in-out;
}

.meter-section.buy {
  background: linear-gradient(90deg, #22c55e, #16a34a);
}

.meter-section.sell {
  background: linear-gradient(90deg, #ef4444, #dc2626);
}

.pressure-labels {
  @apply flex justify-between mt-2 text-xs font-medium;
}

.buy-label {
  @apply text-green-600;
}

.sell-label {
  @apply text-red-600;
}

.large-orders {
  @apply bg-gray-50 rounded-lg p-3;
}

.orders-header {
  @apply text-xs font-semibold text-gray-700 mb-2;
}

.orders-list {
  @apply space-y-1;
}

.order-item {
  @apply flex justify-between py-1.5 px-2 rounded text-xs font-medium;
}

.buy-order {
  @apply text-green-600 bg-green-50;
}

.sell-order {
  @apply text-red-600 bg-red-50;
}

.order-update-enter-active,
.order-update-leave-active {
  @apply transition-all duration-200;
}

.order-update-enter-from,
.order-update-leave-to {
  @apply opacity-0 transform translate-y-1;
}
</style>
