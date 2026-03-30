<template>
  <div ref="BL" :class="dropdownStates.strategyForm ? 'z-50' : ''" class="dropdown relative z-40">
  


       <span tabindex="0" ref="closeBL" class="cursor-pointer" >
                        <svg class=" hover:opacity-70  text-theme-secondary w-4 h-4 inline-flex mr-1 "
                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                        </svg>
                    </span>

    <div v-if="dropdownStates.strategyForm" class="fixed  inset-0  flex items-center justify-center">
      <div
        class=" bg-columns min-h-[660px] max-h-[90vh] w-[750px] border  border-theme-lux overflow-hidden  rounded-box shadow-md  ">
        <div class="p-3 border-b  border-theme-lux ">
          <h3 class="text-[12px] font-semibold text-theme-secondary "> <svg
              class=" w-4 h-4 text-green-600 inline-flex mb-0.5 " xmlns="http://www.w3.org/2000/svg" width="24"
              height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round">
              <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
              <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
              <path d="M12 2v2" />
              <path d="M12 22v-2" />
              <path d="m17 20.66-1-1.73" />
              <path d="M11 10.27 7 3.34" />
              <path d="m20.66 17-1.73-1" />
              <path d="m3.34 7 1.73 1" />
              <path d="M14 12h8" />
              <path d="M2 12h2" />
              <path d="m20.66 7-1.73 1" />
              <path d="m3.34 17 1.73-1" />
              <path d="m17 3.34-1 1.73" />
              <path d="m11 13.73-4 6.93" />
            </svg> Save Strategy</h3>
        </div>

        <div class="p-4 space-y-4 overflow-y-auto max-h-[calc(90vh-120px)]">
          <!-- Basic Information -->
          <div class="space-y-4">
            <h4 class="text-[12px] font-medium text-theme-tertiary border-b border-theme-lux pb-1">Basic Information</h4>
            
            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">Strategy Name</label>
              <input v-model="strategy.name"
                class="w-full h-[30px] px-2 text-[12px] text-theme-primary font-medium bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                placeholder="Enter strategy name">
            </div>

            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">Description</label>
              <textarea v-model="strategy.description" rows="3" placeholder="Describe this strategy"
                class="w-full text-[12px] bg-theme-tertiary text-theme-primary px-3 py-2 border rounded-lg border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none"
                required></textarea>
            </div>
          </div>

          <!-- Trading Configuration -->
          <div class="space-y-4">
            <h4 class="text-[12px] font-medium text-theme-tertiary border-b border-theme-lux pb-1">Trading Configuration</h4>
            
            <!-- Symbol and Timeframe Row -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <TradeDropdown :callback="(item, selindex) => {
                  config.symbol = item.name
                  selectedDropdowns.symbol = selindex
                }" :dropdown="{
                  title: 'Symbol',
                  selected: selectedDropdowns.symbol,
                  useSearch: true,
                  list: symbols.map((item) => {
                    return {
                      icon: ``,
                      name: item,
                    }
                  }),
                }" />
              </div>
              <div>
                <TradeDropdown :callback="(item, selindex) => {
                  config.timeframe = item.name
                  selectedDropdowns.timeframe = selindex
                }" :dropdown="{
                  title: 'Timeframe',
                  selected: selectedDropdowns.timeframe,
                  useSearch: true,
                  list: timeframes.map((item) => {
                    return {
                      icon: ``,
                      name: item,
                    }
                  }),
                }" />
              </div>
            </div>

            <!-- Balance and Volume Row -->
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Initial Balance (USD)</label>
                <input v-model="config.initialBalance" type="number"
                  class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="5000">
              </div>
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Minimum Volume</label>
                <input v-model="config.minimumVolume" type="number" step="0.01"
                  class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="0.05">
              </div>
            </div>

            <!-- Trading Settings Row -->
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Max Open Trades</label>
                <input v-model="config.maxOpenTrades" type="number"
                  class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="3">
              </div>
              <div class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Max Drawdown (%)</label>
                <input v-model="config.maxDrawdown" type="number"
                  class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="60">
              </div>
            </div>

            <!-- Trend Trading Toggle -->
            <div class="space-y-2">
              <label class="flex items-center space-x-2">
                <input type="checkbox" v-model="config.trendTradingEnabled" class="text-blue-600">
                <span class="text-[12px] text-theme-primary">Enable Trend Trading</span>
              </label>
            </div>


          </div>

          <!-- Advanced Settings -->
          <div class="space-y-4">
            <h4 class="text-[12px] font-medium text-theme-tertiary border-b border-theme-lux pb-1">Advanced Settings</h4>
            
            <div class="grid grid-cols-3 gap-3">
              <div class="space-y-2">
                <label class="block text-[11px] font-medium text-theme-tertiary">Max Daily Drawdown (%)</label>
                <input v-model="config.advanced.maxDailyDrawdown" type="number"
                  class="w-full h-[30px] px-2 text-[11px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="5">
              </div>
              <div class="space-y-2">
                <label class="block text-[11px] font-medium text-theme-tertiary">Profit Target (%)</label>
                <input v-model="config.advanced.profitTarget" type="number"
                  class="w-full h-[30px] px-2 text-[11px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="10">
              </div>
              <div class="space-y-2">
                <label class="block text-[11px] font-medium text-theme-tertiary">News Distance (min)</label>
                <input v-model="config.advanced.newsDistance" type="number"
                  class="w-full h-[30px] px-2 text-[11px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="155">
              </div>
            </div>
          </div>

          <!-- Exchange Configuration -->
          <div class="space-y-4">
            <h4 class="text-[12px] font-medium text-theme-tertiary border-b border-theme-lux pb-1">Exchange Configuration</h4>
            
            <div>
              <TradeDropdown
                :callback="onExchangeSelect"
                :dropdown="{
                  title: 'Exchange',
                  selected: selectedDropdowns.exchange,
                  useSearch: true,
                  list: exchanges.map((ex, idx) => ({
                    icon: '',
                    name: ex.display,
                    idx
                  }))
                }"
              />
            </div>

            <!-- Exchange Dynamic Form -->
            <div class="space-y-3" v-if="selectedExchange">
              <div v-if="selectedExchange.accountId" class="space-y-2">
                <label class="block text-[12px] font-medium text-theme-tertiary">Account ID</label>
                <input v-model="exchange.accountId"
                  class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                  placeholder="Account ID or Key Alias">
              </div>
              
              <div v-if="selectedExchange.credentials" class="space-y-3">
                <div v-for="field in selectedExchange.credentials" :key="field.key" class="space-y-2">
                  <label class="block text-[12px] font-medium text-theme-tertiary">{{ field.label }}</label>
                  <input
                    :type="field.type || 'text'"
                    v-model="exchange.credentials[field.key]"
                    class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                    :placeholder="field.placeholder"
                  >
                </div>
              </div>
              
              <div v-if="selectedExchange.customOptions" class="space-y-3">
                <div v-for="opt in selectedExchange.customOptions" :key="opt.key" class="space-y-2">
                  <template v-if="opt.key !== 'slippage' && opt.key !== 'leverage'">
                    <label class="block text-[12px] font-medium text-theme-tertiary">{{ opt.label }}</label>
                    <select v-if="opt.options"
                      v-model="exchange.customOptions[opt.key]"
                      class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md">
                      <option v-for="o in opt.options" :key="o" :value="o">{{ o }}</option>
                    </select>
                    <input v-else
                      :type="opt.type || 'text'"
                      v-model="exchange.customOptions[opt.key]"
                      class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md"
                      :placeholder="opt.placeholder"
                    >
                  </template>
                </div>
              </div>
            </div>
          </div>

          <!-- UI Settings -->
          <div class="space-y-4">
            <h4 class="text-[12px] font-medium text-theme-tertiary border-b border-theme-lux pb-1">Display Settings</h4>
            
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="config.ui.showOhlcv" class="text-blue-600">
                  <span class="text-[11px] text-theme-primary">Show OHLCV Chart</span>
                </label>
              </div>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="config.ui.showBacktestPlot" class="text-blue-600">
                  <span class="text-[11px] text-theme-primary">Show Backtest Plot</span>
                </label>
              </div>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="config.ui.showTradeChart" class="text-blue-600">
                  <span class="text-[11px] text-theme-primary">Show Trade Chart</span>
                </label>
              </div>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="config.ui.showTradeStats" class="text-blue-600">
                  <span class="text-[11px] text-theme-primary">Show Trade Stats</span>
                </label>
              </div>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="config.ui.showTradePerformance" class="text-blue-600">
                  <span class="text-[11px] text-theme-primary">Show Performance</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 p-3  border-t border-theme-lux ">
          <button @click="closeForm"
            class="px-3 py-1 text-[12px] font-medium text-theme-secondary hover:bg-[#f0f0f0] rounded">
            Cancel
          </button>
          <button @click="saveConfiguration" :disabled="loading || !isValid"
            class="px-3 py-1 text-[12px] font-medium text-action-button bg-action-button hover:bg-[#555] rounded-md disabled:gray-50 disabled:cursor-not-allowed">
            <span v-if="loading"
              class="inline-block w-3 h-3 mr-1 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            {{ loading ? 'Saving...' : 'Save' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>


<script>

import TradeDropdown from "@/backtesting/custom.components/dropdown.trade.vue"
export default {
  name: 'StrategyAuthForm',
  props: {
    code: {
      type: String,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    callback: {
      type: Object,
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
      "strategyForm",
      {
        outside: false,
        trigger: false,
      }
    );
  },
  data() {
    return {
      selectedDropdowns: {
        symbol: 0,
        timeframe: 0,
        exchange: 0,
      },
      config: {
        symbol: "BTCUSD",
        timeframe: "M15",
        initialBalance: 5000,
        minimumVolume: 0.05,
        trendTradingEnabled: true,
        startDate: "2024-01-03T00:00:00",
        endDate: "2024-12-22T00:00:00",
        maxOpenTrades: 3,
        maxDrawdown: 60,
        ui: {
          showOhlcv: true,
          showBacktestPlot: true,
          showTradeChart: true,
          showTradeStats: true,
          showTradePerformance: true,
        },
        advanced: {
          maxDailyDrawdown: 5,
          profitTarget: 10,
          newsDistance: 155,
        }
      },
      timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
      symbols: ["BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD", "USDJPY", "GBPUSD"],
      status: '',
      validationErrors: {},
      loading: false,
      dropdownStates: {
        strategyForm: false
      },
      strategy: {
        name: '',
        description: '',
      },
      mt5Auth: {
        server: 'a',
        login: 'a',
        password: 'a'
      },
      exchanges: [
        {
          display: "Binance Spot (CEX)",
          type: "cex",
          name: "binance",
          mode: "spot",
          accountId: true,
          leverage: true,
          credentials: [
            { key: "apiKey", label: "API Key", placeholder: "Binance API Key" },
            { key: "apiSecret", label: "API Secret", placeholder: "Binance API Secret", type: "password" }
          ],
          customOptions: [
            { key: "slippage", label: "Slippage", type: "number", placeholder: "0.2" }
          ]
        },
        {
          display: "Binance Futures (CEX)",
          type: "cex",
          name: "binance",
          mode: "futures",
          accountId: true,
          leverage: true,
          credentials: [
            { key: "apiKey", label: "API Key", placeholder: "Binance API Key" },
            { key: "apiSecret", label: "API Secret", placeholder: "Binance API Secret", type: "password" }
          ],
          customOptions: [
            { key: "slippage", label: "Slippage", type: "number", placeholder: "0.2" }
          ]
        },
        {
          display: "Bybit Spot (CEX)",
          type: "cex",
          name: "bybit",
          mode: "spot",
          accountId: true,
          leverage: true,
          credentials: [
            { key: "apiKey", label: "API Key", placeholder: "Bybit API Key" },
            { key: "apiSecret", label: "API Secret", placeholder: "Bybit API Secret", type: "password" }
          ],
          customOptions: [
            { key: "positionMode", label: "Position Mode", options: ["Hedge", "OneWay"] }
          ]
        },
        {
          display: "Bybit Futures (CEX)",
          type: "cex",
          name: "bybit",
          mode: "futures",
          accountId: true,
          leverage: true,
          credentials: [
            { key: "apiKey", label: "API Key", placeholder: "Bybit API Key" },
            { key: "apiSecret", label: "API Secret", placeholder: "Bybit API Secret", type: "password" }
          ],
          customOptions: [
            { key: "positionMode", label: "Position Mode", options: ["Hedge", "OneWay"] }
          ]
        },
        {
          display: "Bybit Demo (CEX)",
          type: "cex",
          name: "bybit",
          mode: "demo",
          accountId: true,
          leverage: true,
          credentials: [
            { key: "apiKey", label: "API Key", placeholder: "Bybit API Key" },
            { key: "apiSecret", label: "API Secret", placeholder: "Bybit API Secret", type: "password" }
          ],
          customOptions: [
            { key: "positionMode", label: "Position Mode", options: ["Hedge", "OneWay"] }
          ]
        },
        {
          display: "Exness (MT5)",
          type: "mt5",
          name: "mt5",
          mode: "live",
          accountId: false,
          leverage: false,
          credentials: [
            { key: "server", label: "Server", placeholder: "MT5 Server" },
            { key: "login", label: "Login", placeholder: "MT5 Login" },
            { key: "password", label: "Password", placeholder: "MT5 Password", type: "password" }
          ],
          customOptions: []
        }
      ],
      exchange: {
        type: "cex",
        name: "binance",
        mode: "spot",
        accountId: "",
        market: "",
        leverage: 1,
        credentials: {},
        customOptions: {}
      },
    }
  },
  computed: {
    isValid() {
      return this.strategy.name &&
        this.mt5Auth.server &&
        this.mt5Auth.login &&
        this.mt5Auth.password
    },
    statusClass() {
      return {
        'bg-green-50 text-green-700': this.status.includes('Success'),
        'bg-red-50 text-red-700': this.status.includes('Error')
      }
    },
    selectedExchange() {
      return this.exchanges[this.selectedDropdowns.exchange];
    }
  },
  methods: {

    onExchangeSelect(item, selindex) {
      this.selectedDropdowns.exchange = selindex;
      const ex = this.exchanges[selindex];
      // Reset exchange object with defaults for selected exchange
      this.exchange = {
        type: ex.type,
        name: ex.name,
        mode: ex.mode,
        accountId: "",
        market: this.config.symbol,
        leverage: ex.leverage ? 1 : undefined,
        credentials: {},
        customOptions: {}
      };
      // Pre-fill credentials/customOptions with empty values
      if (ex.credentials) {
        ex.credentials.forEach(f => { this.exchange.credentials[f.key] = ""; });
      }
      if (ex.customOptions) {
        ex.customOptions.forEach(f => { this.exchange.customOptions[f.key] = f.options ? f.options[0] : ""; });
      }
    },
    async saveConfiguration() {
      this.loading = true;

      // Deep clone exchange to ensure it's serializable
      const safeExchange = JSON.parse(JSON.stringify(this.exchange));
      const safeConfig = JSON.parse(JSON.stringify(this.config));

      this.QSignal.retrieve('strategies/create', {
        topic: 'strategies/create',
        data: {
          name: this.strategy.name,
          description: this.strategy.description,
          statement: '',
          code: ``,
          auth: JSON.stringify(this.mt5Auth), // keep for legacy, or remove if not needed
          state: '',
            symbol: this.config.symbol,
          timeframe: this.config.timeframe,
          config: safeConfig, // Include full config
          exchange: safeExchange // Use the safe, serializable version
        }
      }, (data) => {
        this.loading = false;
        this.closeForm();
        this.callback();
        this.emitter.emit('alert', {
          type: 'success',
          message: 'Strategy created successfully'
        });
      });
    },

    closeForm() {
      this.dropdownStates.strategyForm = false;
      // Reset form
      this.strategy = {
        name: '',
        description: '',
      };
      this.selectedDropdowns = {
        symbol: 0,
        timeframe: 0,
        exchange: 0,
      };
      this.config = {
        symbol: "BTCUSD",
        timeframe: "M15",
        initialBalance: 5000,
        minimumVolume: 0.05,
        trendTradingEnabled: true,
        startDate: "2024-01-03T00:00:00",
        endDate: "2024-12-22T00:00:00",
        maxOpenTrades: 3,
        maxDrawdown: 60,
        ui: {
          showOhlcv: true,
          showBacktestPlot: true,
          showTradeChart: true,
          showTradeStats: true,
          showTradePerformance: true,
        },
        advanced: {
          maxDailyDrawdown: 5,
          profitTarget: 10,
          newsDistance: 155,
        }
      };
    }
  }
}
</script>