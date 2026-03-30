<template>
    <div class=" select-none  bg-theme-primary overflow-hidden">

        <!-- Main Container -->
        <div v-if="token" class=" h-[calc(100vh-0.8rem)]   w-full lg:max-w-[1640px] mx-auto p-0 ">
            <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
            <div class="  pt-0 px-0 w-full flex flex-col gap-1 ">

                <div v-if="token"
                    class=" px-3 mt-3 md:rounded-lg h-screen lg:rounded-lg overflow-hidden flex-grow border-theme-lux    overflow-hidden flex flex-col">
                    <!-- Similar structure as New Tokens but with market cap specific metrics   
                            lg:border-none border-b border-theme-lux
                            -->
                    <ResizablePanelGroup id="handle-demo-group-chart-backtest" direction="vertical"
                        class="  flex flex-col  bg-theme-primary h-full   pr-0.5 ">

                        <ResizableHandle class="h-[1px] mb-1  border-theme-primary   bg-theme-lux2  " />
                        <ResizablePanel :default-size="60" class="  ">
                            <div class=" flex  bg-columns w-full ">
                                <ResizablePanelGroup id="handle-demo-group-control-area" direction="horizontal"
                                    class="   bg-theme-primary h-full w-full space-x-[1.2px] ">

                                    <ResizableHandle
                                        class="w-[1px] mb-1 border-l border-theme-primary   bg-theme-lux2  " />

                                    <ResizablePanel :default-size="75" class=" h-[700px] ">
                                        <div class="  py-0.5 rounded-lg flex flex-col h-full ">
                                            <div class=" ml-0.5 flex justify-between   w-full h-[32px]  mt-0.5 ">
                                                <div class=" flex justify-start ">

                                                    <div
                                                        class=" h-[30px]  border-theme-lux rounded-lg  flex justify-between items-center my-0 p-0 px-2 mr-0.5 ">
                                                        <div class="flex items-center  space-x-1.5">
                                                            <div>
                                                                <div class=" flex items-center space-x-1 ">
                                                                    <span
                                                                        class=" cursor-pointer text-[12px] font-medium text-theme-secondary ">
                                                                        <svg class=" relative -top-[2px] w-4 h-4 text-theme-primary inline-flex mr-0 mb-0 "
                                                                            viewBox="0 0 24 24" fill="none"
                                                                            xmlns="http://www.w3.org/2000/svg">
                                                                            <path
                                                                                d="M14 2.26953V6.40007C14 6.96012 14 7.24015 14.109 7.45406C14.2049 7.64222 14.3578 7.7952 14.546 7.89108C14.7599 8.00007 15.0399 8.00007 15.6 8.00007H19.7305M14 17H8M16 13H8M20 9.98822V17.2C20 18.8802 20 19.7202 19.673 20.362C19.3854 20.9265 18.9265 21.3854 18.362 21.673C17.7202 22 16.8802 22 15.2 22H8.8C7.11984 22 6.27976 22 5.63803 21.673C5.07354 21.3854 4.6146 20.9265 4.32698 20.362C4 19.7202 4 18.8802 4 17.2V6.8C4 5.11984 4 4.27976 4.32698 3.63803C4.6146 3.07354 5.07354 2.6146 5.63803 2.32698C6.27976 2 7.11984 2 8.8 2H12.0118C12.7455 2 13.1124 2 13.4577 2.08289C13.7638 2.15638 14.0564 2.27759 14.3249 2.44208C14.6276 2.6276 14.887 2.88703 15.4059 3.40589L18.5941 6.59411C19.113 7.11297 19.3724 7.3724 19.5579 7.67515C19.7224 7.94356 19.8436 8.2362 19.9171 8.5423C20 8.88757 20 9.25445 20 9.98822Z"
                                                                                stroke="currentColor" stroke-width="1.4"
                                                                                stroke-linecap="round"
                                                                                stroke-linejoin="round" />
                                                                        </svg>
                                                                    </span>

                                                                    <!--- algos {{  algos.length  }} - {{ selectedAlgo.name }}  -->
                                                                    <div class=" relative -top-[2px] ">
                                                                        <AlgosDropdown v-if="algos.length > 0"
                                                                            :callback="onAlgoSelection" :dropdown="{
                                                                                title: '',
                                                                                selected: selectedDropdowns.algos,
                                                                                useSearch: true,
                                                                                list: algos.map((algo) => {
                                                                                    return {
                                                                                        ...algo,
                                                                                        icon: ``,
                                                                                        name: algo.name,
                                                                                        totalTrades: 4,
                                                                                    }
                                                                                }),
                                                                            }" />
                                                                    </div>

                                                                    <button v-if="false"
                                                                        class=" inline-flex items-center px-1.5 py-0.5  hover:bg-theme-secondary  text-white text-xs font-medium rounded-md transition-colors">
                                                                        <!--  v-if="!isRunning" -->

                                                                        <svg class=" hover:opacity-80 relative -top-[1px] text-violet-500 cursor-pointer  inline-flex  w-4 h-4 "
                                                                            xmlns="http://www.w3.org/2000/svg"
                                                                            viewBox="0 0 24 24" fill="currentColor">
                                                                            <path fill-rule="evenodd"
                                                                                d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z"
                                                                                clip-rule="evenodd" />
                                                                        </svg>

                                                                    </button>



                                                                    <!---    
                                                                <span class="text-[10px] text-theme-primary ">12% ROI /
                                                                    234 TX </span>
                                                                <div class="flex items-center space-x-2 text-[10px]">
                                                                    <span
                                                                        class="lg:block md:block  text-theme-secondary ">56%
                                                                        WR</span>
                                                                </div>
                                                                -->

                                                                    <!---     :roi="roi" :tx="tx" :wr="wr" -->
                                                                    <BacktestResultIndicator v-if="resultAvailable"
                                                                        :roi="lastBacktestStatement.roi"
                                                                        :tx="lastBacktestStatement.tx"
                                                                        :wr="lastBacktestStatement.wr"
                                                                        :dd="lastBacktestStatement.dd" />
                                                                </div>
                                                            </div>

                                                            <div class=" flex ">
                                                                <div
                                                                    class=" min-w-[40px]  px-1.5 flex items-center justify-between h-[22px] border-l border-theme-lux ">
                                                                    <span
                                                                        class=" cursor-pointer text-[11px] font-medium text-theme-tertiary ">
                                                                        Running since | <span
                                                                            class=" font-normal text-theme-tertiary  ">2
                                                                            mins ago,
                                                                            9:00
                                                                            AM</span>
                                                                    </span>

                                                                    <span v-if="isProcessing"
                                                                        class=" cursor-pointer text-[11px] font-medium text-theme-tertiary ">
                                                                        Running...
                                                                    </span>

                                                                </div>
                                                                <Running v-if="isProcessing" />
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div class=" mr-2 text-right flex items-center gap-2">
                                                    <div
                                                        class="  border-r border-theme-lux h-[18px] flex items-center gap-0.5 px-2">
                                                        <!-- Start Backtest Button v-show="!resultAvailable"     :disabled="isRunning" -->
                                                        <button
                                                            @click="[startBacktest(), isRunning = true, setupBacktestObject.dropdownComponent = false]"
                                                            class=" inline-flex items-center px-1.5 py-0.5  hover:bg-theme-secondary  text-white text-xs font-medium rounded-md transition-colors">


                                                            <svg class=" hover:opacity-80 relative -top-[1px] text-red-400 cursor-pointer  inline-flex  w-5 h-5 "
                                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                                fill="currentColor">
                                                                <path fill-rule="evenodd"
                                                                    d="M4.5 7.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9Z"
                                                                    clip-rule="evenodd" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            @click="[startBacktest(), isRunning = true, setupBacktestObject.dropdownComponent = false]"
                                                            class=" inline-flex items-center px-1.5 py-0.5  hover:bg-theme-secondary  text-white text-xs font-medium rounded-md transition-colors">
                                                            <!--  v-if="!isRunning" -->
                                                            <svg class=" hover:opacity-80 relative -top-[1px] text-blue-400 cursor-pointer  inline-flex  w-5 h-5 "
                                                                width="40" height="40" viewBox="0 0 40 40"
                                                                fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M29.1827 23.4967C30.2937 22.5098 30.9999 21.326 31 20.0008C31.0001 18.6757 30.2941 17.4916 29.1834 16.5043C29.1214 16.4492 29.0594 16.3982 28.999 16.3511C28.534 15.9885 25.8693 13.9377 22.701 12.0748C19.3317 10.0937 15.729 8.52206 15.4962 8.42104L15.4636 8.40708C14.1835 7.86811 12.8504 7.84059 11.7215 8.46752C10.5922 9.09474 9.84357 10.2788 9.53601 11.7957C9.50998 11.924 9.49302 12.0458 9.48078 12.1594C9.39917 12.9166 9 16.7789 9 20.0002C9 23.2214 9.39915 27.0835 9.48077 27.8409C9.49302 27.9545 9.50999 28.0764 9.53604 28.2049C9.84363 29.7214 10.5922 30.9051 11.7214 31.5323C12.85 32.1591 14.1828 32.132 15.4628 31.5936L15.4965 31.5792C15.732 31.477 19.3331 29.9061 22.701 27.9259C25.8707 26.0622 28.5363 24.0102 28.9997 23.6488C29.0596 23.602 29.1211 23.5514 29.1827 23.4967Z"
                                                                    fill="currentColor" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                    <Options :callback="handleAlgoAction" :dropdown="algoOptions"
                                                        :content="algo.name" :setAlgo="(algoP) => {
                                                            selectedAlgo = algoP

                                                        }" :algo="selectedAlgo" class="mr-3" />
                                                    <!--@click="showExportMenu = !showExportMenu" -->
                                                </div>
                                            </div>

                                            <div class="grid gap-4 grid-cols-1 p-0 my-3">
                                                <!-- Stock Card bg-theme-secondary border-b -->
                                                <div v-if="selectedAlgo"
                                                    class=" bg-theme-secondary border-theme-lux  rounded-box   p-1 text-black ">
                                                    <div
                                                        class=" min-h-[80px]  border-theme-lux flex justify-between items-center">

                                                        <span
                                                            class=" ml-4 min-w-[100px] flex justify-end items-center space-x-6 ">


                                                            <div class="mt-1">
                                                                <div>

                                                                    <p class="text-[14px] text-theme-primary font-bold">
                                                                        Balance</p>
                                                                    <p class="text-xl text-theme-primary font-bold">
                                                                        21,312. <span class="opacity-60">87 USDT</span>
                                                                    </p>
                                                                    <p class="text-sm text-green-500">↑ 9.13$ (1.62%)
                                                                    </p>
                                                                </div>

                                                            </div>


                                                        </span>



                                                        <div v-if="false" class="flex items-center gap-2">

                                                            <!--- bg-violet-50 border -->
                                                            <svg class="  rounded-box text-violet-400  hover:opacity-80 relative -top-[1px] text-red-400 cursor-pointer  inline-flex  w-12 h-12 "
                                                                width="40" height="40" viewBox="0 0 40 40"
                                                                fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd"
                                                                    d="M24 9.01477V12C24 13.1046 24.8954 14 26 14H28.9852C28.9313 13.559 28.7316 13.1459 28.4142 12.8284L25.1716 9.58579C24.8541 9.26836 24.441 9.06866 24 9.01477ZM9 14C9 10.134 12.134 7 16 7H23.7574C24.8182 7 25.8356 7.42143 26.5858 8.17157L29.8284 11.4142C30.5786 12.1644 31 13.1818 31 14.2426V26C31 29.866 27.866 33 24 33H16C12.134 33 9 29.866 9 26V14ZM14 21C13.4477 21 13 21.4477 13 22C13 22.5523 13.4477 23 14 23H25.5C26.0523 23 26.5 22.5523 26.5 22C26.5 21.4477 26.0523 21 25.5 21H14ZM13 18C13 17.4477 13.4477 17 14 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H14C13.4477 19 13 18.5523 13 18Z"
                                                                    fill="currentColor" />
                                                            </svg>

                                                            <div>
                                                                <p class="text-sm text-theme-secondary font-bold"> {{
                                                                    selectedAlgo.name }}</p>
                                                                <p class="text-xs text-theme-secondary text-black/70">
                                                                    Gold/ United states dollars</p>
                                                            </div>
                                                        </div>


                                                        <span
                                                            class=" px-2  mr-1 min-w-[100px] flex justify-end items-center space-x-2 ">

                                                            <span
                                                                class=" py-2  flex flex-col justify-center items-center ">

                                                                <div class="flex mt-2 lg:mt-0 gap-2 pr-1.5 ">
                                                                    <button @click=""
                                                                        class="inline-flex items-center h-7 px-4 text-[12px] bg-theme-tertiary text-theme-primary border-theme-lux rounded-lg hover:bg-theme-hover">
                                                                        Deposit
                                                                    </button>
                                                                    <button @click=""
                                                                        class="inline-flex items-center h-7 px-4 text-[12px] bg-theme-tertiary text-theme-primary border-theme-lux rounded-lg hover:bg-theme-hover"
                                                                        :disabled="loading">
                                                                        Withdraw
                                                                    </button>
                                                                </div>


                                                                <span>
                                                                    <AlgoEquityCurve class=" mt-2 w-[170px] " />
                                                                </span>



                                                            </span>



                                                        </span>


                                                    </div>

                                                </div>


                                            </div>

                                            <div
                                                class=" bg-theme-secondary h-[900px] overflow-y-scroll    border-theme-lux rounded-xl px-2 flex flex-col ">

                                                <div v-if="config.ui.showBacktestPlot"
                                                    class=" mt-1.5 w-[200px] trading-form  pl-1 ">
                                                    <!-- Buy/Sell Toggle   border border-theme-lux border-b border-theme-lux  -->
                                                    <div
                                                        class="flex  border border-theme-lux   bg-theme-secondary p-0.5 rounded-lg mb-2 max-w-[200px]">
                                                        <button @click="backtestViewing = 'backtesting'"
                                                            :class="backtestViewing === 'backtesting' ? ' tab-active-bg-lux text-theme-primary font-semibold ' : 'text-theme-tertiary '"
                                                            class="w-1/2 py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">


                                                            Positions
                                                        </button>
                                                        <button @click="backtestViewing = 'code'"
                                                            :class="backtestViewing === 'code' ? ' tab-active-bg-lux text-theme-primary font-semibold  ' : 'text-theme-tertiary '"
                                                            class="w-1/2 py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">

                                                            Trades
                                                        </button>
                                                    </div>
                                                </div>

                                                <div>
                                                    <DeployedAlgoTrades />
                                                </div>

                                            </div>




                                        </div>
                                    </ResizablePanel>
                                    <ResizableHandle
                                        class="w-[1px] mb-1 border-l border-theme-primary   bg-theme-lux2  " />

                                </ResizablePanelGroup>

                            </div>
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </div>
            </div>
        </div>
        <ConfirmDialog v-if="showDeleteAlgoDialog" :is-visible="showDeleteAlgoDialog" title="Delete Algo"
            message="Are you sure you want to delete this algo? This action cannot be undone." confirm-text="Delete"
            cancel-text="Cancel" :on-confirm-callback="() => {
                deleteStrategy(selectedAlgo.id)
            }" :on-cancel-callback="() => {
                showDeleteAlgoDialog = false
            }" />
    </div>
</template>

<script>

import AlgoEquityCurve from "@/backtesting/forex.components/algo.deployed.equitycurve.vue"
import DeployedAlgoTrades from "@/backtesting/forex.components/algo.deployed.trades.vue"
import ConfirmDialog from "@/backtesting/custom.components/confirm-dialog.vue";
import SetupBacktest from "@/backtesting/forex.components/config.vue"
import Indicators from "@/backtesting/forex.components/indicators.vue"
import Running from "@/backtesting/custom.components/running.vue"
import BacktestResultIndicator from "@/backtesting/forex.components/backtest.result.indicator.vue"
import BacktestSetupDatePicker from "@/backtesting/custom.components/backtest.setup.datepicker.vue"
import BacktestSetupDropdown from "@/backtesting/custom.components/backtest.setup.dropdown.vue"
import TimeAnalysis from "@/backtesting/vstrat.charts/time-analysis.vue";
import MonthlyPl from "@/backtesting/vstrat.charts/monthly-performance.vue"
import CodeHistory from "@/backtesting/forex.components/code-history.vue"
import AlgosDropdown from "@/backtesting/custom.components/dropdown.algos.vue"
import Options from "@/backtesting/custom.components/options.vue";
import Aicoder from "@/backtesting/forex.components/aicoder.vue"
import TradeDropdown from "@/backtesting/custom.components/dropdown.trade.vue"
import CodeEditor from "@/backtesting/forex.components/code-editor.vue"
import LogsReader from "@/backtesting/forex.components/logs-reader.vue"
import BacktestsList from "@/backtesting/forex.components/backtests-list.vue"
import BacktestLogs from "@/backtesting/forex.components/backtest-logs.vue"
import Marker from '@/lib/marker';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable'
import Dropdown from "@/backtesting/vstrat.components/dropdown.vue";
import CRangePicker from "@/backtesting/vstrat.components/custom-date-range-picker.vue"
import Performance from "@/backtesting/vstrat.charts/performance.vue"
import BacktestResult from "@/backtesting/vstrat.components/backtest-result.vue";
import { algoStore } from "@/stores/algo.js";
import { useMintStore } from '@/stores/mint';
import Chart from "@/backtesting/forex.components/chart.vue"
import History from "@/backtesting/forex.components/history.vue"
import Copy from "@/backtesting/vstrat.components/copy.vue"
import { config } from "process";
//import TimeAnalysis from "@/backtesting/vstrat.charts/time-analysis.vue";
export default {
    watch: {
        '$route': function (newRoute, oldRoute) {
            if (newRoute.params.mint !== oldRoute.params.mint) {
                setTimeout(async () => {
                    console.log('Route parameter changed:', newRoute.params.mint);
                    // this.updateView( newRoute.params.mint )
                    this.loadMint(newRoute.params.mint);
                }, 50)
            }
        },
    },
    props: {
        tokenx: {
            type: Object,
            required: false,
        }
    },
    components: {
        AlgoEquityCurve,
        DeployedAlgoTrades,
        ConfirmDialog,
        SetupBacktest,
        Indicators,
        Running,
        BacktestResultIndicator,
        LogsReader,
        BacktestSetupDatePicker,
        BacktestSetupDropdown,
        TimeAnalysis,
        MonthlyPl,
        CodeHistory,
        AlgosDropdown,
        Options,
        Aicoder,
        TradeDropdown,
        CodeEditor,
        BacktestsList,
        BacktestLogs,
        Accordion, AccordionContent, AccordionItem, AccordionTrigger,
        Dropdown, CRangePicker,
        ResizableHandle,
        ResizablePanel,
        ResizablePanelGroup,
        BacktestResult,
        Performance,
        Chart,
        Copy,
        History,

    },
    data() {
        return {


            isProcessing: false,
            processingDuration: '',

            lastBacktestStatement: {
                roi: 0,
                tx: 0,
                wr: 0,
                dd: 0,

            },
            selectedDropdowns: {
                symbols: 1,
                timeframes: 4,
                algos: 0,

            },

            showBacktestLogs: false,
            backtestLogs: [],
            algoId: null,
            changelog: '',
            setupBacktestObject: {
                dropdownComponent: false
            },

            commitObject: {
                dropdownComponent: false
            },

            selectedAlgo: null,
            algoStateStore: algoStore(),
            algo: {
                name: 'Gold scalper',
            },
            algos: [],

            BACKTEST_CHART_DATA: [],
            selectedQuickTest: 'None',
            quickTest: ['None', '1 Week', '1 Month', '3 Months', '6 Months', '1 Year', '2 Years', '3 Years'],
            timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
            symbols: ["BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD", "USDJPY", "GBPUSD"],

            algoOptions: {
                icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                        <path d="M19.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                        <path d="M4.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                    </svg>`,
                selected: 0,
                useSearch: false,
                note: "",
                list: [
                    {
                        name: "Run", action: "run", icon: `<svg  class=" relative -top-[1px] text-blue-400 cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M29.1827 23.4967C30.2937 22.5098 30.9999 21.326 31 20.0008C31.0001 18.6757 30.2941 17.4916 29.1834 16.5043C29.1214 16.4492 29.0594 16.3982 28.999 16.3511C28.534 15.9885 25.8693 13.9377 22.701 12.0748C19.3317 10.0937 15.729 8.52206 15.4962 8.42104L15.4636 8.40708C14.1835 7.86811 12.8504 7.84059 11.7215 8.46752C10.5922 9.09474 9.84357 10.2788 9.53601 11.7957C9.50998 11.924 9.49302 12.0458 9.48078 12.1594C9.39917 12.9166 9 16.7789 9 20.0002C9 23.2214 9.39915 27.0835 9.48077 27.8409C9.49302 27.9545 9.50999 28.0764 9.53604 28.2049C9.84363 29.7214 10.5922 30.9051 11.7214 31.5323C12.85 32.1591 14.1828 32.132 15.4628 31.5936L15.4965 31.5792C15.732 31.477 19.3331 29.9061 22.701 27.9259C25.8707 26.0622 28.5363 24.0102 28.9997 23.6488C29.0596 23.602 29.1211 23.5514 29.1827 23.4967Z" fill="currentColor"/>
</svg>
` },
                    {
                        name: "Deploy", action: "deploy", icon: `
     <svg class=" relative -top-[1px] text-green-400 cursor-pointer  inline-flex  w-5 h-5 "   width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.8291 8.08626C21.4108 7.93277 21.0098 8.00109 20.6906 8.15524C20.4063 8.29257 20.1719 8.50291 19.9874 8.69344C19.6314 9.06113 19.2206 9.61601 18.7533 10.247L18.71 10.3056L12.1844 19.1167L12.1445 19.1706C11.8034 19.6311 11.4854 20.0603 11.2864 20.4282C11.0834 20.8037 10.8406 21.4071 11.1379 22.056C11.4464 22.7294 12.0854 22.9166 12.5126 22.9829C12.9175 23.0457 13.44 23.0455 13.9866 23.0454L14.0571 23.0454H16.6981C16.842 23.0454 16.9563 23.0455 17.0545 23.0474L17.0549 23.0621C17.0576 23.1785 17.0577 23.3143 17.0577 23.4878L17.0577 29.278C17.0576 30.0845 17.0576 30.7861 17.1227 31.3032C17.1565 31.5712 17.2166 31.8764 17.352 32.1539C17.5006 32.4585 17.7584 32.7624 18.1708 32.9137C18.5891 33.0672 18.9902 32.9989 19.3093 32.8447C19.5937 32.7074 19.828 32.4971 20.0125 32.3065C20.3685 31.9389 20.7793 31.384 21.2466 30.753L27.8155 21.8833L27.8555 21.8293C28.1966 21.3689 28.5146 20.9397 28.7135 20.5718C28.9165 20.1963 29.1593 19.5929 28.862 18.944C28.5535 18.2706 27.9145 18.0833 27.4874 18.0171C27.0824 17.9543 26.5599 17.9544 26.0134 17.9546L25.9429 17.9546H23.3018C23.1579 17.9546 23.0436 17.9545 22.9454 17.9526L22.9451 17.9379C22.9423 17.8215 22.9422 17.6857 22.9422 17.5122L22.9422 11.722C22.9423 10.9155 22.9423 10.2139 22.8772 9.69674C22.8434 9.42878 22.7833 9.12364 22.6479 8.84609C22.4993 8.54147 22.2416 8.23761 21.8291 8.08626Z" fill="currentColor"/>
          </svg> 
` },
                    {
                        name: "Edit", action: "edit", icon: `<svg class=" relative -top-[1px] text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M25.3324 18.6044L21.3957 14.6676L19.9815 13.2534L11.4057 21.8292L11.3088 21.9259C10.848 22.3851 10.429 22.8027 10.2064 23.3506C9.98383 23.8985 9.99294 24.49 10.003 25.1403L10.005 25.2773L10.0302 27.1179L10.0309 27.1702C10.0362 27.5594 10.0413 27.9437 10.0881 28.2619C10.1412 28.623 10.2647 29.0396 10.6126 29.3875C10.9605 29.7354 11.3771 29.8589 11.7382 29.912C12.0563 29.9587 12.4405 29.9639 12.8296 29.9691L12.8822 29.9698L14.7227 29.9951L14.8595 29.9971C15.51 30.0071 16.1015 30.0162 16.6495 29.7936C17.1974 29.5711 17.615 29.1521 18.0741 28.6913L18.1708 28.5944L26.7467 20.0186L25.3324 18.6044Z" fill="currentColor"/>
<path d="M21.4211 27.9952C20.8688 27.9952 20.4211 28.4429 20.4211 28.9952C20.4211 29.5474 20.8688 29.9952 21.4211 29.9952L29.0001 29.9952C29.5523 29.9952 30.0001 29.5474 30.0001 28.9952C30.0001 28.4429 29.5523 27.9952 29.0001 27.9952L21.4211 27.9952Z" fill="currentColor"/>
<path d="M22.8103 13.2538L26.7462 17.1897L28.1606 18.6041C28.6254 18.1367 29.0274 17.7189 29.3221 17.3326C29.7053 16.8303 30.0001 16.2657 30.0001 15.5673C30.0001 14.869 29.7053 14.3043 29.3221 13.8021C28.9658 13.3351 28.4526 12.8219 27.8613 12.2308L27.7693 12.1387C27.1781 11.5475 26.665 11.0343 26.1979 10.6779C25.6957 10.2948 25.1311 10 24.4327 10C23.7344 10 23.1697 10.2948 22.6675 10.6779C22.2812 10.9727 21.8634 11.3747 21.396 11.8394L22.8103 13.2538Z" fill="currentColor"/>
</svg>

` },
                    //                     {
                    //                         name: "Duplicate", action: "duplicate", icon: `<svg class=" relative -top-[1px] text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "   viewBox="0 0 40 40" fill="currentColor"
                    // xmlns="http://www.w3.org/2000/svg">
                    // <path fill-rule="evenodd" clip-rule="evenodd" d="M9 15C9 10.5817 12.5817 7 17 7H22C22.5523 7 23 7.44772 23 8C23 8.55228 22.5523 9 22 9H17C13.6863 9 11 11.6863 11 15V24C11 24.5523 10.5523 25 10 25C9.44772 25 9 24.5523 9 24V15Z" fill="currentColor"
                    // />
                    // <path d="M25.7954 10.7586C24.996 10.6923 24.0068 10.6923 22.7712 10.6923H20.8651C19.6296 10.6923 18.6404 10.6923 17.841 10.7586C17.0199 10.8267 16.3107 10.9699 15.6587 11.3072C14.6141 11.8476 13.7676 12.7085 13.238 13.7638C12.9084 14.4206 12.7683 15.1351 12.7015 15.9653C12.6363 16.7752 12.6364 17.778 12.6364 19.0341V24.6582C12.6364 25.9143 12.6363 26.9171 12.7015 27.727C12.7683 28.5572 12.9084 29.2717 13.238 29.9285C13.7676 30.9838 14.6141 31.8447 15.6587 32.3851C16.3107 32.7224 17.0199 32.8656 17.841 32.9337C18.6404 33 19.6296 33 20.8652 33H22.7712C24.0068 33 24.996 33 25.7954 32.9337C26.6164 32.8656 27.3257 32.7224 27.9776 32.3851C29.0223 31.8447 29.8688 30.9838 30.3984 29.9285C30.7279 29.2717 30.868 28.5572 30.9348 27.727C31 26.9171 31 25.9144 31 24.6583V19.034C31 17.7779 31 16.7752 30.9348 15.9653C30.868 15.1351 30.7279 14.4206 30.3984 13.7638C29.8688 12.7085 29.0223 11.8476 27.9776 11.3072C27.3257 10.9699 26.6164 10.8267 25.7954 10.7586Z" fill="currentColor"
                    // />
                    // </svg>` },

                    {
                        name: "Delete", action: "delete", icon: `<svg class=" relative -top-[1px] text-red-400 cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.5 7.00012L20.3649 7.00007C19.6097 6.99962 19.0392 6.99928 18.5441 7.1327C17.2088 7.49253 16.1693 8.5403 15.8131 9.87726C15.681 10.3731 15.6813 10.9446 15.6818 11.7054L15.6818 11.8401V12.2801H10C9.44772 12.2801 9 12.7278 9 13.2801C9 13.8324 9.44772 14.2801 10 14.2801H11.0513L12.2769 26.6062C12.3707 27.5497 12.4468 28.315 12.5574 28.9343C12.6717 29.5744 12.8346 30.1356 13.1422 30.6505C13.6317 31.4699 14.3523 32.1261 15.2135 32.5353C15.7552 32.7927 16.3285 32.9002 16.9744 32.9509C17.5988 33 18.3641 33 19.3065 33H21.6935C22.6359 33 23.4012 33 24.0256 32.9509C24.6715 32.9002 25.2448 32.7927 25.7865 32.5353C26.6477 32.1261 27.3683 31.4699 27.8578 30.6505C28.1654 30.1356 28.3283 29.5744 28.4426 28.9343C28.5532 28.315 28.6293 27.5496 28.7231 26.6061L29.9487 14.2801H31C31.5523 14.2801 32 13.8324 32 13.2801C32 12.7278 31.5523 12.2801 31 12.2801H25.3182V11.8401L25.3182 11.7054C25.3187 10.9446 25.319 10.3731 25.1869 9.87726C24.8307 8.5403 23.7912 7.49253 22.4559 7.1327C21.9608 6.99928 21.3903 6.99962 20.6351 7.00007L20.5 7.00012ZM17.6818 12.2801H23.3182V11.8401C23.3182 10.8833 23.3097 10.6 23.2543 10.3922C23.0809 9.74139 22.5767 9.23658 21.9355 9.0638C21.7314 9.00879 21.4524 9.00011 20.5 9.00011C19.5476 9.00011 19.2686 9.00879 19.0645 9.0638C18.4233 9.23658 17.9191 9.74139 17.7457 10.3922C17.6903 10.6 17.6818 10.8833 17.6818 11.8401V12.2801ZM17.0601 16.605C17.6097 16.5503 18.0995 16.9516 18.1542 17.5011L19.1087 27.1011C19.1634 27.6507 18.7622 28.1405 18.2126 28.1951C17.663 28.2498 17.1732 27.8486 17.1185 27.299L16.164 17.699C16.1094 17.1494 16.5106 16.6596 17.0601 16.605ZM23.9399 16.605C24.4894 16.6596 24.8906 17.1494 24.836 17.699L23.8815 27.299C23.8268 27.8486 23.337 28.2498 22.7874 28.1951C22.2378 28.1405 21.8366 27.6507 21.8913 27.1011L22.8458 17.5011C22.9005 16.9516 23.3903 16.5503 23.9399 16.605Z" fill="currentColor"/>
</svg>
` },
                ]
            },
            backtest: {},
            config: {
                symbol: "XAUUSD",
                timeframe: "M15",
                initialBalance: 5000,
                minimumVolume: 0.03,
                trendTradingEnabled: true,
                defaultDates: {
                    startDate: "2024-01-03T00:00:00",
                    endDate: "2025-04-28T00:00:00",
                },
                startDate: "2024-01-03T00:00:00",
                endDate: "2025-04-28T00:00:00",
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
            mint: '',
            mintStore: useMintStore(),
            strategy: {
                icon: 'https://example.com/icon1.png',
                mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                symbol: 'High rewarrd day trader',
                metadata: {
                    website: 'm',
                    twitter: 'm',
                },
                name: 'High rewarrd day trader',
                marketCapSol: 27.958993476234856,
                marketCapUsd: 0,
                liquidity: 100000,
                liquidityUsd: 555,
                holders: 1500,
                price: 1.23,
                priceChange: 5,
                signature: '',
                initialBuy: 0,
                solAmount: 0,
                timestamp: 1738692756712
            },
            token: {
                icon: 'https://example.com/icon1.png',
                mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                symbol: 'BTCUSDT',
                metadata: {
                    website: 'm',
                    twitter: 'm',
                },
                name: 'BTC USDT',
                marketCapSol: 27.958993476234856,
                marketCapUsd: 0,
                liquidity: 100000,
                liquidityUsd: 555,
                holders: 1500,
                price: 1.23,
                priceChange: 5,
                signature: '',
                initialBuy: 0,
                solAmount: 0,
                timestamp: 1738692756712
            },
            showCodeEditor: true,
            showDeleteAlgoDialog: false,

            tradeType: 'buy',
            logsViewing: 'backtests',
            backtestViewing: 'code', // backtesting, code
            tradeAmount: '',
            slippage: 1,
            presets: {

                buy: [0.01, 0.1, 0.5, 1, 2, 5, 10],
                sell: [10, 25, 50, 80, 100],
            },
            resultAvailable: false,
            result: {},
            performance: {},
            slippagePresets: [0.5, 1, 2, 3],

            selectedPeriodPx: '1m',
            selectedTradeView: 'Performance',
            selectedPeriodChart: '1m',
            periodsChart: ["1s", "15s", "1m", "5m", "15m", "30m", "1h", "4h", "12h", "1D"],
            periods: ["1m", "5m", "1h", "6h", "24h"],
            tradeViews: ["Overview", "Performance", "Monthly P/L", "Time Analysis", "History", "Statement", "Ai Insights"],
            sortBy: 'mcap',

            marketCapTokens: [], // Populate this with realistic data as needed
            trades: [], // Populate this with realistic data as needed
            mints: {},
            showBacktestList: false,
            showCodeHistory: false,
            dynamicCode: ``,
        };
    },
    methods: {
        deleteStrategy(id) {

            this.QSignal.retrieve('strategies/delete', {
                topic: 'strategies/delete',
                data: {
                    text: '',
                    strategyId: id,
                    //config: JSON.stringify(this.config),
                },
            }, (data) => {
                //console.log(data) // data.data

                //this.commitObject.dropdownComponent = false

                this.showDeleteAlgoDialog = false
                // this.reloadStrategies();
                this.emitter.emit('alert', {
                    type: 'success',
                    message: 'Algo deleted successfully'
                })

            })


        },

        updateDynamicCode(dcode) {
            this.dynamicCode = dcode
            console.log('edit..')

        },

        formatDateString(dateStr) {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', {
                weekday: 'short', // Add weekday name
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        },


        loadStrategies() {
            return new Promise((resolve, reject) => {

                this.StoreSignal.feedback('retrieve/all-algos', {
                    topic: 'retrieve/all-algos',
                    data: {
                        text: '',
                    },
                }, (data) => {
                    // console.log('data: ',data) // data.data
                    const strategies = data.algos.map((strategy) => {
                        return {
                            ...strategy
                        }
                    })
                    console.log('stategies: ', strategies)
                    //this.algos = concat( this.alogos, strategies )
                    this.algos = strategies;
                    this.selectLastAlgo();
                    resolve(0)
                })
            })
        },

        async selectLastAlgo() {
            //const algo = this.algoStateStore.algo;

            const algoId = await this.algoStateStore.algo.id;
            let algo = null;
            await new Promise((resolve) => {
                for (let i = 0; i < this.algos.length; i++) {
                    if (algoId == this.algos[i].id) {
                        algo = { ...this.algos[i] };
                        this.algoId = algoId;
                        this.selectedDropdowns.algos = i;
                        break;
                    }
                }
                resolve(0)
            })
            if (algo) {
                //this.selectedDropdowns.algos = await this.algoStateStore.getLastAlgoPos();
                console.log('selected algo pos >', this.selectedDropdowns.algos)
                this.selectAlgo(algo);
            }

        },
        async selectAlgo(algo) {
            console.log('select algo ✅')
            this.showBacktestList = false;
            this.showBacktestLogs = false;
            this.showCodeHistory = false;
            this.showCodeEditor = false;
            await this.algoStateStore.setCode(algo.code);
            this.dynamicCode = algo.code;
            this.showCodeEditor = true;
            await this.algoStateStore.setAlgo(algo)
            // this mapping is taking time, maybe console.log, we will see
            //const backtests = algo['backtests']
            const backtestLength = algo['backtests'].length;
            if (backtestLength > 0) {
                console.time('m')
                //algo['backtests'] = backtests;
                console.log('selected algo: ', algo)
                this.selectedAlgo = { ...algo };
                console.log('selected algo: ', this.selectedAlgo)
                if (typeof this.selectedAlgo.backtests[backtestLength - 1].logs !== 'object') {
                    const temp = JSON.parse(this.selectedAlgo.backtests[backtestLength - 1].logs);
                    if (temp.length > 0 && temp.length > 100) {
                        this.backtestLogs = [...temp.slice(0, 100)];
                    } else {
                        this.backtestLogs = [...temp];
                    }
                } else {
                    const temp = this.selectedAlgo.backtests[backtestLength - 1].logs;
                    if (temp.length > 0 && temp.length > 100) {
                        this.backtestLogs = [...temp.slice(0, 100)];
                    } else {
                        this.backtestLogs = [...temp];
                    }
                }
                console.timeEnd('m')
            } else {
                algo['backtestList'] = [];
                this.backtestLogs = [];
            }
            this.showBacktestList = true;
            // backtest logs is causing delay
            this.showBacktestLogs = true;
            this.showCodeHistory = true;

        },
        async onAlgoSelection(item, selindex) {
            //console.log('selected algo: ', item)
            this.selectedDropdowns.algos = selindex;
            await this.algoStateStore.setLastAlgoPos(selindex);
            let algo = null;
            await new Promise((resolve) => {
                for (let i = 0; i < this.algos.length; i++) {
                    if (item.id == this.algos[i].id) {
                        algo = { ...this.algos[i] };
                        this.algoId = item.id;
                        break;
                    }
                }
                resolve(0)
            })
            // 
            algo ? this.selectAlgo(algo) : null;
        },

        handleAlgoAction(item) {
            switch (item.action) {
                case 'edit':
                    // Handle edit
                    console.log('Edit strategy');
                    break;
                case 'duplicate':
                    // Handle duplicate
                    console.log('Duplicate strategy');
                    break;
                case 'backtest':
                    // Handle backtest
                    console.log('Backtest strategy');
                    break;
                case 'delete':
                    // Handle delete
                    console.log('Delete strategy');
                    this.showDeleteAlgoDialog = true;
                    break;
            }
        },

        calculateOutput() {
            // Implement your token output calculation
            return (this.tradeAmount * 1000).toFixed(2);
        },
        calculateImpact() {
            // Implement your price impact calculation
            return '0.05';
        },
        setPeriodChart(period) {
            this.selectedPeriodChart = period;
        },
        setPeriodPx(period) {
            this.selectedPeriodPx = period;
        },
        setTradeView(period) {
            this.selectedTradeView = period;
        },
        shortenAddress(address) {
            return `${address.slice(0, 4)}...${address.slice(-4)}`;
        },
        formatNumber(num) {
            return new Intl.NumberFormat('en-US', {
                notation: 'compact',
                maximumFractionDigits: 2
            }).format(num);
        },
        formatTimeAgo(timestamp) {
            const minutes = Math.floor((Date.now() - timestamp) / 60000);
            return `${minutes}m ago`;
        },

    },
    async mounted() {
        // Fetch data for marketCapTokens and trades if needed
        await new Promise((resolve) => {
            setTimeout(async () => {
                await this.loadStrategies();
                resolve(0)
            }, 50)
        })
        console.log('this.algos: ', this.algos)

        this.GlobalDropdownHandler(
            this.$refs.COMMIT,
            this.$refs.closeCOMMIT,
            this.commitObject,
            "dropdownComponent",
            {
                outside: false,
                trigger: true,
            }
        );

        // console.log(' this.token ', this.token)

    }
};
</script>

<style scoped>
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0;
}



/* Add your theme classes here */
</style>