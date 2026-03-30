<template>
  <div ref="BL" :class="dropdownStates.vaultForm ? 'z-50' : ''" class="dropdown relative z-40">
    <span tabindex="0" ref="closeBL" class="cursor-pointer">
      <svg class="hover:opacity-70 text-theme-secondary w-4 h-4 inline-flex mr-1" xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </svg>
    </span>

    <div v-if="dropdownStates.vaultForm" class=" z-50 fixed inset-0 flex items-center justify-center">
      <div
        class="bg-vs-code min-h-[660px] max-h-[90vh] w-[790px] border-2 border-theme-lux overflow-hidden rounded shadow-md">
        <div class="p-3 border-b border-theme-lux">
          <h3 class="text-[12px]  text-theme-tertiary ">

            <svg class="w-3.5 h-3.5  inline-flex mb-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="currentColor">
              <path fill-rule="evenodd"
                d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z"
                clip-rule="evenodd" />
            </svg>

            Deploy Vault
          </h3>
        </div>


        <div class="p-4 space-y-4 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div class="space-y-2">
            <label class="block text-[12px] font-medium text-theme-tertiary">Vault Name</label>
            <input v-model="vault.name"
              class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
              placeholder="Enter vault name">
          </div>


          <!-- Strategy Selection -->
          <div>
            <TradeDropdown :callback="(item, selindex) => {
              vault.strategyId = item.id
              selectedDropdowns.strategy = selindex
              loadStrategyConfig(item.id)
            }" :dropdown="{
              title: 'Strategy',
              selected: selectedDropdowns.strategy,
              useSearch: true,
              list: strategies.map((item) => {
                return {
                  icon: ``,
                  name: item.name,
                  id: item.id
                }
              }),
            }" />
          </div>


          <span class=" gap-x-3 flex justify-between">
            <span class=" w-full flex flex-col ">

              <span v-if="false" class=" text-theme-tertiary ">{{ strategyConfig }}</span>


              <!-- Initial Capital -->
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Initial Capital (USD)</label>
                <input v-model="vault.initialCapital" type="number"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="10000">
              </div>

              <!-- Management Fee -->
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Management Fee (%)</label>
                <input v-model="vault.managementFee" type="number" step="0.1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="2.0">
              </div>

              <!-- Deposit Cap -->
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Deposit Cap (USD)</label>
                <input v-model="vault.depositCap" type="number"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="100000">
              </div>

            </span>
            <span class=" w-full flex flex-col">

              <!-- Performance Fee -->
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Performance Fee (%)</label>
                <input v-model="vault.performanceFee" type="number" step="0.1"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="20.0">
              </div>

              <!-- Minimum Investment -->
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Minimum Investment (USD)</label>
                <input v-model="vault.minimumInvestment" type="number"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="1000">
              </div>

              <!-- Lock Period -->
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Lock Period (days)</label>
                <input v-model="vault.lockPeriod" type="number"
                  class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="30">
              </div>

            </span>
          </span>

          <!-- Strategy Configuration -->
          <div v-if="vault.strategyId && strategyConfig"
            class=" pb-3 rounded-lg  bg-columns px-3  space-y-4  border-theme-lux  py-3 ">
            <h4 class="text-[12px] font-medium text-theme-tertiary">CONFIG

              <svg class=" text-red-400 w-3.5 h-3.5  inline-flex mb-0.5" xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24" fill="currentColor">
                <path fill-rule="evenodd"
                  d="M12 6.75a5.25 5.25 0 0 1 6.775-5.025.75.75 0 0 1 .313 1.248l-3.32 3.319c.063.475.276.934.641 1.299.365.365.824.578 1.3.64l3.318-3.319a.75.75 0 0 1 1.248.313 5.25 5.25 0 0 1-5.472 6.756c-1.018-.086-1.87.1-2.309.634L7.344 21.3A3.298 3.298 0 1 1 2.7 16.657l8.684-7.151c.533-.44.72-1.291.634-2.309A5.342 5.342 0 0 1 12 6.75ZM4.117 19.125a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z"
                  clip-rule="evenodd" />
                <path
                  d="m10.076 8.64-2.201-2.2V4.874a.75.75 0 0 0-.364-.643l-3.75-2.25a.75.75 0 0 0-.916.113l-.75.75a.75.75 0 0 0-.113.916l2.25 3.75a.75.75 0 0 0 .643.364h1.564l2.062 2.062 1.575-1.297Z" />
                <path fill-rule="evenodd"
                  d="m12.556 17.329 4.183 4.182a3.375 3.375 0 0 0 4.773-4.773l-3.306-3.305a6.803 6.803 0 0 1-1.53.043c-.394-.034-.682-.006-.867.042a.589.589 0 0 0-.167.063l-3.086 3.748Zm3.414-1.36a.75.75 0 0 1 1.06 0l1.875 1.876a.75.75 0 1 1-1.06 1.06L15.97 17.03a.75.75 0 0 1 0-1.06Z"
                  clip-rule="evenodd" />
              </svg>

            </h4>

            <!-- Symbol and Timeframe Row -->
            <div v-if="strategyConfig.symbol !== undefined || strategyConfig.timeframe !== undefined"
              class="grid grid-cols-2 gap-3">
              <div v-if="strategyConfig.symbol !== undefined">
                <TradeDropdown :callback="(item, selindex) => {
                  strategyConfig.symbol = item.name
                  selectedDropdowns.symbol = selindex
                }" :dropdown="{
                  title: 'Symbol',
                  selected: selectedDropdowns.symbol,
                  useSearch: true,
                  list: availableSymbols.map((item) => {
                    return {
                      icon: ``,
                      name: item,
                    }
                  }),
                }" />
              </div>
              <div v-if="strategyConfig.timeframe !== undefined">
                <TradeDropdown :callback="(item, selindex) => {
                  strategyConfig.timeframe = item.name
                  selectedDropdowns.timeframe = selindex
                }" :dropdown="{
                  title: 'Timeframe',
                  selected: selectedDropdowns.timeframe,
                  useSearch: true,
                  list: availableTimeframes.map((item) => {
                    return {
                      icon: ``,
                      name: item,
                    }
                  }),
                }" />
              </div>
            </div>

            <span class=" gap-x-3 flex justify-between">
              <span class=" w-full flex flex-col ">

                <!-- Initial Balance -->
                <div v-if="strategyConfig.initialBalance !== undefined" class="space-y-2">
                  <label class="block text-[12px] font-medium text-theme-tertiary">Strategy Initial Balance
                    (USD)</label>
                  <input v-model="strategyConfig.initialBalance" type="number"
                    class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                    placeholder="5000">
                </div>

                <!-- Minimum Volume -->
                <div v-if="strategyConfig.minimumVolume !== undefined" class="space-y-2">
                  <label class="block text-[12px] font-medium text-theme-tertiary">Minimum Volume</label>
                  <input v-model="strategyConfig.minimumVolume" type="number" step="0.01"
                    class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                    placeholder="0.03">
                </div>
              </span>
              <span class=" w-full flex flex-col ">

                <!-- Max Open Trades -->
                <div v-if="strategyConfig.maxOpenTrades !== undefined" class="space-y-2">
                  <label class="block text-[12px] font-medium text-theme-tertiary">Max Open Trades</label>
                  <input v-model="strategyConfig.maxOpenTrades" type="number"
                    class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                    placeholder="1">
                </div>

                <!-- Max Drawdown -->
                <div v-if="strategyConfig.maxDrawdown !== undefined" class="space-y-2">
                  <label class="block text-[12px] font-medium text-theme-tertiary">Max Drawdown (%)</label>
                  <input v-model="strategyConfig.maxDrawdown" type="number"
                    class="w-full h-[30px] px-2 text-[12px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                    placeholder="60">
                </div>

              </span>
            </span>





            <!-- Trend Trading Enabled -->
            <div v-if="strategyConfig.trendTradingEnabled !== undefined" class="space-y-2">
              <label class="flex items-center space-x-2">
                <input type="checkbox" v-model="strategyConfig.trendTradingEnabled" class="text-blue-600">
                <span class="text-[12px] text-theme-primary">Enable Trend Trading</span>
              </label>
            </div>

            <!-- Advanced Settings -->
            <div v-if="strategyConfig.advanced" class="space-y-3">
              <h5 class="text-[11px] font-medium text-theme-tertiary border-t border-theme-lux pt-2">Advanced Settings
              </h5>

              <!-- Max Daily Drawdown -->
              <div v-if="strategyConfig.advanced.maxDailyDrawdown !== undefined" class="space-y-2">
                <label class="block text-[11px] font-medium text-theme-tertiary">Max Daily Drawdown (%)</label>
                <input v-model="strategyConfig.advanced.maxDailyDrawdown" type="number"
                  class="w-full h-[30px] px-2 text-[11px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="5">
              </div>

              <!-- Profit Target -->
              <div v-if="strategyConfig.advanced.profitTarget !== undefined" class="space-y-2">
                <label class="block text-[11px] font-medium text-theme-tertiary">Profit Target (%)</label>
                <input v-model="strategyConfig.advanced.profitTarget" type="number"
                  class="w-full h-[30px] px-2 text-[11px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="10">
              </div>

              <!-- News Distance -->
              <div v-if="strategyConfig.advanced.newsDistance !== undefined" class="space-y-2">
                <label class="block text-[11px] font-medium text-theme-tertiary">News Distance (minutes)</label>
                <input v-model="strategyConfig.advanced.newsDistance" type="number"
                  class="w-full h-[30px] px-2 text-[11px] text-theme-primary bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="155">
              </div>
            </div>
          </div>


          <textarea v-model="vault.description" id="description" rows="5" placeholder="Describe this vault"
            class="w-full text-[12px] bg-theme-tertiary text-theme-primary px-3 py-2 border rounded-lg border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none"
            required></textarea>
        </div>

        <div class="flex justify-between gap-2 p-3 border-t border-theme-lux">
          <button @click="closeForm"
            class="px-3 py-1 text-[12px] font-medium text-theme-secondary hover:bg-[#f0f0f0] rounded">
            Cancel
          </button>
          <button @click="saveVault" :disabled="loading || !isValid"
            class="px-3 py-1 text-[12px] font-medium text-action-button bg-action-button hover:bg-[#555] rounded-md disabled:gray-50 disabled:cursor-not-allowed">
            <span v-if="loading"
              class="inline-block w-3 h-3 mr-1 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            {{ loading ? 'Creating...' : 'Create Vault' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TradeDropdown from "@/backtesting/custom.components/dropdown.trade.vue"

export default {
  name: 'CreateVault',
  props: {
    callback: {
      type: Function,
      required: true
    }
  },
  components: {
    TradeDropdown,
  },
  mounted() {
    this.GlobalDropdownHandler(
      this.$refs.BL,
      this.$refs.closeBL,
      this.dropdownStates,
      "vaultForm",
      {
        outside: false,
        trigger: false,
      }
    );
    this.loadStrategies();
  },
  data() {
    return {
      selectedDropdowns: {
        strategy: 0,
        symbol: 0,
        timeframe: 0,
      },
      loading: false,
      dropdownStates: {
        vaultForm: false
      },
      vault: {
        name: '',
        description: '',
        strategyId: null,
        initialCapital: 10000,
        managementFee: 2.0,
        performanceFee: 20.0,
        minimumInvestment: 1000,
        lockPeriod: 30,
        depositCap: 100000
      },
      strategies: [],
      strategyConfig: null,
      availableSymbols: ["BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD", "USDJPY", "GBPUSD", "EURUSD", "GBPJPY"],
      availableTimeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"]
    }
  },
  computed: {
    isValid() {
      return this.vault.name &&
        this.vault.strategyId &&
        this.vault.initialCapital > 0 &&
        this.vault.minimumInvestment > 0;
    }
  },
  methods: {
    closeForm() {
      this.dropdownStates.vaultForm = false;
      // Reset form
      this.vault = {
        name: '',
        description: '',
        strategyId: null,
        initialCapital: 10000,
        managementFee: 2.0,
        performanceFee: 20.0,
        minimumInvestment: 1000,
        lockPeriod: 30,
        depositCap: 100000
      };
      this.strategyConfig = null;
      this.selectedDropdowns.strategy = 0;
      this.selectedDropdowns.symbol = 0;
      this.selectedDropdowns.timeframe = 0;
    },

    loadStrategies() {
      this.QSignal.retrieve('strategies', {
        topic: 'strategies',
        data: {
          text: '🔻 ea signals',
          config: JSON.stringify({}),
        },
      }, (data) => {
        this.strategies = data.data.strategies || [];
      });
    },

    loadStrategyConfig(strategyId) {
      if (!strategyId) return;
      // ------------
      for (let i = 0; i < this.strategies.length; i++) {
        console.log(this.strategies[i].config)
        if (this.strategies[i].id == strategyId) {
          const config = { ...JSON.parse(this.strategies[i].config) };
          console.log(config, strategyId)
          // Remove UI fields
          delete config.ui;

          // Remove backtest-specific fields
          delete config.defaultDates;
          delete config.startDate;
          delete config.endDate;

          this.strategyConfig = config;

        }
      }

      return;
      this.QSignal.retrieve('strategies/config', {
        topic: 'strategies/config',
        data: {
          strategyId: strategyId
        },
      }, (data) => {
        if (data.data.config) {
          // Filter out UI and backtest-specific fields

          console.log('config ------ ', data.data,)
          const config = { ...data.data.config };

          // Remove UI fields
          delete config.ui;

          // Remove backtest-specific fields
          delete config.defaultDates;
          delete config.startDate;
          delete config.endDate;

          this.strategyConfig = config;
        }
      });
    },

    async saveVault() {
      this.loading = true;

      this.QSignal.retrieve('vaults/create', {
        topic: 'vaults/create',
        data: {
          name: this.vault.name,
          description: this.vault.description,
          strategyId: this.vault.strategyId,
          strategyConfig: this.strategyConfig,
          initialCapital: this.vault.initialCapital,
          managementFee: this.vault.managementFee,
          performanceFee: this.vault.performanceFee,
          minimumInvestment: this.vault.minimumInvestment,
          lockPeriod: this.vault.lockPeriod,
          depositCap: this.vault.depositCap
        }
      }, (data) => {
        this.loading = false;
        this.closeForm();
        this.callback();
        this.emitter.emit('alert', {
          type: 'success',
          message: 'Vault created successfully'
        });
      });
    }
  }
}
</script>