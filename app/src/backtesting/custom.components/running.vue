<template>
  <div class=" relative -bottom-[2.9px] running-indicator bg-theme-tertiary h-[14px] ">
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</template>

<script>
export default {
  name: 'RunningIndicator'
}
</script>

<style scoped>
.running-indicator {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  background-color: #bec1c0c9;
  border-radius: 30%;
  animation: bounce 1.6s infinite ease-in-out;
}

.dot:nth-child(1) {
  animation-delay: -0.62s;
}

.dot:nth-child(2) {
  animation-delay: -0.36s;
}

@keyframes bounce {
  0%, 80%, 100% { 
    transform: scale(0);
  }
  40% { 
    transform: scale(1);
  }
}
</style>
