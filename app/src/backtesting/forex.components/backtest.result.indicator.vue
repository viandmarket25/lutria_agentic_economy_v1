<template>

  <!---  bg-theme-tertiary  fixed border bg-theme-secondary shadow {{ roi.toLocaleString() }}-->
  <div class=" z-50  left-w/2 top-[50px]  text-[11px]  border-theme-lux rounded-md px-2 py-0.5  flex text-theme-primary items-center space-x-3">
    <span class=" flex items-center">
      <span class="mr-0.5" :class="roiColor">{{ ui.formatNumber(roi) }}%<span v-if="roiEmoji"> {{ roiEmoji }}</span></span> ROI /
      {{ tx }} TX
    </span>
    <div class="flex items-center space-x-2 ">
      <span class="flex items-center">
        <span class="mr-0.5" :class="wrColor">{{ wr }}%<span v-if="wrEmoji"> {{ wrEmoji }}</span></span> WR
      </span>
      <span class="flex items-center">
        <span class="mr-0.5" :class="ddColor">{{ dd }}%<span v-if="ddEmoji"> {{ ddEmoji }}</span></span> DD
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: "BacktestResultIndicator",
  props: {
    roi: {
      type: Number,
      required: true,
    },
    tx: {
      type: Number,
      required: true,
    },
    wr: {
      type: Number,
      required: true,
    },
    dd: {
      type: Number,
      required: true,
    },
  },
  computed: {
    roiColor() {
      return this.roi > 0 ? "text-green-500 font-bold" : "text-red-400 font-bold";
    },
    wrColor() {
      return this.wr >= 50 ? "text-green-500 font-bold" : "text-yellow-500 font-bold";
    },
    ddColor() {
      return this.dd < 10 ? "text-green-500 font-bold" : this.dd < 20 ? "text-yellow-500 font-bold" : "text-red-500 font-bold";
    },
    roiEmoji() {
      if (this.roi > 70) return "🔥";
      if (this.roi > 20) return "🚀";
      if (this.roi > 10) return "💰";
      if (this.roi < -20) return "💀";
      return "";
    },
    wrEmoji() {
      if (this.wr >= 70) return "🔥";
      if (this.wr < 20) return "😬";
      return "";
    },
    ddEmoji() {
      if (this.dd < 2) return ""// "🟢";
      if (this.dd > 40) return "😱";
      return "";
    }
  },
};
</script>

<!-- Mock usage example for dev/demo -->
<!--
<BacktestResultIndicator :roi="12" :tx="234" :wr="56" :dd="8" />
<BacktestResultIndicator :roi="-5" :tx="120" :wr="42" :dd="22" />
-->

<style scoped>
/* ...existing code... */
</style>