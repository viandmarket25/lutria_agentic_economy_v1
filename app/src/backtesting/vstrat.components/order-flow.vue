<template>
    <div class="order-flow-container text-xs mt-4 p-2 ">
      <!-- Header with precision controls -->
      <div class="header flex justify-between items-center mb-3">
        <div class="precision-controls flex gap-2">
          <button
            v-for="precision in precisions"
            :key="precision"
            :class="['px-2 py-1 rounded text-xs font-medium', { 'bg-blue-500 text-white': selectedPrecision === precision, 'bg-gray-100 text-gray-700': selectedPrecision !== precision }]"
            @click="selectedPrecision = precision"
          >
            {{ precision }}
          </button>
        </div>
      </div>
  
      <!-- Order Book with Asks, Spread, and Bids -->
      <div class="order-book-content grid grid-cols-[1fr_auto_1fr] gap-2">
        <!-- Asks -->
        <div class="asks-container">
          <TransitionGroup name="price-update" tag="div">
            <div
              v-for="ask in sortedAsks.slice(0, 15)"
              :key="ask.price"
              class="ask-row flex space-x-2 justify-between items-center p-1 rounded"
              :style="{ background: `linear-gradient(to left, rgba(239, 83, 80, 0.1) ${ask.depth}%, transparent 0%)` }"
            >
              <span class="price text-red-500">{{ formatPrice(ask.price) }}</span>
              <span :class="{ 'flash-update': ask.updated }">{{ formatAmount(ask.amount) }}</span>
              <span class="text-gray-500">{{ formatTotal(ask.total) }}</span>
            </div>
          </TransitionGroup>
        </div>
  
        <!-- Spread -->
        <div v-if="false" class="spread-indicator flex items-center justify-center p-0.5 text-center bg-gray-50 rounded-md">
          <span class="text-[11px] font-medium text-gray-700">{{ spread }}</span>
        </div>
  
        <!-- Bids -->
        <div class="bids-container">
          <TransitionGroup name="price-update" tag="div">
            <div
              v-for="bid in sortedBids.slice(0, 15)"
              :key="bid.price"
              class="bid-row  space-x-2 flex justify-between items-center p-1 rounded"
              :style="{ background: `linear-gradient(to right, rgba(38, 166, 154, 0.1) ${bid.depth}%, transparent 0%)` }"
            >
              <span class="price text-green-500">{{ formatPrice(bid.price) }}</span>
              <span :class="{ 'flash-update': bid.updated }">{{ formatAmount(bid.amount) }}</span>
              <span class="text-gray-500">{{ formatTotal(bid.total) }}</span>
            </div>
          </TransitionGroup>
        </div>
      </div>
    </div>
  </template>


<script>
export default {
  name: 'OrderFlowContainer',
  data() {
    return {
      asks: new Map(),
      bids: new Map(),
      precisions: ['0.1', '0.01', '0.001'],
      selectedPrecision: '0.01',
      spread: '0.00',
      maxDepth: { ask: 0, bid: 0 },
    };
  },
  computed: {
    sortedAsks() {
      return Array.from(this.asks.values())
        .sort((a, b) => a.price - b.price)
        .map((ask) => ({
          ...ask,
          depth: (ask.total / this.maxDepth.ask) * 100,
        }));
    },
    sortedBids() {
      return Array.from(this.bids.values())
        .sort((a, b) => b.price - a.price)
        .map((bid) => ({
          ...bid,
          depth: (bid.total / this.maxDepth.bid) * 100,
        }));
    },
  },
  methods: {
    formatPrice(price) {
      return price.toFixed(2);
    },
    formatAmount(amount) {
      return amount.toFixed(4);
    },
    formatTotal(total) {
      return total.toFixed(2);
    },
    updateOrderBook(order) {
      const map = order.side === 'ask' ? this.asks : this.bids;

      if (order.amount === 0) {
        map.delete(order.price);
      } else {
        map.set(order.price, {
          price: order.price,
          amount: order.amount,
          total: order.total,
          updated: true,
        });

        setTimeout(() => {
          const entry = map.get(order.price);
          if (entry) {
            entry.updated = false;
          }
        }, 300);
      }

      this.updateMaxDepth();
    },
    updateMaxDepth() {
      this.maxDepth.ask = Math.max(
        ...Array.from(this.asks.values()).map((ask) => ask.total)
      );
      this.maxDepth.bid = Math.max(
        ...Array.from(this.bids.values()).map((bid) => bid.total)
      );
    },
    handleNewOrder(order) {
      this.updateOrderBook({
        side: order.side,
        price: Number(order.price),
        amount: Number(order.amount),
        total: Number(order.total),
      });
    },
    startMockDataStream() {
      setInterval(() => {
        const basePrice = 3482.25;
        const side = Math.random() > 0.5 ? 'ask' : 'bid';
        const priceOffset = Math.random() * 0.5;
        const mockOrder = {
          side,
          price: side === 'ask' ? basePrice + priceOffset : basePrice - priceOffset,
          amount: Math.random() * 5,
          total: Math.random() * 1000,
        };
        this.handleNewOrder(mockOrder);
      }, 500);
    },
  },
  mounted() {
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
        
    this.startMockDataStream();
  },
};
</script>


<style scoped>
/* Transition effects for price updates */
.price-update-enter-active,
.price-update-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.price-update-enter-from {
  opacity: 0;
  transform: translateY(-5px);
}
.price-update-leave-to {
  opacity: 0;
  transform: translateY(5px);
}

/* Flash animation for updated rows */
.flash-update {
  animation: flash-highlight 0.3s ease;
}

@keyframes flash-highlight {
  0% {
    background-color: rgba(255, 255, 0, 0.3);
  }
  100% {
    background-color: transparent;
  }
}

/* Depth bar transitions */
.ask-row,
.bid-row {
  transition: background 0.9s ease-out;
}

/* Hover effects for rows */
.ask-row:hover,
.bid-row:hover {
  background-color: rgba(0, 0, 0, 0.05);
  cursor: default;
}

/* Button styles for precision controls */
button.active-precision {
  background-color: #3b82f6;
  color: white;
}

/* Spread indicator animation */
.spread-indicator {
  animation: pulse-bg 2s infinite;
}

@keyframes pulse-bg {
  0% {
    background: rgba(0, 0, 0, 0.02);
  }
  50% {
    background: rgba(0, 0, 0, 0.04);
  }
  100% {
    background: rgba(0, 0, 0, 0.02);
  }
}
</style>