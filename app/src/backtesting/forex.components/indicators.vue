<template>
  <div class=" z-50 indicators-form p-4 mt-[600px] ">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-[12px] font-semibold text-theme-secondary">
        <svg class="w-4 h-4 text-green-600 inline-flex mb-0.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/>
          <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
          <path d="M12 2v2"/>
          <path d="M12 22v-2"/>
          <path d="m17 20.66-1-1.73"/>
          <path d="M11 10.27 7 3.34"/>
          <path d="m20.66 17-1-1.73"/>
          <path d="m3.34 17 1.73-1"/>
          <path d="m17 3.34-1 1.73"/>
          <path d="m11 13.73-4 6.93"/>
        </svg>
        Technical Indicators
      </h3>
    </div>

    <!-- Active Indicators List -->
    <div v-if="activeIndicators.length > 0" class="space-y-4 mb-4">
      <div>
        <h4 class="text-[11px] font-semibold text-theme-secondary mb-2">Active Indicators</h4>
        <ul class="space-y-1">
          <li 
            v-for="(indicator, index) in activeIndicators" 
            :key="indicator.id + '-' + index" 
            class="flex justify-between items-center p-2 bg-theme-tertiary rounded-lg border border-theme-lux "
          >
            <span 
              class="text-[12px] font-medium text-theme-secondary flex-grow cursor-pointer hover:text-theme-primary"
              @click="openSettings(indicator, index)"
            >{{ indicator.name }}</span>
            <button 
              @click="removeIndicator(index)"
              class="text-theme-secondary hover:text-red-500 ml-2"
            >
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </div>

    <!-- Available Indicators List -->
    <div class="space-y-4">
      <div>
        <h4 class="text-[11px] font-semibold text-theme-secondary mb-2">Main Indicators</h4>
        <ul class="space-y-1">
          <li 
            v-for="indicator in mainIndicators" 
            :key="indicator.id" 
            @click="openSettings(indicator)"
            class="flex justify-between items-center p-2 bg-theme-tertiary rounded-lg border border-theme-lux cursor-pointer hover:bg-theme-hover"
          >
            <span class="text-[12px] font-medium text-theme-secondary">{{ indicator.name }}</span>
            <svg class="w-3 h-3 text-theme-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-[11px] font-semibold text-theme-secondary mb-2">Sub Indicators</h4>
        <ul class="space-y-1">
          <li 
            v-for="indicator in subIndicators" 
            :key="indicator.id" 
            @click="openSettings(indicator)"
            class="flex justify-between items-center p-2 bg-theme-tertiary rounded-lg border border-theme-lux cursor-pointer hover:bg-theme-hover"
          >
            <span class="text-[12px] font-medium text-theme-secondary">{{ indicator.name }}</span>
            <svg class="w-3 h-3 text-theme-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </li>
        </ul>
      </div>
    </div>

    <!-- Indicator Settings Modal -->
    <div v-if="showSettingsModal" class="fixed inset-0 flex items-center justify-center z-50 modal-container">
      <div class="absolute inset-0 bg-black bg-opacity-50" @click="closeSettings"></div>
      <div class="bg-theme-primary min-h-[400px] w-[400px] border border-theme-lux rounded-xl shadow-md relative z-10 modal-content">
        <div class="p-3 border-b border-theme-lux">
          <h3 class="text-[12px] font-semibold text-theme-secondary">{{ currentSettingsIndicator ? currentSettingsIndicator.name + ' Settings' : 'Indicator Settings' }}</h3>
        </div>
        
        <div class="p-4 space-y-4 settings-content">
          <!-- MA Settings Form -->
          <div v-if="currentSettingsIndicator && currentSettingsIndicator.id === 'ma'">
            <div class="flex justify-between items-center mb-2">
              <h4 class="text-[11px] font-semibold text-theme-secondary">MA Lines</h4>
              <button 
                @click="addMALine"
                class="inline-flex text-action-button items-center px-2 py-0.5 text-[11px] font-medium bg-action-button hover:bg-action-button/20 rounded-lg border border-theme-lux cursor-pointer"
              >
                Add Line
              </button>
            </div>
            
            <div class="space-y-2">
              <div 
                v-for="(line, index) in maSettings.lines" 
                :key="index" 
                class="flex items-center space-x-2 bg-theme-tertiary p-2 rounded-lg border border-theme-lux"
              >
                <input 
                  type="checkbox" 
                  v-model="line.enabled" 
                  class="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                >
                <label class="text-[12px] text-theme-secondary">MA {{ index + 1 }}</label>
                <input 
                  type="number" 
                  v-model.number="line.period" 
                  min="1"
                  class="flex-grow h-[25px] px-2 text-[12px] text-theme-primary font-medium bg-theme-secondary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <input 
                  type="color" 
                  v-model="line.color" 
                  class="h-[25px] w-6 px-0 border border-theme-lux rounded-md focus:outline-none"
                >
                 <input 
                  type="number" 
                  v-model.number="line.lineWidth" 
                  min="1"
                  max="5"
                   class="h-[25px] w-12 px-2 text-[12px] text-theme-primary font-medium bg-theme-secondary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                <button 
                  @click="removeMALine(index)" 
                  class="text-theme-secondary hover:text-red-500 ml-2"
                >
                  <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- EMA Settings Form -->
          <div v-else-if="currentSettingsIndicator && currentSettingsIndicator.id === 'ema'">
             <div class="space-y-2">
               <label class="block text-[11px] text-theme-secondary">Period</label>
                <input 
                  type="number" 
                  v-model.number="emaSettings.period" 
                  min="1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                <label class="block text-[11px] text-theme-secondary">Color</label>
                 <input 
                  type="color" 
                  v-model="emaSettings.color" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Line Width</label>
                 <input 
                  type="number" 
                  v-model.number="emaSettings.lineWidth" 
                  min="1"
                  max="5"
                   class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
             </div>
          </div>

          <!-- Bollinger Bands Settings Form -->
           <div v-else-if="currentSettingsIndicator && currentSettingsIndicator.id === 'bollinger'">
             <div class="space-y-2">
               <label class="block text-[11px] text-theme-secondary">Period</label>
                <input 
                  type="number" 
                  v-model.number="bollingerSettings.period" 
                  min="1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Multiplier</label>
                <input 
                  type="number" 
                  v-model.number="bollingerSettings.multiplier" 
                   step="0.1"
                  min="0.1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Color</label>
                 <input 
                  type="color" 
                  v-model="bollingerSettings.color" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                  <label class="block text-[11px] text-theme-secondary">Line Width</label>
                 <input 
                  type="number" 
                  v-model.number="bollingerSettings.lineWidth" 
                  min="1"
                  max="5"
                   class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
             </div>
          </div>

          <!-- MACD Settings Form -->
           <div v-else-if="currentSettingsIndicator && currentSettingsIndicator.id === 'macd'">
             <div class="space-y-2">
               <label class="block text-[11px] text-theme-secondary">Fast Period</label>
                <input 
                  type="number" 
                  v-model.number="macdSettings.fastPeriod" 
                  min="1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Slow Period</label>
                <input 
                  type="number" 
                  v-model.number="macdSettings.slowPeriod" 
                  min="1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Signal Period</label>
                <input 
                  type="number" 
                  v-model.number="macdSettings.signalPeriod" 
                  min="1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">MACD Line Color</label>
                 <input 
                  type="color" 
                  v-model="macdSettings.macdLineColor" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                  <label class="block text-[11px] text-theme-secondary">Signal Line Color</label>
                 <input 
                  type="color" 
                  v-model="macdSettings.signalLineColor" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Histogram Color (Bullish)</label>
                 <input 
                  type="color" 
                  v-model="macdSettings.histogramBullishColor" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Histogram Color (Bearish)</label>
                 <input 
                  type="color" 
                  v-model="macdSettings.histogramBearishColor" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Line Width</label>
                 <input 
                  type="number" 
                  v-model.number="macdSettings.lineWidth" 
                  min="1"
                  max="5"
                   class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
             </div>
          </div>

          <!-- RSI Settings Form -->
          <div v-else-if="currentSettingsIndicator && currentSettingsIndicator.id === 'rsi'">
             <div class="space-y-2">
               <label class="block text-[11px] text-theme-secondary">Period</label>
                <input 
                  type="number" 
                  v-model.number="rsiSettings.period" 
                  min="1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Color</label>
                 <input 
                  type="color" 
                  v-model="rsiSettings.color" 
                  class="w-full h-[30px] px-1 border border-theme-lux rounded-md focus:outline-none"
                >
                 <label class="block text-[11px] text-theme-secondary">Line Width</label>
                 <input 
                  type="number" 
                  v-model.number="rsiSettings.lineWidth" 
                  min="1"
                  max="5"
                   class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:border-[#666] focus:outline-none"
                >
             </div>
          </div>

          <!-- Placeholder for other indicator settings -->
          <p v-else-if="currentSettingsIndicator" class="text-theme-secondary text-[12px]">
            Settings for {{ currentSettingsIndicator.name }} will be implemented here.
          </p>
        </div>

        <div class="flex justify-end gap-2 p-3 border-t border-theme-lux">
          <button 
            @click="closeSettings"
            class="px-3 py-1 text-[12px] font-medium text-theme-secondary hover:bg-[#f0f0f0] rounded"
          >
            Cancel
          </button>
          <button 
            @click="saveSettings"
            class="px-3 py-1 text-[12px] font-medium text-action-button bg-action-button hover:bg-[#555] rounded-md"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IndicatorsForm',
  props: {
    chart: {
      type: Object,
      required: true
    },
    candlestickSeries: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      showSettingsModal: false,
      currentSettingsIndicator: null,
      currentSettingsIndicatorIndex: -1, 
      activeIndicators: [], 
      maSettings: { 
        lines: [
          { enabled: true, period: 7, color: '#FF0000', lineWidth: 2 },
          { enabled: true, period: 25, color: '#00FF00', lineWidth: 2 },
          { enabled: true, period: 99, color: '#0000FF', lineWidth: 2 }
        ]
      },
      emaSettings: { 
         period: 14,
         color: '#FFA500',
         lineWidth: 2
      },
       bollingerSettings: { 
          period: 20,
          multiplier: 2,
          color: '#ADD8E6',
          lineWidth: 2
       },
       macdSettings: { 
          fastPeriod: 12,
          slowPeriod: 26,
          signalPeriod: 9,
          macdLineColor: '#2962FF',
          signalLineColor: '#FF6D00',
          histogramBullishColor: '#4CAF50',
          histogramBearishColor: '#F44336',
           lineWidth: 2 
       },
       rsiSettings: { 
         period: 14,
         color: '#800080',
         lineWidth: 2
      },
      availableIndicators: [
        { id: 'ma', name: 'Moving Average (MA)', category: 'main' },
        { id: 'ema', name: 'Exponential Moving Average (EMA)', category: 'main' },
        { id: 'bollinger', name: 'Bollinger Bands', category: 'main' },
        { id: 'macd', name: 'MACD', category: 'sub' }, 
        { id: 'rsi', name: 'Relative Strength Index (RSI)', category: 'sub' },
      ]
    }
  },
  computed: {
    mainIndicators() {
      return this.availableIndicators.filter(ind => ind.category === 'main');
    },
    subIndicators() {
      return this.availableIndicators.filter(ind => ind.category === 'sub');
    }
  },
  methods: {
    openSettings(indicator, index = -1) {
      this.currentSettingsIndicator = indicator;
      this.currentSettingsIndicatorIndex = index; 

      // Load existing settings if editing an active indicator
      if (index > -1) {
        const activeIndicator = this.activeIndicators[index];
        if (activeIndicator.id === 'ma') {
          this.maSettings = JSON.parse(JSON.stringify(activeIndicator.settings));
        } else if (activeIndicator.id === 'ema') {
           this.emaSettings = JSON.parse(JSON.stringify(activeIndicator.settings));
        } else if (activeIndicator.id === 'bollinger') {
           this.bollingerSettings = JSON.parse(JSON.stringify(activeIndicator.settings));
        } else if (activeIndicator.id === 'macd') {
           this.macdSettings = JSON.parse(JSON.stringify(activeIndicator.settings));
        } else if (activeIndicator.id === 'rsi') {
           this.rsiSettings = JSON.parse(JSON.stringify(activeIndicator.settings));
        }
      } else {
        // Initialize default settings for new indicator
         if (indicator.id === 'ma') {
            this.maSettings = { 
               lines: [
                { enabled: true, period: 14, color: '#2962FF', lineWidth: 2 } 
               ]
            };
         } else if (indicator.id === 'ema') {
            this.emaSettings = { 
               period: 14,
               color: '#FFA500',
               lineWidth: 2
            };
         } else if (indicator.id === 'bollinger') {
            this.bollingerSettings = { 
               period: 20,
               multiplier: 2,
               color: '#ADD8E6',
               lineWidth: 2
            };
         } else if (indicator.id === 'macd') {
            this.macdSettings = { 
               fastPeriod: 12,
               slowPeriod: 26,
               signalPeriod: 9,
               macdLineColor: '#2962FF',
               signalLineColor: '#FF6D00',
               histogramBullishColor: '#4CAF50',
               histogramBearishColor: '#F44336',
               lineWidth: 2
            };
         } else if (indicator.id === 'rsi') {
            this.rsiSettings = { 
               period: 14,
               color: '#800080',
               lineWidth: 2
            };
         }
      }

      this.showSettingsModal = true;
    },
    closeSettings() {
      this.showSettingsModal = false;
      this.currentSettingsIndicator = null;
      this.currentSettingsIndicatorIndex = -1;
       // Reset settings data properties when closing
       this.maSettings = { 
        lines: [
          { enabled: true, period: 7, color: '#FF0000', lineWidth: 2 },
          { enabled: true, period: 25, color: '#00FF00', lineWidth: 2 },
          { enabled: true, period: 99, color: '#0000FF', lineWidth: 2 }
        ]
      };
       this.emaSettings = { 
         period: 14,
         color: '#FFA500',
         lineWidth: 2
      };
       this.bollingerSettings = { 
          period: 20,
          multiplier: 2,
          color: '#ADD8E6',
          lineWidth: 2
       };
        this.macdSettings = { 
          fastPeriod: 12,
          slowPeriod: 26,
          signalPeriod: 9,
          macdLineColor: '#2962FF',
          signalLineColor: '#FF6D00',
          histogramBullishColor: '#4CAF50',
          histogramBearishColor: '#F44336',
           lineWidth: 2
       };
       this.rsiSettings = { 
         period: 14,
         color: '#800080',
         lineWidth: 2
      };
    },
    saveSettings() {
      if (!this.currentSettingsIndicator) return;

      const indicatorId = this.currentSettingsIndicator.id;
      let indicatorSettings = null;

      if (indicatorId === 'ma') {
        indicatorSettings = JSON.parse(JSON.stringify(this.maSettings));
      } else if (indicatorId === 'ema') {
         indicatorSettings = JSON.parse(JSON.stringify(this.emaSettings));
      } else if (indicatorId === 'bollinger') {
         indicatorSettings = JSON.parse(JSON.stringify(this.bollingerSettings));
      } else if (indicatorId === 'macd') {
         indicatorSettings = JSON.parse(JSON.stringify(this.macdSettings));
      } else if (indicatorId === 'rsi') {
         indicatorSettings = JSON.parse(JSON.stringify(this.rsiSettings));
      }

      if (indicatorSettings) {
        if (this.currentSettingsIndicatorIndex > -1) {
          // Update existing active indicator
          this.activeIndicators[this.currentSettingsIndicatorIndex].settings = indicatorSettings;
        } else {
          // Add new active indicator
          this.activeIndicators.push({
            id: indicatorId,
            name: this.currentSettingsIndicator.name,
            settings: indicatorSettings
          });
        }

        // Emit the updated active indicators list to the parent
        this.$emit('indicators-updated', this.activeIndicators);
      }

      this.closeSettings();
    },
    addMALine() {
      this.maSettings.lines.push({ enabled: true, period: 14, color: '#CCCCCC', lineWidth: 2 });
    },
    removeMALine(index) {
      this.maSettings.lines.splice(index, 1);
    },
    removeIndicator(index) {
      const removedIndicator = this.activeIndicators.splice(index, 1)[0];
      this.$emit('indicator-removed', removedIndicator);
    }
  }
}
</script>

<style scoped>
.indicators-form {
 
}

.modal-container {
  transition: opacity 0.3s ease;
}

.modal-content {
   transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-container.v-enter-active, .modal-container.v-leave-active {
  transition: opacity 0.3s ease;
}

.modal-container.v-enter-from, .modal-container.v-leave-to {
  opacity: 0;
}

.modal-content.v-enter-active, .modal-content.v-leave-active {
   transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-content.v-enter-from, .modal-content.v-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.settings-content {
  max-height: 400px; /* Adjust height as needed */
  overflow-y: auto;
}

/* Custom Scrollbar Styles (for Webkit browsers) */
.settings-content::-webkit-scrollbar {
  width: 8px; /* Width of the scrollbar */
}

.settings-content::-webkit-scrollbar-track {
  background: #2a2e39; /* Background of the scrollbar track */
  border-radius: 10px;
}

.settings-content::-webkit-scrollbar-thumb {
  background: #555; /* Color of the scrollbar thumb */
  border-radius: 10px;
}

.settings-content::-webkit-scrollbar-thumb:hover {
  background: #666; /* Color of the scrollbar thumb on hover */
}
</style>
