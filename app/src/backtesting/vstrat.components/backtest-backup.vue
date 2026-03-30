<template>
  <div class="container mx-auto px-2 py-0.5 ">
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2">
      <div 
        v-for="(value, key, index) in metrics" 
        :key="key" 
        class="relative group"
      >
        <div 
          class="
            p-3 
            rounded-xl
            bg-theme-tertiary 
            border border-theme-lux
            transform transition-all duration-200
            hover:shadow-md hover:border-accent
            hover:scale-[1.02]
          "
        >
          <!-- Metric Key -->
          <div 
            class="
              text-[11px] 
              font-medium 
              text-theme-secondary
              tracking-wider 
              truncate
            "
          >
            {{ formatKey(key) }}
          </div>

          <!-- Metric Value -->
          <div 
            :class="[
              'text-[15px] font-semibold mt-1.5',
              getMetricStatus(key, value)?.color || 'text-theme-primary'
            ]"
          >
            {{ formatValue(key, value) }}
          </div>

          <!-- Status Icon -->
          <component 
            v-if="getMetricStatus(key, value)"
            :is="getMetricStatus(key, value)?.icon" 
            class="
              absolute 
              top-3
              right-3 
              w-4 
              h-4 
              text-theme-secondary
              opacity-50
              group-hover:opacity-100
              transition-opacity
            "
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import { Info, TrendingUp, TrendingDown } from 'lucide-vue-next';

export default defineComponent({
  name: 'BacktestResult',
  components: {
    Info,
    TrendingUp,
    TrendingDown
  },
  props: {
    metrics: {
      type: Object,
      required: true
    }
  },

  methods: {
    formatKey(key) {
      return key
        .replace(/([A-Z])/g, ' $1')
        .trim();
    },
    
    formatValue(key, value) {
      if (typeof value === 'number') {
        if (key.toLowerCase().includes('rate') || key.toLowerCase().includes('percent')) {
          return `${value.toFixed(1)}%`;
        }
        if (value >= 1000000) {
          return new Intl.NumberFormat('en-US', {
            notation: 'compact',
            maximumFractionDigits: 2
          }).format(value);
        }
        return new Intl.NumberFormat('en-US', {
          maximumFractionDigits: 2
        }).format(value);
      }
      return value;
    },

    getMetricStatus(key, value) {
      if (typeof value !== 'number') return null;

      const keyLower = key.toLowerCase();
      if (keyLower.includes('profit') || keyLower.includes('return')) {
        return value >= 0
          ? {
              icon: TrendingUp,
              color: 'text-emerald-500'
            }
          : {
              icon: TrendingDown,
              color: 'text-rose-500'
            };
      }

      return {
        icon: Info,
        color: 'text-theme-primary'
      };
    }
  }
});
</script>