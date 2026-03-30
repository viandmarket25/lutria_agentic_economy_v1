<template>
  <div class="p-0 text-gray-100">
    <!-- Single box to show concatenated log -->
    <div
      class="bg-[#f8f8f8] p-1 py-2 border-t  text-xs text-gray-700"
      v-if="concatenatedLog"
    >
      <!-- Dynamic header based on logType -->
      <span
        :class="{
          'text-green-500': logType === 'success',
          'text-yellow-500': logType === 'warning',
          'text-red-500': logType === 'error',
        }"
        class=" "
      >
       
        {{ logType.toUpperCase() }}:  <span class=" text-gray-900 ">{{ concatenatedLog }}</span>
      </span>
     
    </div>
  </div>
</template>

<script>
import validateCode from "@/utils/validator";

export default {
  name: "DebuggerConsole",
  props: {
    code: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      concatenatedLog: "", // Combined error/warning messages
      logType: "success", // Default type
    };
  },
  watch: {
    code: {
      immediate: true,
      handler(newCode) {
        this.analyzeCode(newCode);
      },
    },
  },
  methods: {
    analyzeCode(code) {
      const validation = validateCode(code);
      const messages = []; // Array to hold all messages

      if (validation.isValid) {
        this.logType = "success";
        this.concatenatedLog = "Code is valid and safe!";
      } else {
        this.logType = "error";

        // Combine all errors into messages
        if (validation.errors) {
          validation.errors.forEach((err) => {
            messages.push(
              `${err.type || "Error"}: ${err.message}${
                err.line ? " (Line " + err.line + ")" : ""
              }`
            );
          });
        }

        // Add warnings if any
        if (validation.warnings && validation.warnings.length > 0) {
          this.logType = "warning";
          validation.warnings.forEach((warn) => {
            messages.push(`Warning: ${warn.message}`);
          });
        }

        // Join all messages into a single string
        this.concatenatedLog = messages.join(" | ");
      }
    },
  },
};
</script>

<style scoped>
/* Tailwind CSS handles styling */
</style>