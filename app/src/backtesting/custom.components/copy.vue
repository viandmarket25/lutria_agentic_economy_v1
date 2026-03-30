<template>
    <div class="relative -bottom-0.5 ">
      <!-- Feedback Message -->
      <div v-if="showMessage" class=" lowercase z-50 select-none absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-full bg-theme-secondary border border-theme-lux text-green-500 text-[10px] py-0.5 px-2 rounded-lg shadow-md transition-opacity duration-500 opacity-100">
        Copied!
      </div>
  
      <!-- Button -->
      <button 
        @click="copyToClipboard" 
        id="hs-as-table-table-export-dropdown" 
        type="button" 
        class=" inline-flex items-center gap-x-2 text-xs font-medium rounded-lg  text-gray-800 disabled:opacity-50 disabled:pointer-events-none">
        <svg class="  text-theme-tertiary cursor-pointer  inline-flex  w-3 h-3 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
          <path d="M7.5 3.375c0-1.036.84-1.875 1.875-1.875h.375a3.75 3.75 0 0 1 3.75 3.75v1.875C13.5 8.161 14.34 9 15.375 9h1.875A3.75 3.75 0 0 1 21 12.75v3.375C21 17.16 20.16 18 19.125 18h-9.75A1.875 1.875 0 0 1 7.5 16.125V3.375Z" />
          <path d="M15 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 17.25 7.5h-1.875A.375.375 0 0 1 15 7.125V5.25ZM4.875 6H6v10.125A3.375 3.375 0 0 0 9.375 19.5H16.5v1.125c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V7.875C3 6.839 3.84 6 4.875 6Z" />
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