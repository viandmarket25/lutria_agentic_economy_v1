<template>
  <div class="fixed inset-0 flex items-center justify-center bg-theme-primary z-50">
    <div class="flex flex-col items-center gap-6">
      <!-- Minimal Spinner -->
      <div class="relative w-10 h-10">
        <div class="absolute inset-0 border-4 border-theme/10 rounded-box"></div>
        <div class="absolute inset-0 border-2 border-gray-400 rounded-box animate-spin"></div>
      </div>
      
      <!-- Single Status Line -->
      <div class="text-theme-secondary text-[12px] font-medium tracking-wide">Initializing...</div>
    </div>
  </div>
</template>

<script setup>
// No props or logic needed for this simple loading screen
</script>
