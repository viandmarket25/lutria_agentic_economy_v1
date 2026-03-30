<template>
  <div class="w-full  p-4 ">
 

    <div class="mb-1">
      <div class="flex justify-between items-center space-x-1 text-xs font-medium mb-1">
        <span class=" flex items-center text-green-600 border border-green-600 rounded-md px-2  p-0.5 h-[20px] text-[10px] ">BUY</span>

        <div class="h-[20px] w-[200px] space-x-[1px]  flex bg-gray-100">
        <div 
          class="h-full text-green-600 rounded-tl-md pl-1 flex items-center justify-start bg-green-200 duration-300 "
          :style="{ width: `${buyPressure}%` }"
        >  {{ buyPressure.toFixed(1) }}% </div>
        <div 
          class="pr-1 text-red-600 rounded-br-md flex justify-end items-center h-full bg-red-200  duration-300"
          :style="{ width: `${sellPressure}%` }"
        >  {{ sellPressure.toFixed(1) }}% </div>
      </div>
        
        <span class="text-red-600 flex items-center  border border-red-600 rounded-md px-2  p-0.5 h-[20px] text-[10px] ">SELL</span>
      </div>
      

    </div>

    <div class="space-y-1">
     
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
.market-pressure-widget {
  @apply bg-white rounded-lg p-4 shadow-sm;
}

.widget-header {
  @apply flex justify-between items-center mb-4;
}

.widget-header h3 {
  @apply text-gray-800 font-semibold text-sm;
}

.ratio-chip {
  @apply text-xs font-medium text-gray-600 bg-gray-50 px-2 py-1 rounded-md;
}

.pressure-meter {
  @apply mb-4;
}

.meter-labels {
  @apply flex justify-between text-xs font-medium mb-1;
}

.buy-label {
  @apply text-green-600;
}

.sell-label {
  @apply text-red-600;
}

.meter-container {
  @apply h-2 rounded-full overflow-hidden flex;
}

.meter-fill {
  @apply h-full transition-all duration-300 ease-out;
}

.meter-fill.buy {
  background: linear-gradient(90deg, #22c55e, #16a34a);
}

.meter-fill.sell {
  background: linear-gradient(90deg, #ef4444, #dc2626);
}

.orders-list {
  @apply space-y-1;
}

.order-item {
  @apply flex justify-between text-xs py-1 px-2 rounded;
}

.order-item.buy {
  @apply bg-green-50 text-green-700;
}

.order-item.sell {
  @apply bg-red-50 text-red-700;
}
</style>
