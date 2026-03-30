<template>
  <div class="grid gap-4 grid-cols-2 p-4">
    <!-- Stock Card -->
    <div class="bg-lime-400 rounded-2xl p-4 text-black shadow-md">
      <div class="flex justify-between items-center">
        <div class="flex items-center gap-2">
          <img src="https://logo.clearbit.com/microsoft.com" alt="MSFT" class="w-6 h-6 rounded-full" />
          <div>
            <p class="text-sm font-bold">MSFT</p>
            <p class="text-xs text-black/70">Microsoft Corp</p>
          </div>
        </div>
        <button class="w-6 h-6 bg-black/10 rounded-full flex items-center justify-center">
          <span class="material-icons text-sm">trending_up</span>
        </button>
      </div>
      <p class="text-2xl font-bold mt-4">$21,312.<span class="opacity-70">87</span></p>
      <p class="text-sm mt-2">↑ 1.72$90 (0.57%)</p>
      <div class="mt-4">
        <span class="material-icons">analytics</span>
      </div>
    </div>

    <!-- Chart Card -->
    <div class="bg-black rounded-2xl p-4 text-lime-400 shadow-md">
      <div class="flex justify-between items-center">
        <div class="flex items-center gap-2">
          <img src="https://logo.clearbit.com/microsoft.com" alt="MSFT" class="w-6 h-6 rounded-full" />
          <div>
            <p class="text-sm font-bold text-white">MSFT</p>
            <p class="text-xs text-white/50">Microsoft Corp</p>
          </div>
        </div>
        <button class="w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center">
          <span class="material-icons text-sm text-black">trending_up</span>
        </button>
      </div>
      <p class="text-2xl font-bold mt-4 text-white">$21,312.<span class="opacity-60">87</span></p>
      <p class="text-sm mt-2 text-lime-400">↑ 9.13$ (1.62%) Today</p>
      <!-- Placeholder Chart -->
      <div class="mt-4 h-24 bg-lime-400/10 rounded-md"></div>
      <div class="flex justify-between text-xs text-white/60 mt-2">
        <span>1D</span><span>1W</span><span>1M</span><span>3M</span><span>6M</span>
      </div>
    </div>

    <!-- Portfolio Value Card -->
    <div class="bg-black text-white rounded-2xl p-4 col-span-2 flex justify-between items-center shadow-md">
      <div>
        <p class="text-xs text-white/50">Portfolio Value</p>
        <p class="text-xl font-bold">$21,312.<span class="opacity-60">87</span></p>
        <p class="text-sm text-lime-400">↑ 9.13$ (1.62%)</p>
      </div>
      <div class="text-right">
        <p class="text-xs text-white/50">Lots</p>
        <p class="text-xl font-bold">x10</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script logic needed for static display
</script>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
</style>