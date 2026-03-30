<template>
    <div class="flex flex-col text-[11px]">
        <!-- Order Book Side -->
        <div v-if="false" class="w-full border-r">
            <div class="bg-[#fdfdfd] p-1.5">
                <h3 class="font-medium text-[11px]">Order Book</h3>
                <div class="precision-controls flex gap-0.5 mt-0.5">
                    <button v-for="precision in precisions" 
                        :key="precision"
                        :class="{'active-precision': selectedPrecision === precision}"
                        class="px-1 py-0.5 rounded text-[8px]">
                        {{ precision }}
                    </button>
                </div>
            </div>

            <!-- Column Headers -->
            <div class="flex justify-between px-2 py-0.5 text-[8px] text-gray-500 border-b">
                <span>Price</span>
                <span>Amount</span>
                <span>Total</span>
            </div>

            <!-- Asks -->
            <div class="asks-container">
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

            <!-- Spread -->
            <div class="spread-indicator p-0.5 text-center bg-gray-50">
                <span class="text-[8px] font-medium">Spread: {{ spread }}</span>
            </div>

            <!-- Bids -->
            <div class="bids-container">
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

        <!-- Order Flow Side -->
        <div class="w-full">
            <div class="bg-[#fdfdfd] p-1.5">
                <h3 class="font-medium text-[10px]">Order Flow</h3>
            </div>
            <!-- Trade Column Headers -->
            <div class="flex justify-between px-2 py-0.5 text-[11px] text-gray-500 border-b">
                <span>Time</span>
                <span>Price</span>
                <span>Size</span>
            </div>
            <div class="trades-list">
                <TransitionGroup name="trade-update">
                    <div v-for="trade in recentTrades" 
                        :key="trade.id"
                        class="trade-row flex justify-between p-0.5"
                        :class="trade.side === 'buy' ? 'bg-green-50' : 'bg-red-50'">
                        <span>{{ formatTime(trade.time) }}</span>
                        <span :class="trade.side === 'buy' ? 'text-green-500' : 'text-red-500'">
                            {{ formatPrice(trade.price) }}
                        </span>
                        <span>{{ formatAmount(trade.amount) }}</span>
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
            recentTrades: [],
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
        updateOrderBook(data) {
            const map = data.side === 'ask' ? this.asks : this.bids;
            if (data.amount === 0) {
                map.delete(data.price);
            } else {
                map.set(data.price, {
                    price: data.price,
                    amount: data.amount,
                    total: data.total,
                    updated: true
                });
                setTimeout(() => {
                    const entry = map.get(data.price);
                    if (entry) entry.updated = false;
                }, 300);
            }
            this.updateMaxDepth();
        },
        updateMaxDepth() {
            this.maxDepth.ask = Math.max(...Array.from(this.asks.values()).map(a => a.total));
            this.maxDepth.bid = Math.max(...Array.from(this.bids.values()).map(b => b.total));
        },
        handleNewOrder(order) {
            this.updateOrderBook({
                side: order.side,
                price: Number(order.price),
                amount: Number(order.amount),
                total: Number(order.total)
            });
        },
        startMockDataStream() {
            setInterval(() => {
                const basePrice = 3482.25;
                const side = Math.random() > 0.5 ? 'ask' : 'bid';
                const priceOffset = (Math.random() * 1 - 0.5);
                this.handleNewOrder({
                    side: side,
                    price: side === 'ask' ? basePrice + priceOffset : basePrice - priceOffset,
                    amount: Math.random() * 5,
                    total: Math.random() * 1000
                });
            }, 100);

            setInterval(() => {
                this.addNewTrade({
                    id: Date.now(),
                    time: new Date(),
                    price: 3482.25 + (Math.random() * 2 - 1),
                    amount: Math.random() * 3,
                    side: Math.random() > 0.5 ? 'buy' : 'sell'
                });
            }, 500);
        },
        addNewTrade(trade) {
            this.recentTrades.unshift(trade);
            if (this.recentTrades.length > 20) this.recentTrades.pop();
        }
    },
    mounted() {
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
        this.startMockDataStream();
    }
}
</script>

<style scoped>
.price-update-enter-active, .price-update-leave-active,
.trade-update-enter-active, .trade-update-leave-active {
    transition: all 0.2s ease;
}

.price-update-enter-from, .price-update-leave-to {
    opacity: 0;
    transform: translateX(8px);
}

.trade-update-enter-from {
    opacity: 0;
    transform: translateY(-8px);
}

.trade-update-leave-to {
    opacity: 0;
    transform: translateY(8px);
}

.flash-update {
    animation: flash 0.2s ease;
}

@keyframes flash {
    0% { background-color: rgba(255, 255, 255, 0); }
    50% { background-color: rgba(255, 255, 255, 0.5); }
    100% { background-color: rgba(255, 255, 255, 0); }
}

.trades-list {
    max-height: 600px;
    overflow-y: auto;
}

.trade-row {
    border-bottom: 1px solid rgba(0,0,0,0.03);
}

.ask-row, .bid-row {
    display: flex;
    align-items: center;
    height: 14px;
}

.price, .amount, .total {
    flex: 1;
    text-align: right;
    padding: 0 3px;
}

.price { text-align: left; }

::-webkit-scrollbar {
    width: 3px;
}

::-webkit-scrollbar-thumb {
    background: #ddd;
    border-radius: 1.5px;
}
</style>
