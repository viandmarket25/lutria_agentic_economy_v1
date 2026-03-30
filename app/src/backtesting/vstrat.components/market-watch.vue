<template>
    <div class="flex flex-col h-full ">
      <!-- Header with Search -->
      <div class="sticky top-0 z-10 p-1 border-b border-gray-100 ">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Search symbol..."
          class="w-full px-2 py-1.5 text-[11px] bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
  
      <!-- Column Headers -->
      <div class="grid grid-cols-3 px-2 py-1.5 bg-gray-50 border-b border-gray-100 text-[11px] font-medium text-gray-600">
        <div class="cursor-pointer hover:text-gray-900" @click="sort('symbol')">Symbol</div>
        <div class="text-right cursor-pointer hover:text-gray-900" @click="sort('price')">Price</div>
        <div class="text-right cursor-pointer hover:text-gray-900" @click="sort('change')">Change %</div>
      </div>
  
      <!-- Market List -->
      <div class="flex-1   overflow-y-auto">
        <div v-if="filteredMarkets.length === 0" class="p-4 text-center text-[11px] text-gray-500">
          No markets found
        </div>
        
        <div v-else>
          <div
            v-for="market in filteredMarkets"
            :key="market.symbol"
            :class="[
              'grid grid-cols-3 px-2 py-1.5 border-b border-gray-100 text-[11px] cursor-pointer',
              'hover:bg-blue-50/50 transition-colors duration-100',
              selectedSymbol === market.symbol ? 'bg-blue-50' : ''
            ]"
            @click="selectMarket(market)"
          >
            <div class="font-medium">{{ market.symbol }}</div>
            <div class="text-right font-mono">{{ market.price.toFixed(5) }}</div>
            <div 
              class="text-right font-mono"
              :class="market.change >= 0 ? 'text-green-600' : 'text-red-600'"
            >
              {{ market.change >= 0 ? '+' : '' }}{{ (market.change * 100).toFixed(2) }}%
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "MarketWatch",
    props: {
      markets: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        searchQuery: '',
        sortKey: 'symbol',
        sortDir: 'asc',
        selectedSymbol: null
      }
    },
    computed: {
      filteredMarkets() {
        let result = [...this.markets]
        
        // Search filter
        if (this.searchQuery) {
          result = result.filter(market => 
            market.symbol.toLowerCase().includes(this.searchQuery.toLowerCase())
          )
        }
        
        // Sort
        result.sort((a, b) => {
          const modifier = this.sortDir === 'asc' ? 1 : -1
          if (a[this.sortKey] < b[this.sortKey]) return -1 * modifier
          if (a[this.sortKey] > b[this.sortKey]) return 1 * modifier
          return 0
        })
        
        return result
      }
    },
    methods: {
      sort(key) {
        if (this.sortKey === key) {
          this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc'
        } else {
          this.sortKey = key
          this.sortDir = 'asc'
        }
      },
      selectMarket(market) {
        this.selectedSymbol = market.symbol
        this.$emit('select-market', market)
      }
    }
  }
  </script>