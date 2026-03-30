<template>
    <div class="flex flex-col h-full">
        <!-- Search and Filter Bar -->
        <div class="p-2 space-y-2">
            <div class="relative">
                <input v-model="search" type="text" class="w-full p-1 pl-8 text-[13px] rounded-lg bg-theme-tertiary border 
                    border-theme-lux text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="Search markets...">
                <svg class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-secondary"
                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            </div>

            <!-- Market Type Filters -->
            <div class="flex space-x-1 overflow-x-auto scrollbar-hide">
                <button v-for="type in marketTypes" :key="type" @click="selectedType = type" :class="[
                    'px-2 py-1 text-[10.6px] rounded-md whitespace-nowrap',
                    selectedType === type
                        ? 'tab-active-bg-lux text-theme-primary'
                        : 'tab-inactive-bg-lux text-theme-secondary hover:bg-theme-lux'
                ]">
                    {{ type.charAt(0).toUpperCase() + type.slice(1) }}
                </button>
            </div>
        </div>

        <!-- Markets List -->
        <div class="flex-1 overflow-y-auto">
            <div class="grid grid-cols-3 px-2 py-1 text-[11px] text-theme-tertiary border-b border-theme-lux">
                <div>Symbol</div>
                <div class="text-right">Price</div>
                <div class="text-right">24h Change</div>
            </div>

            <!-- border-b border-theme-lux   -->
            <div v-for="(market, index) in filteredMarkets" :key="market.symbol" @click="selectMarket(market)"
                class="grid grid-cols-3 px-1.5 py-1 hover:bg-theme-lux cursor-pointer ">

                <div class="flex ">
                    <span v-if="false" class=" w-[24px]">
                        <svg 
                        v-if="index==0"
                        class=" mr-0.5 mt-2 w-4 h-4 text-purple-600 " width="40" height="40"
                        
                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd" />
</svg>

                        <svg 
                        v-if="index==0 && false"
                        class=" mr-0.5 mt-2 w-5 h-5 text-purple-600 " width="40" height="40"
                            viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M20.8082 7.01295C20.6031 6.99568 20.3968 6.99568 20.1917 7.01295C19.1744 7.09855 18.4064 7.69122 17.723 8.45798C17.0599 9.20209 16.3417 10.2682 15.4618 11.5744L15.4195 11.6372C14.8904 12.4226 14.7404 12.6243 14.5561 12.767C14.5295 12.7875 14.5024 12.8073 14.4747 12.8262C14.2822 12.9575 14.0445 13.0379 13.1347 13.2989L13.0618 13.3198C11.549 13.7538 10.3141 14.1081 9.40205 14.5095C8.46201 14.9232 7.66191 15.4713 7.26653 16.4125C7.18679 16.6024 7.12312 16.7985 7.07616 16.999C6.84339 17.9928 7.16872 18.9066 7.68614 19.7942C8.1882 20.6554 8.97917 21.6685 9.94833 22.9098L9.99493 22.9695C10.5776 23.7158 10.723 23.921 10.8017 24.1408C10.813 24.1724 10.8234 24.2044 10.8328 24.2367C10.8982 24.4609 10.9011 24.7125 10.8679 25.6591L10.8653 25.7348C10.8101 27.3093 10.7651 28.5942 10.8647 29.5863C10.9672 30.6086 11.2405 31.5394 12.0128 32.2068C12.1686 32.3414 12.3354 32.4627 12.5114 32.5694C13.3846 33.0986 14.3541 33.0711 15.3575 32.8528C16.3311 32.6409 17.5381 32.201 19.0169 31.662L19.0882 31.636C19.9775 31.3119 20.217 31.2371 20.4497 31.2301C20.4832 31.2291 20.5167 31.2291 20.5502 31.2301C20.7829 31.2371 21.0224 31.3119 21.9117 31.636L21.983 31.662C23.4618 32.201 24.6688 32.6409 25.6424 32.8528C26.6458 33.0711 27.6153 33.0986 28.4885 32.5694C28.6645 32.4627 28.8313 32.3414 28.9871 32.2068C29.7594 31.5394 30.0326 30.6086 30.1352 29.5863C30.2348 28.5942 30.1897 27.3093 30.1346 25.7348L30.1319 25.6591C30.0988 24.7125 30.1017 24.4609 30.1671 24.2367C30.1765 24.2044 30.1869 24.1724 30.1982 24.1408C30.2769 23.921 30.4223 23.7158 31.005 22.9695L31.0515 22.9098C32.0207 21.6685 32.8117 20.6554 33.3137 19.7942C33.8312 18.9066 34.1565 17.9928 33.9237 16.999C33.8768 16.7985 33.8131 16.6024 33.7334 16.4125C33.338 15.4713 32.5379 14.9232 31.5978 14.5095C30.6858 14.1081 29.4509 13.7538 27.9381 13.3198L27.8652 13.2989C26.9554 13.0379 26.7176 12.9575 26.5252 12.8262C26.4975 12.8073 26.4704 12.7876 26.4438 12.767C26.2595 12.6243 26.1095 12.4226 25.5804 11.6372L25.5381 11.5744C24.6581 10.2682 23.94 9.2021 23.2769 8.45798C22.5935 7.69122 21.8255 7.09855 20.8082 7.01295Z"
                                fill="currentColor" />
                        </svg></span>

                    <div class="flex flex-col">
                        <span class="text-[12px] font-medium text-theme-primary">{{ market.symbol }}
                               <span  class=" inline-flex ">
                        <svg 
                        v-if="index==0"
                        class=" inline-flex relative -bottom-[2.6px] w-4 h-4 text-purple-600 " width="40" height="40"
                        
                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd" />
</svg>

                     </span></span>
                        <span class="text-[10px] text-theme-tertiary">Spread: {{ market.spread }}</span>
                    </div>
                </div>

                <div class="text-right flex flex-col">
                    <span class="text-[12px] text-theme-primary">{{ market.price }}</span>
                    <span class="text-[10px] text-theme-tertiary">Vol: {{ market.volume }}K</span>
                </div>
                <div class="text-right text-[11px] ">
                    <span :class="market.change >= 0 ? 'text-green-500' : 'text-red-500'">
                        {{ market.change >= 0 ? '+' : '' }}{{ market.change }}%
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Markets',
    data() {
        return {
            search: '',
            selectedType: 'all',
            marketTypes: ['all', 'forex', 'crypto', 'indices', 'commodities'],
            markets: [
                { symbol: 'EUR/USD', type: 'forex', price: '1.0932', volume: 125, change: 0.12, spread: 0.2 },
                { symbol: 'GBP/USD', type: 'forex', price: '1.2645', volume: 98, change: -0.08, spread: 0.3 },
                { symbol: 'USD/JPY', type: 'forex', price: '148.12', volume: 112, change: 0.25, spread: 0.4 },
                { symbol: 'BTC/USD', type: 'crypto', price: '52,145', volume: 892, change: 1.45, spread: 1.0 },
                { symbol: 'ETH/USD', type: 'crypto', price: '3,245', volume: 445, change: 2.1, spread: 0.8 },
                { symbol: 'XAU/USD', type: 'commodities', price: '2,024.50', volume: 78, change: -0.32, spread: 0.5 },
                { symbol: 'US30', type: 'indices', price: '38,892', volume: 234, change: 0.75, spread: 1.2 },
                { symbol: 'NAS100', type: 'indices', price: '17,892', volume: 156, change: 1.2, spread: 1.4 },
            ]
        }
    },
    computed: {
        filteredMarkets() {
            return this.markets.filter(market => {
                const matchesSearch = market.symbol.toLowerCase().includes(this.search.toLowerCase());
                const matchesType = this.selectedType === 'all' || market.type === this.selectedType;
                return matchesSearch && matchesType;
            });
        }
    },
    methods: {
        selectMarket(market) {
            this.$emit('select-market', market);
        }
    }
}
</script>
