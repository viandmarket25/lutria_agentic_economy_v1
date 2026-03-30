<template>
  <div class="mb-1.5">
    <div ref="dropdownContainer" class="relative">
      <span
        v-if="name"
        class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary"
      >
        {{ name }}
      </span>
      <span
        tabindex="0"
        role="button"
        class="w-full cursor-pointer p-1 pr-10 pl-24 text-[13px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent flex justify-between items-center"
        @click="toggleDropdown"
      >
        <span class="flex items-center">
            <img v-if="selectedItem && selectedItem.imageUrl" :src="selectedItem.imageUrl" alt="Layout Icon" class="w-5 h-5 mr-2" />
            {{ selectedLabel || placeholder }}
        </span>
        <svg
          class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-secondary"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 9l-7 7-7-7"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <div
        v-if="isOpen"
        class="absolute mt-1 w-full bg-theme-tertiary border border-theme-lux rounded-lg shadow-lg z-50"
      >
        <ul class="max-h-60 overflow-y-auto p-1">
          <li
            v-for="(item, index) in items"
            :key="index"
            @click="selectItem(item)"
            class="cursor-pointer px-4 py-1 rounded-md text-[13px] text-theme-primary hover:bg-accent hover:text-white flex items-center"
          >
            <img v-if="item.imageUrl" :src="item.imageUrl" alt="Layout Icon" class="w-5 h-5 mr-2" />
            {{ item.name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    items: {
      type: Array,
      required: true,
    },
    placeholder: {
      type: String,
      default: "Select...",
    },
    modelValue: {
      type: [String, Number],
      default: null,
    },
    name: String,
  },
  data() {
    return {
      isOpen: false,
    };
  },
  computed: {
    selectedLabel() {
      const selected = this.items.find(item => item.value === this.modelValue);
      return selected ? selected.name : null;
    },
    selectedItem() {
        return this.items.find(item => item.value === this.modelValue);
    },
  },
  methods: {
    toggleDropdown() {
      this.isOpen = !this.isOpen;
    },
    selectItem(item) {
      this.$emit("update:modelValue", item.value);
      this.isOpen = false;
    },
  },
};
</script>