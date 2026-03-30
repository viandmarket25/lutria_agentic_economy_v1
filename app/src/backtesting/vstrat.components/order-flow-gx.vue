<template>
    <div class="order-flow-container text-[11px]">
        <!-- Header remains same but with smaller font -->
        <div class="header flex justify-between items-center p-2 bg-[#fdfdfd]">
            <div class="precision-controls flex gap-1">
                <button v-for="precision in precisions" 
                    :key="precision"
                    :class="{'active-precision': selectedPrecision === precision}"
                    class="px-1.5 py-0.5 rounded text-[10px]">
                    {{ precision }}
                </button>
            </div>
        </div>

        <!-- Order Book with live updates -->
        <div class="order-book-content flex">
            <div class="asks-container w-1/2 border-r">
                <TransitionGroup name="price-update">
                    <div v-for="ask in sortedAsks.slice(0, 15)" 
                        :key="ask.price" 
                        class="ask-row flex justify-between p-0.5"
                        :style="{ background: `linear-gradient(to left, rgba(239, 83, 80, 0.1) ${ask.depth}%, transparent 0%)` }">
                        <span class="price text-red-500">{{ formatPrice(ask.price) }}</span>
                        <span :class="{'flash-update': ask.updated}">{{ formatAmount(ask.amount) }}</span>
                        <span>{{ formatTotal(ask.total) }}</span>
                    </div>
                </TransitionGroup>
            </div>

            <!-- Spread with smaller padding -->
            <div class="spread-indicator p-1 text-center bg-gray-50">
                <span class="text-[10px] font-medium">{{ spread }}</span>
            </div>

            <!-- Bids with live updates -->
            <div class="bids-container w-1/2">
                <TransitionGroup name="price-update">
                    <div v-for="bid in sortedBids.slice(0, 15)" 
                        :key="bid.price" 
                        class="bid-row flex justify-between p-0.5"
                        :style="{ background: `linear-gradient(to right, rgba(38, 166, 154, 0.1) ${bid.depth}%, transparent 0%)` }">
                        <span class="price text-green-500">{{ formatPrice(bid.price) }}</span>
                        <span :class="{'flash-update': bid.updated}">{{ formatAmount(bid.amount) }}</span>
                        <span>{{ formatTotal(bid.total) }}</span>
                    </div>
                </TransitionGroup>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            asks: new Map(),
            bids: new Map(),
            precisions: ['0.1', '0.01', '0.001'],
            selectedPrecision: '0.01',
            spread: '0.00',
            maxDepth: { ask: 0, bid: 0 }
        }
    },
    computed: {
        sortedAsks() {
            return Array.from(this.asks.values())
                .sort((a, b) => a.price - b.price)
                .map(ask => ({
                    ...ask,
                    depth: (ask.total / this.maxDepth.ask) * 100
                }));
        },
        sortedBids() {
            return Array.from(this.bids.values())
                .sort((a, b) => b.price - a.price)
                .map(bid => ({
                    ...bid,
                    depth: (bid.total / this.maxDepth.bid) * 100
                }));
        }
    },
    methods: {
        formatTime(time) {
            const date = new Date(time);
            return date.toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        },
        formatPrice(price) {
            return price.toFixed(2);
        },
        formatAmount(amount) {
            return amount.toFixed(4);
        },
        formatTotal(total) {
            return total.toFixed(2);
        },
        startMockDataStream() {
            setInterval(() => {
                // Simulate order book updates
                const basePrice = 3482.25;
                const side = Math.random() > 0.5 ? 'ask' : 'bid';
                const priceOffset = (Math.random() * 1 - 0.5);
                const mockOrder = {
                    side: side,
                    price: side === 'ask' ? basePrice + priceOffset : basePrice - priceOffset,
                    amount: Math.random() * 5,
                    total: Math.random() * 1000
                };
                this.handleNewOrder(mockOrder);
            }, 100); // Update every 100ms
        },

        updateOrderBook(data) {
            // Update asks or bids based on price level
            const map = data.side === 'ask' ? this.asks : this.bids;
            
            if (data.amount === 0) {
                map.delete(data.price);
            } else {
                const existing = map.get(data.price);
                map.set(data.price, {
                    price: data.price,
                    amount: data.amount,
                    total: data.total,
                    updated: true
                });
                
                // Remove updated flag after animation
                setTimeout(() => {
                    const entry = map.get(data.price);
                    if (entry) {
                        entry.updated = false;
                    }
                }, 300);
            }
            
            // Recalculate max depth
            this.updateMaxDepth();
        },
        
        updateMaxDepth() {
            this.maxDepth.ask = Math.max(...Array.from(this.asks.values()).map(a => a.total));
            this.maxDepth.bid = Math.max(...Array.from(this.bids.values()).map(b => b.total));
        },

        // Example of adding new data
        handleNewOrder(order) {
            this.updateOrderBook({
                side: order.side,
                price: Number(order.price),
                amount: Number(order.amount),
                total: Number(order.total)
            });
        }
    },
    mounted() {
        // Subscribe to order book updates
        this.QSignal.subscribe('orderbook-update', (message) => {
            this.handleNewOrder(message.data);
        });


        /**
         * 
         *
         
         this.handleNewOrder({
            side: 'ask', // or 'bid'
            price: 3482.25,
            amount: 1.5,
            total: 5226.375
        });



         */
        // Initialize with some mock data
        for (let i = 0; i < 15; i++) {
            this.handleNewOrder({
                side: 'ask',
                price: 3482.25 + (i * 0.01),
                amount: Math.random() * 5,
                total: Math.random() * 1000
            });
            this.handleNewOrder({
                side: 'bid',
                price: 3482.25 - (i * 0.01),
                amount: Math.random() * 5,
                total: Math.random() * 1000
            });
        }
        
        // Start mock data stream
        this.startMockDataStream();
        }
}
</script>

<style scoped><style scoped>
/* Smooth price level transitions */
.price-update-enter-active,
.price-update-leave-active {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.price-update-enter-from {
    opacity: 0;
    transform: translateX(-20px);
    background: rgba(38, 166, 154, 0.2);
}

.price-update-leave-to {
    opacity: 0;
    transform: translateX(20px);
}

/* Amount flash animations */
.flash-update {
    animation: flash-price 0.3s ease;
}

@keyframes flash-price {
    0% { background: transparent; }
    50% { background: rgba(255, 255, 255, 0.3); }
    100% { background: transparent; }
}

/* Depth bar transitions */
.ask-row, .bid-row {
    transition: background 0.4s ease-out;
}

/* Hover effects */
.ask-row:hover, .bid-row:hover {
    backdrop-filter: brightness(0.98);
    cursor: default;
}

/* Spread indicator pulse */
.spread-indicator {
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0% { background: rgba(0, 0, 0, 0.02); }
    50% { background: rgba(0, 0, 0, 0.04); }
    100% { background: rgba(0, 0, 0, 0.02); }
}
</style>
