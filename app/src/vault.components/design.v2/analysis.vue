<template>
    <!-- border-2 
     
    bg-white/90 dark:bg-gray-900/80
    
    -->
  <div
    class="

    bg-theme-primary
    
    mx-1 px-3 py-1 w-full group min-h-[36px] 
     rounded-box p-0  border-gray-100 dark:border-gray-800 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-500 ease-out"
  >
    <div class="flex items-center justify-between">
      <!-- Price Section -->
      <div class="text-left">
        <div
          class=" items-center flex text-[13px] font-light text-gray-900 dark:text-gray-50 tracking-tight transition-all duration-500"
          :class="{
            'text-emerald-600 dark:text-emerald-400': priceChange > 0,
            'text-rose-600 dark:text-rose-400': priceChange < 0
          }"
        >
               <svg class=" opacity-60 inline-flex mr-1 w-3 h-3 " width="24" height="24" viewBox="0 0 24 24" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_112_1380)">
                    <path
                      d="M3.90043 17.3486C4.04728 17.2019 4.24638 17.1195 4.45394 17.1195H23.6078C23.9567 17.1195 24.1313 17.5414 23.8845 17.788L20.0998 21.5698C19.9529 21.7165 19.7538 21.7989 19.5462 21.7989H0.392443C0.0435215 21.7989 -0.131151 21.377 0.115674 21.1304L3.90043 17.3486Z"
                      fill="url(#paint0_linear_112_1380)" />
                    <path
                      d="M3.90043 3.22915C4.04728 3.08242 4.24638 3 4.45394 3H23.6078C23.9567 3 24.1313 3.42192 23.8845 3.66855L20.0998 7.45031C19.9529 7.59703 19.7538 7.67944 19.5462 7.67944H0.392443C0.0435215 7.67944 -0.131151 7.25751 0.115674 7.01091L3.90043 3.22915Z"
                      fill="url(#paint1_linear_112_1380)" />
                    <path
                      d="M20.0998 10.2717C19.9529 10.125 19.7538 10.0426 19.5462 10.0426H0.392443C0.0435215 10.0426 -0.131151 10.4645 0.115674 10.7112L3.90043 14.4929C4.04728 14.6396 4.24638 14.7221 4.45394 14.7221H23.6078C23.9567 14.7221 24.1313 14.3001 23.8845 14.0535L20.0998 10.2717Z"
                      fill="url(#paint2_linear_112_1380)" />
                  </g>
                  <defs>
                    <linearGradient id="paint0_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926" y2="23.2272"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#00FFA3" />
                      <stop offset="1" stop-color="#DC1FFF" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926" y2="23.2272"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#00FFA3" />
                      <stop offset="1" stop-color="#DC1FFF" />
                    </linearGradient>
                    <linearGradient id="paint2_linear_112_1380" x1="16.2255" y1="-2.15662" x2="2.97926" y2="23.2272"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#00FFA3" />
                      <stop offset="1" stop-color="#DC1FFF" />
                    </linearGradient>
                    <clipPath id="clip0_112_1380">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
          ${{ currentPrice.toFixed(2) }}
        </div>
        <div
          class="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5 font-medium transition-all duration-300"
        >
          <span v-if="priceChange >= 0">↗</span>
          <span v-else>↘</span>
          {{ Math.abs(priceChange).toFixed(2) }}
        </div>
      </div>

      <!-- Thinking Agent 
       
       <div
          class="relative w-4 h-4 flex items-center justify-center"
          aria-label="thinking agent"
        >
          <div
            class="absolute w-full h-full rounded-full border-2 border-blue-500 border-t-transparent animate-spin-slow"
          ></div>
          <div
            class="absolute w-2 h-2 bg-blue-500/80 rounded-full blur-[1px]"
          ></div>
        </div>
        
        -->
      <div class="flex items-center gap-3">
        <div
          class="relative w-4 h-4 flex items-center justify-center"
          aria-label="thinking agent"
        >
          <div
            class="absolute w-full h-full rounded-[12px] border-2 border-gray-500 border-t-transparent animate-spin-slow"
          ></div>
          <div
            class="absolute w-2 h-2 bg-gray-400/80 rounded-md blur-[1px]"
          ></div>
        </div>

        <div
          class="text-[12px] text-theme-tertiary dark:text-gray-300 italic select-none transition-all duration-700"
        >
          {{ currentThought }}
        </div>
      </div>

      <!-- Decision Capsule -->
      <div
        class=" px-4 py-1 rounded-xl text-[12px] font-medium tracking-wide border border-transparent transition-all duration-500"
        :class="{
          'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300':
            currentDecision === 'buy' || currentDecision === 'trust',
          'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300':
            currentDecision === 'sell' || currentDecision === 'breathe',
          'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300':
            currentDecision === 'hold' || currentDecision === 'watch' || currentDecision === 'wait'
        }"
      >
        {{ currentDecision }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TradingHorizon',
  data() {
    return {
      currentPrice: 154.32,
      previousPrice: 154.32,
      currentThought: 'listening to market whispers',
      currentDecision: 'hold',
      thoughts: [
        'listening to market whispers',
        'feeling the pulse',
        'reading between lines',
        'watching the flow',
        'breathing with data'
      ],
      decisions: ['hold', 'wait', 'watch', 'trust', 'breathe']
    }
  },
  computed: {
    priceChange() {
      return this.currentPrice - this.previousPrice
    }
  },
  mounted() {
    // Simulate price changes
    setInterval(() => {
      this.previousPrice = this.currentPrice
      this.currentPrice += (Math.random() - 0.5) * 1.8
    }, 2000)

    // Cycle thoughts & decisions poetically
    let index = 0
    setInterval(() => {
      this.currentThought = this.thoughts[index]
      this.currentDecision = this.decisions[index]
      index = (index + 1) % this.thoughts.length
    }, 3500)
  }
}
</script>

<style scoped>
@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin-slow {
  animation: spin-slow 3.5s linear infinite;
}
</style>