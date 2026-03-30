<template>
    <div class="relative   ">
        <div ref="STBACKTEST" :class="setupBacktestObject.dropdownComponent ? ` z-50    ` : ``"
            class=" w-full dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeSTBACKTEST" id="article-type-dropdowm" type="button"
                :class="setupBacktestObject.dropdownComponent ? ' ' : ' '" class=" w-full cursor-pointer  px-0 inline-flex items-center
                        gap-x-2 text-xs font-medium rounded-lg 
                        text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span
                    class="  inline-flex items-center px-1.5 py-0.5  hover:bg-theme-secondary disabled:bg-indigo-300 text-white text-xs font-medium rounded-md transition-colors">
                    <svg class=" hover:opacity-80 relative top-[1px] text-theme-secondary cursor-pointer  inline-flex  w-4 h-4 "
                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z"
                            clip-rule="evenodd" />
                    </svg>
                </span>
            </span>
            <!---  -ml-[480px]  min-h-[520px] mt-[10px]

             right-1
            
             right-1/2 left-1/2 top-1 h-full select-none border border-theme-lux fixed 
                                                                    w-[590px]  z-50  flex flex-col p-0 py-1 pb-10  bg-columns rounded-md  shadow-sm

            -->
            <div tabindex="0" v-if="setupBacktestObject.dropdownComponent"
                class=" z-50 fixed inset-0 flex items-start justify-center  ">
                <div class=" mt-[60px]  w-[740px]  z-50">
                    <div class=" pb-6 bg-vs-code border-[1.6px] rounded-lg border-theme-layout h-full   px-0 py-0">
                        <div class=" px-2 py-1  pb-2 pt-0.5 ">
                            <div class="  px-2 py-0   ">
                                <div class=" py-2 text-[12px] w-full flex justify-between space-x-[2px]">
                                    <span class=" flex  items-center  text-theme-tertiary ">
                                        <svg class=" w-3 h-3 inline-flex mr-1 " xmlns="http://www.w3.org/2000/svg"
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
                                        Setup backtest <span class=" text-theme-secondary font-medium">
                                        </span></span>
                                    <span class=" flex  items-center  text-zinc-400">
                                        <span @click=" setupBacktestObject.dropdownComponent = false"
                                            class=" border border-theme-lux mr-1 bg-theme-tertiary inline-flex items-center px-1 py-1  hover:bg-theme-secondary disabled:bg-indigo-300 text-white text-xs font-medium rounded-md transition-colors">
                                            <svg class=" hover:opacity-80 relative top-[0px] text-theme-secondary cursor-pointer  inline-flex  w-4 h-4 "
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </span>
                                    </span>
                                </div>
                                <div
                                    class=" mb-3 bg-theme-primary border-t border-theme-lux  h-[2px]  mb-0 flex justify-between items-center   ">
                                </div>
                                <div class="px-1 py-2  space-y-3">
                                    <div class=" w-full  flex flex-col justify-start items-start ">
                                        <label
                                            class=" flex block text-[11px] font-medium text-theme-tertiary mb-1">Quick
                                            <svg class=" relative -top-[1.4px] ml-1 w-4 h-4 text-red-500 "
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </label>
                                        <div
                                            class=" w-full border border-theme-lux rounded-lg overflow-hidden flex mb-2">
                                            <button v-for="(quickTime, index) in quickTest" :key="index"
                                                @click="[quickToDate(quickTime), selectedQuickTest = quickTime]"
                                                :class="quickTime === selectedQuickTest ? 'tab-active-bg-lux text-theme-primary font-semibold ' : 'text-theme-secondary'"
                                                class="flex-1 py-1.5  text-[11px] tab-inactive-bg-lux transition-colors">
                                                {{ quickTime }}
                                            </button>
                                        </div>
                                    </div>
                                    <!-- Date Picker -->
                                    <div class=" flex flex-col justify-start items-start ">
                                        <label class="block text-[11px] font-medium text-theme-tertiary mb-1">Date
                                            Range</label>
                                        <BacktestSetupDatePicker v-if="selectedQuickTest == 'None'" class="w-full z-50 "
                                            :dates="localConfig" :options="backtest.config" />
                                        <span v-if="selectedQuickTest !== 'None'"
                                            class="w-full cursor-pointer inline-flex items-center gap-x-2 text-xs font-medium rounded-lg text-theme-primary">
                                            <div
                                                class="flex justify-start w-full p-1 bg-theme-tertiary border border-theme-lux rounded-lg cursor-pointer items-center gap-2 transition">
                                                <span id="dates.elementId"
                                                    class="w-full mx-0 px-2 py-1 bg-theme-tertiary flex rounded-md hover:bg-theme-secondary/10 font-medium text-[12px] text-theme-primary">
                                                    {{
                                                        formatDateString(localConfig.startDate)
                                                    }} → {{
                                                        formatDateString(localConfig.endDate)
                                                    }}
                                                </span>
                                            </div>
                                        </span>
                                    </div>
                                    <!-- Initial Capital -->
                                    <div class="mb-1.5">
                                        <div class="relative">
                                            <span
                                                class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                Init.Capital
                                            </span>
                                            <input v-model.number="localConfig.initialBalance" type="number"
                                                class="w-full p-1 pr-10 pl-24 text-[13px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none "
                                                placeholder="1000">
                                            <span
                                                class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                $
                                            </span>
                                        </div>
                                    </div>
                                    <!-- Position Size -->
                                    <div class="mb-1.5">
                                        <div class="relative">
                                            <span
                                                class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                Volume
                                            </span>
                                            <input v-model.number="localConfig.minimumVolume" type="number"
                                                class="w-full p-1 pr-10 pl-24 text-[13px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none"
                                                placeholder="10">
                                            <span
                                                class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                lots
                                            </span>
                                        </div>
                                    </div>
                                    <!-- Max Open Trades and Max Drawdown -->
                                    <div class="flex space-x-0.5 border rounded-lg border-theme-lux ">
                                        <div class="w-full ">
                                            <div class="relative">
                                                <span
                                                    class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                    Max.Trades
                                                </span>
                                                <input v-model.number="localConfig.maxOpenTrades" type="number"
                                                    class="w-full p-1 pr-1 pl-20 text-[13px] rounded-bl-lg rounded-tl-lg bg-theme-tertiary border-r border-theme-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none"
                                                    placeholder="10">
                                            </div>
                                        </div>
                                        <div class="w-full">
                                            <div class="relative">
                                                <span
                                                    class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                    Max.Drdwn
                                                </span>
                                                <input v-model.number="localConfig.maxDrawdown" type="number"
                                                    class="w-full p-1 pr-1 pl-20 text-[13px] rounded-br-lg rounded-tr-lg bg-theme-tertiary  border-theme-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none"
                                                    placeholder="10">
                                                <span
                                                    class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                    %
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Symbol Selection -->
                                    <div>
                                        <TradeDropdown :callback="(item, selindex) => {
                                            localConfig.symbol = item.name
                                            selectedDropdowns.symbols = selindex
                                        }" :dropdown="{
                                            title: 'Symbol',
                                            selected: selectedDropdowns.symbols,
                                            useSearch: true,
                                            list: symbols.map((item) => {
                                                return {
                                                    icon: ``,
                                                    name: item,

                                                }
                                            }),
                                        }" :content="''" :onSelected="() => { }" />
                                    </div>
                                    <!-- Timeframe Selection -->
                                    <div>
                                        <TradeDropdown :callback="(item, selindex) => {
                                            localConfig.timeframe = item.name
                                            selectedDropdowns.timeframes = selindex
                                        }" :dropdown="{
                                            title: 'Timeframe',
                                            selected: selectedDropdowns.timeframes,
                                            useSearch: true,
                                            list: timeframes.map((item) => {
                                                return {
                                                    icon: ``,
                                                    name: item,
                                                }
                                            }),
                                        }" :content="''" :onSelected="() => { }" />

                                    </div>

                                    <div class=" mt-2 w-full  flex flex-col justify-start items-start ">
                                        <label
                                            class=" flex block text-[11px] font-medium text-theme-tertiary mb-1">Display
                                            tools
                                        </label>
                                        <div class=" w-full rounded-lg overflow-hidden flex mb-0">
                                            <div class="  flex  justify-start items-start space-x-3 ">
                                                <!--  tab-active-bg-lux -->
                                                <div @click=" localConfig.ui.showOhlcv = !localConfig.ui.showOhlcv"
                                                    :class="localConfig.ui.showOhlcv ? '   tab-active-bg-lux text-theme-primary  ' : ' text-theme-tertiary font-medium'"
                                                    class=" border border-theme-lux  py-2 px-3 cursor-pointer rounded-lg flex  justify-start items-center ">
                                                    <label class="block text-[11px]  ">Ohlcv
                                                        chart</label>
                                                    <svg class=" ml-2 w-4 h-4 text-green-600 "
                                                        xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                        stroke-width="1.22" stroke-linecap="round"
                                                        stroke-linejoin="round">
                                                        <path d="M9 5v4" />
                                                        <rect width="4" height="6" x="7" y="9" rx="1" />
                                                        <path d="M9 15v2" />
                                                        <path d="M17 3v2" />
                                                        <rect width="4" height="8" x="15" y="5" rx="1" />
                                                        <path d="M17 13v3" />
                                                        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                                                    </svg>
                                                </div>
                                                <div @click=" localConfig.ui.showBacktestPlot = !localConfig.ui.showBacktestPlot"
                                                    :class="localConfig.ui.showBacktestPlot ? ' tab-active-bg-lux text-theme-primary  ' : ' text-theme-tertiary font-medium'"
                                                    class=" border border-theme-lux  py-2 px-3 cursor-pointer rounded-lg flex  justify-start items-center ">
                                                    <label
                                                        class="block text-[11px] font-medium text-theme-tertiary ">Backtest
                                                        plot</label>
                                                    <svg class=" ml-2 w-4 h-4  text-orange-500 "
                                                        xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                        stroke-width="1.2" stroke-linecap="round"
                                                        stroke-linejoin="round">
                                                        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                                                        <path
                                                            d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <Accordion type="single" collapsible>
                                        <AccordionItem value="item-1" class=" border-none ">
                                            <AccordionTrigger class="  text-theme-tertiary text-[12px] ">
                                                Advanced
                                            </AccordionTrigger>
                                            <AccordionContent class="  py-1 px-0  ">
                                                <!-- Max Daily Drawdown and Profit Target -->
                                                <div class=" border border-theme-lux rounded-lg flex space-x-0.5 ">
                                                    <div class="w-full">
                                                        <div class="relative">
                                                            <span
                                                                class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                                Daily
                                                                Drwn
                                                            </span>
                                                            <input
                                                                v-model.number="localConfig.advanced.maxDailyDrawdown"
                                                                type="number"
                                                                class="w-full p-1 pr-1 pl-20 text-[13px] rounded-tl-lg rounded-bl-lg bg-theme-tertiary  tab-inactive-border-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none "
                                                                placeholder="10">
                                                            <span
                                                                class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                                %
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div class="w-full">
                                                        <div class="relative">
                                                            <span
                                                                class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                                Pft.Target
                                                            </span>
                                                            <input v-model.number="localConfig.advanced.profitTarget"
                                                                type="number"
                                                                class="w-full p-1 pr-1 pl-20 text-[13px] rounded-br-lg rounded-tr-lg bg-theme-tertiary  border-theme-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none"
                                                                placeholder="10">
                                                            <span
                                                                class="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                                %
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <!-- News Distance -->
                                                <div class="mt-2">
                                                    <div class="relative">
                                                        <span
                                                            class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                            News
                                                            Distance
                                                        </span>
                                                        <input v-model.number="localConfig.advanced.newsDistance"
                                                            type="number"
                                                            class="w-full p-1 pr-10 pl-24 text-[13px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:ring-2 focus:ring-gray-600 outline-none"
                                                            placeholder="1000">
                                                        <span
                                                            class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                                            💹
                                                        </span>
                                                    </div>
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
                                </div>
                            </div>
                        </div>
                        <div class="px-5 py-1  w-full flex justify-between space-x-3  ">
                            <button @click="setupBacktestObject.dropdownComponent = false"
                                class=" cursor-pointer inline-flex  justify-center rounded-lg bg-theme-tertiary px-5 py-1 text-[12px] font-medium text-theme-primary  ">
                                Cancel
                            </button>
                            <!---  startBacktest(), isRunning = true,   --->
                            <button @click="[run(), setupBacktestObject.dropdownComponent = false]"
                                class=" cursor-pointer inline-flex  justify-center rounded-lg text-action-button bg-action-button px-5 py-1 text-[12px] font-medium  shadow-sm ">
                                Run
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script>

import TradeDropdown from "@/backtesting/custom.components/dropdown.trade.vue"
import BacktestSetupDatePicker from "@/backtesting/custom.components/backtest.setup.datepicker.vue"
import BacktestSetupDropdown from "@/backtesting/custom.components/backtest.setup.dropdown.vue"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default {
    props: {
        config: {
            type: Object,
            required: true
        },
        callback: {
            type: Function,
            required: true
        },
        run: {
            type: Function,
            required: true
        },
    },
    watch: {

        localConfig: {
            handler(newConfig) {
                // Emit the updated configuration to the parent component
                this.callback(newConfig);
            },
            deep: true,
            immediate: false
        }
    },
    components: {
        BacktestSetupDropdown, BacktestSetupDatePicker, TradeDropdown,
        Accordion, AccordionContent, AccordionItem, AccordionTrigger,
    },
    data() {
        return {
            selectedDropdowns: {
                symbols: 1,
                timeframes: 4,
                algos: 0,
            },
            searchQuery: '',
            showMessage: false,
            parentObject: {
                dropdownComponent: false
            },
            setupBacktestObject: {
                dropdownComponent: false
            },
            backtest: {},
            localConfig: {

            },
            selectedQuickTest: 'None',
            quickTest: ['None', '1 Week', '1 Month', '3 Months', '6 Months', '1 Year', '2 Years', '3 Years'],
            timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
            symbols: ["BTCUSDT", "SOLUSDT", "ADAUSDT",],
            // "PAXGUSDT","BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD", "USDJPY", "GBPUSD"

        };
    },
    mounted() {
        this.localConfig = this.config;
        this.emitter.on('date-updated', (data) => {
            console.log('date-updated', data)
            const d1 = new Date(data.startDate);
            this.localConfig.startDate = d1.toISOString().split('.')[0] + 'Z';
            const d2 = new Date(data.endDate);
            this.localConfig.endDate = d2.toISOString().split('.')[0] + 'Z';
            // update parent
            this.callback(this.localConfig);
        });
        this.GlobalDropdownHandler(
            this.$refs.STBACKTEST,
            this.$refs.closeSTBACKTEST,
            this.setupBacktestObject,
            "dropdownComponent",
            {
                outside: false,
                trigger: true,
            }
        );
    },
    methods: {
        formatDateString(dateStr) {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', {
                weekday: 'short', // Add weekday name
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        },
        quickToDate(period) {
            // Return empty object if None selected
            if (period === 'None') {
                this.localConfig.startDate = this.localConfig.defaultDates.startDate;
                this.localConfig.endDate = this.localConfig.defaultDates.endDate;
                return;
            }
            const endDate = new Date();
            const startDate = new Date();
            // Calculate start date based on selected period
            switch (period) {
                case '1 Week':
                    startDate.setDate(endDate.getDate() - 7);
                    break;
                case '1 Month':
                    startDate.setMonth(endDate.getMonth() - 1);
                    break;
                case '3 Months':
                    startDate.setMonth(endDate.getMonth() - 3);
                    break;
                case '6 Months':
                    startDate.setMonth(endDate.getMonth() - 6);
                    break;
                case '1 Year':
                    startDate.setFullYear(endDate.getFullYear() - 1);
                    break;
                case '2 Years':
                    startDate.setFullYear(endDate.getFullYear() - 2);
                    break;
                case '3 Years':
                    startDate.setFullYear(endDate.getFullYear() - 3);
                    break;
            }
            // Format dates to required string format
            const formatDate = (date) => {
                return date.toISOString().split('.')[0];
            };
            this.localConfig.startDate = formatDate(startDate);
            this.localConfig.endDate = formatDate(endDate);
        },

    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>