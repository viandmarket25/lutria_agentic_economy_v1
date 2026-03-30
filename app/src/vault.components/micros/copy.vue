<template>
  <div class="relative -bottom-0.5 ">
    <!-- Feedback Message -->
    <div v-if="showMessage"
      class=" lowercase z-50 select-none absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-full bg-theme-secondary border border-theme-lux text-green-500 text-[10px] py-0.5 px-2 rounded-lg shadow-md transition-opacity duration-500 opacity-100">
      Copied!
    </div>

    <!-- Button -->
    <button @click="copyToClipboard" id="hs-as-table-table-export-dropdown" type="button"
      class=" inline-flex items-center gap-x-2 text-xs font-medium rounded-lg  text-gray-800 disabled:opacity-50 disabled:pointer-events-none">

      <svg class="  text-theme-tertiary cursor-pointer  inline-flex  w-[18px] h-[18px] " width="40" height="40"
        viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M9 15C9 10.5817 12.5817 7 17 7H22C22.5523 7 23 7.44772 23 8C23 8.55228 22.5523 9 22 9H17C13.6863 9 11 11.6863 11 15V24C11 24.5523 10.5523 25 10 25C9.44772 25 9 24.5523 9 24V15Z"
          fill="currentColor" />
        <path
          d="M25.7954 10.7586C24.996 10.6923 24.0068 10.6923 22.7712 10.6923H20.8651C19.6296 10.6923 18.6404 10.6923 17.841 10.7586C17.0199 10.8267 16.3107 10.9699 15.6587 11.3072C14.6141 11.8476 13.7676 12.7085 13.238 13.7638C12.9084 14.4206 12.7683 15.1351 12.7015 15.9653C12.6363 16.7752 12.6364 17.778 12.6364 19.0341V24.6582C12.6364 25.9143 12.6363 26.9171 12.7015 27.727C12.7683 28.5572 12.9084 29.2717 13.238 29.9285C13.7676 30.9838 14.6141 31.8447 15.6587 32.3851C16.3107 32.7224 17.0199 32.8656 17.841 32.9337C18.6404 33 19.6296 33 20.8652 33H22.7712C24.0068 33 24.996 33 25.7954 32.9337C26.6164 32.8656 27.3257 32.7224 27.9776 32.3851C29.0223 31.8447 29.8688 30.9838 30.3984 29.9285C30.7279 29.2717 30.868 28.5572 30.9348 27.727C31 26.9171 31 25.9144 31 24.6583V19.034C31 17.7779 31 16.7752 30.9348 15.9653C30.868 15.1351 30.7279 14.4206 30.3984 13.7638C29.8688 12.7085 29.0223 11.8476 27.9776 11.3072C27.3257 10.9699 26.6164 10.8267 25.7954 10.7586Z"
          fill="currentColor" />
      </svg>



    </button>
  </div>
</template>

<script>
export default {
  props: {
    content: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      showMessage: false,
    };
  },
  methods: {
    async copyToClipboard() {
      try {
        await navigator.clipboard.writeText(this.content);
        this.showMessage = true;
        setTimeout(() => {
          this.showMessage = false;
        }, 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  }
}
</script>

<style scoped>
/* Optional additional styles */
</style>