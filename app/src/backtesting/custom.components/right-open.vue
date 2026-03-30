<template>
  <div class="relative overflow-hidden">
  

    <!-- Right Edge Trigger Area -->
    <div
      class="screen-edge-trigger"
      @mouseenter="openPanel"
    ></div>

    <!-- Slide Panel -->
    <div
      class=" bg-layout border border-theme-layout  my-3 rounded-lg slide-panel fixed right-0 pr-10 top-0 h-full w-[120px]   shadow-xl z-50 p-6 overflow-y-auto transition-transform duration-300 ease-in-out"
      :class="{ 'translate-x-0': isOpen, 'translate-x-full': !isOpen }"
    >



      <div class=" flex justify-between items-center mb-6">
      
        <button
          @click="closePanel"
          class="text-gray-500 hover:text-gray-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <div class="space-y-4">
 

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isOpen = ref(false);

const openPanel = () => {
  isOpen.value = true;
};

const closePanel = () => {
  isOpen.value = false;
};

const handleClickOutside = (event) => {
  const panel = document.querySelector('.slide-panel');
  const trigger = document.querySelector('.screen-edge-trigger');
  
  if (!panel.contains(event.target) && event.target !== trigger) {
    closePanel();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.screen-edge-trigger {
  position: fixed;
  right: 0;
  top: 0;
  width: 20px;
  height: 100vh;
  z-index: 40;
}
</style>