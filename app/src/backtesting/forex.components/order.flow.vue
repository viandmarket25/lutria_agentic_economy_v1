<template>
    <!-- border border-theme-layout -->
    <div class=" rounded-md select-none h-screen bg-theme-primary overflow-hidden">
        <!--  Main Container -->
        <div v-if="token" class=" mb-10   w-full  lg:max-w-[1640px] mx-auto p-0 ">
            <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
            <div class="  pt-0 px-0 w-full flex  gap-0 ">
                <!--  Pair info Column border  md:rounded-xl  lg:rounded-xl     border-l -->
                <div v-if="token"
                    class=" space-y-0 border-theme-lux rounded-md border-theme-lux   h-[calc(100vh-0.4rem)]   overflow-hidden  flex-grow border-theme-lux  overflow-hidden flex flex-col ">
                    <!-- Similar structure as New Tokens but with market cap specific metrics   
                        lg:border-none border-b border-theme-lux
                    -->
                    <!-- Your Position with Special Styling bg-layout border-b rounded-tl-md rounded-tr-lg  bg-columns border-b border-theme-lux -->

                    <div v-if="false"
                        class=" justify-between w-[400px] right-[90px] z-50 fixed top-2 
                         shadow text-[11px]  border-theme-layout rounded-lg px-2 py-[1px]  flex text-theme-primary items-center space-x-3">
                        <div class="  flex items-center space-x-2 ">

                        </div>
                        <div class="  flex items-center space-x-2 ">
                            <span class="flex items-center">
                            </span>
                            <span class="flex items-center">

                                <div class=" text-right flex items-center ">

                                    <BalanceIndicator />
                                    <div class=" ml-0.5 bg-divider  h-[16px] w-[1px]  mr-0.5 ">
                                    </div>
                                    <!--@click="showExportMenu = !showExportMenu" -->
                                    <DropdownChartLayouts :callback="(group, member, visibleMember) => {
                                        layout['selected'] = {
                                            group: group,
                                            member: member,
                                        }
                                        layout['visibleMember'] = visibleMember
                                        console.log(group, member, visibleMember)
                                    }" />

                                    <svg class=" mr-2 w-4 h-4 inline-flex text-purple-500 mt-0 "
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path
                                            d="M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.943c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.875-1.875V6.75h-1.5V4.875C11.25 3.839 10.41 3 9.375 3ZM11.25 12.75H3v6.75a2.25 2.25 0 0 0 2.25 2.25h6v-9ZM12.75 12.75v9h6.75a2.25 2.25 0 0 0 2.25-2.25v-6.75h-9Z" />
                                    </svg>
                                    <svg class=" ml-2 mr-2 w-4 h-4 inline-flex text-theme-tertiary mt-0 "
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z" />
                                        <path fill-rule="evenodd"
                                            d="M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 0 0 1.11-.71l.822-1.315a2.942 2.942 0 0 1 2.332-1.39ZM6.75 12.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Zm12-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                                            clip-rule="evenodd" />
                                    </svg>
                                </div>


                            </span>
                        </div>
                    </div>

                    <div
                        class="  bg-layout border-theme-lux  mx-[0px]  border-theme-lux  flex justify-between items-center mt-[0px] p-1 px-2  ">
                        <div class="flex items-center space-x-4">

                            <div>
                                <div class="flex items-center space-x-2 text-[10px]">
                                    <span class=" relative -left-1 bottom-0.5 w-[32px] h-[32px] inline-flex ">
                                        <img v-if="false" src="/src/assets/images/logo.png" />
                                        <span v-html="svgLogo.toString()"
                                            class=" text-theme-primary mt-0.5 text-[15px] ml-1 "></span>
                                    </span>
                                    <span class=" text-[12px] hidden lg:block md:block text-zinc-400">Safilara v0.1</span>
                                    <span class=" hidden lg:block md:block  text-zinc-500">•</span>
                                    <span class=" hidden lg:block md:block  text-zinc-400">Vaults</span>
                                </div>
                            </div>


                              <div class="flex  space-x-1 p-0.5 rounded-lg  max-w-[340px]">
                                <!-- <button @click="logsViewing = 'logs'"
                                    :class="logsViewing === 'logs' ? ' tab-active-bg-lux text-theme-primary font-semibold ' : 'text-theme-tertiary '"
                                    class="w-1/2 py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">
                                    Logs
                                </button> 

                                <button @click="logsViewing = 'aicoder'"
                                    :class="logsViewing === 'aicoder' ? ' tab-active-bg-lux text-theme-primary font-semibold  ' : 'text-theme-tertiary '"
                                    class=" py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">
                                    Aicoder
                                </button>
                                
                                -->
                                 <template v-for="tab in tabs" :key="tab.id">
                                    <button  @click="activeTab = tab.id"
                                        :class=" activeTab === tab.id ? ' tab-active-bg-lux text-theme-primary font-semibold  ' : 'text-theme-tertiary '"
                                        class=" py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">
                                       {{ tab.name }}
                                    </button>
                                 </template>
                           


                            </div>


                            <div v-if="false">
                                <div class="  flex items-center space-x-2">
                                    <DropdownMarkets :callback="(item, selindex) => {
                                        config.symbol = item.name
                                        selectedDropdowns.symbol = selindex

                                    }" :dropdown="{
                                        title: 'Symbol',
                                        selected: selectedDropdowns.symbol,
                                        useSearch: true,

                                        list: markets.map((item) => {
                                            return {
                                                ...item,
                                                icon: ``,
                                                name: item.symbol,

                                            }
                                        },

                                        ),
                                        note: 'Start typing to search 🐶'

                                    }" :note="'Start typing to search 🐶'" />

                                    <div class=" ml-2 bg-divider  h-[16px] w-[1px] ml-2 mr-0.5 ">
                                    </div>
                                    <DropdownTimeframes />


                                    <div v-if="false" class=" px-1 w-full flex justify-between items-center my-0 ">
                                        <!-- Period Navigation border border-theme-lux   tab-active-bg-lux bg-theme-secondary -->
                                        <div class="flex justify-between items-center overflow-hidden   ">
                                            <div class="flex space-x-[2px]">
                                                <button v-for="(period, index) in periodsChart" :key="index"
                                                    @click="setPeriodChart(period)"
                                                    class="  rounded-md px-1.5 lg:px-2 py-1 text-[12px] lg:text-[12.6px] "
                                                    :class="selectedPeriodChart === period ? ' border-theme-lux  bg-theme-tertiary font-medium text-theme-primary ' : ' text-theme-tertiary '">
                                                    {{ period }}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="false" class=" ml-2 bg-divider  h-[16px] w-[1px] mr-2 ">
                                    </div>


                                </div>
                                <div class="flex items-center space-x-2 text-[10px]">
                                    <span class=" hidden lg:block md:block text-zinc-500">6 Days</span>
                                    <span class=" hidden lg:block md:block  text-zinc-500">•</span>
                                    <span class=" hidden lg:block md:block  text-zinc-400">56% winrate</span>
                                </div>
                            </div>



                        </div>
                        <div class="text-right flex items-center ">

                            <BalanceIndicator :balance="0" />
                            <div class=" ml-1 bg-divider  h-[16px] w-[1px]  mr-0.5 ">
                            </div>
                            <!--@click="showExportMenu = !showExportMenu" -->
                            <DropdownChartLayouts :callback="(group, member, visibleMember) => {
                                layout['selected'] = {
                                    group: group,
                                    member: member,
                                }
                                layout['visibleMember'] = visibleMember
                                console.log(group, member, visibleMember)

                            }" />

                            <svg v-if="false" class=" mr-2 w-4 h-4 inline-flex text-purple-500 mt-0 "
                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path
                                    d="M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.943c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.875-1.875V6.75h-1.5V4.875C11.25 3.839 10.41 3 9.375 3ZM11.25 12.75H3v6.75a2.25 2.25 0 0 0 2.25 2.25h6v-9ZM12.75 12.75v9h6.75a2.25 2.25 0 0 0 2.25-2.25v-6.75h-9Z" />
                            </svg>

                            <svg v-if="false" class=" ml-2 mr-2 w-4 h-4 inline-flex text-theme-tertiary mt-0 "
                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z" />
                                <path fill-rule="evenodd"
                                    d="M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 0 0 1.11-.71l.822-1.315a2.942 2.942 0 0 1 2.332-1.39ZM6.75 12.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Zm12-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                                    clip-rule="evenodd" />
                            </svg>
                            <DropdownTraderProfile
                            :dropdown="{}"
                            />

                        </div>
                    </div>


                    <!----  Trading UI -->
                    <AllChartPanels v-if="activeTab === 'orderflow'" class=" h-screen" :layout="layout" />

                    <div v-if="activeTab === 'algos'" class="  w-full   lg:p-0 p-0 mt-0 ">
                        <Algos />
                        <DeployedAlgo v-if="false" />
                    </div>

                       <div v-if="activeTab === 'portfolio'" class="  w-full   lg:p-0 p-0 mt-0 ">
                        <Portfolio />
                    </div>
             
                    <div v-if="activeTab === 'backtest'" class="  w-full   lg:p-0 p-0 mt-0 ">
                        <Backtest />
                    </div>

                    <div v-if="activeTab === 'insights'" class="  w-full   lg:p-1 p-0 mt-0 ">
                        <Insights />
                    </div>

                    <div v-if="activeTab === 'vaults'" class="  w-full   lg:p-0 p-0 mt-0 ">
                        <Vaults />
                    </div>
                    



                    <RightOpen v-if="false" />
                </div>
            </div>
        </div>
    </div>
</template>

<script>

//import LYPOSITIONS from "@/backtesting/chart.panels/positions.vue"
import Vaults from "@/backtesting/pages/oracle.vue"
//import Vaults from "@/backtesting/pages/vaults.vue"
import Portfolio  from "@/backtesting/pages/portfolio.vue"
import DeployedAlgo from "@/backtesting/forex.components/algo.deployed.vue"
import Trade from "@/backtesting/forex.components/trade.vue"
import Backtest from "@/backtesting/forex.components/backtest.vue"
import Algos from "@/backtesting/pages/algos.vue"
import Insights from "@/backtesting/forex.components/insights.vue"

import DropdownTraderProfile from "@/backtesting/custom.components/dropdown.trader.profile.vue"

import SvgLogo from "@/backtesting/assets/images/logo-un.svg?raw"
import RightOpen from "@/backtesting/custom.components/right-open.vue"

import BalanceIndicator from "@/backtesting/chart.panels/micros/balance.indicator.vue"

import DropdownOrderflowIndicators from "@/backtesting/custom.components/dropdown.timeframes.vue"

import DropdownTimeframes from "@/backtesting/custom.components/dropdown.timeframes.vue"
import AllChartPanels from "@/backtesting/chart.panels/all.vue"
import DropdownChartLayouts from "@/backtesting/custom.components/dropdown.chart.layouts.vue"
import { marketSymbols } from "@/lib/data/markets"
import DropdownMarkets from "@/backtesting/custom.components/dropdown.markets.vue"
import Footprint from "@/backtesting/order.flow/footprint.vue"
import CodeEditor from "@/backtesting/forex.components/code-editor.vue"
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
import { useMintStore } from '@/stores/mint';
import Chart from "@/backtesting/order.flow/chart.vue"
import History from "@/backtesting/forex.components/history.vue"
import Copy from "@/backtesting/vstrat.components/copy.vue"
import Markets from "./markets.vue"
import OrderBook from "./order-book.vue"
import MarketDepth from "./market-depth.vue"
import MarketNews from "./market-news.vue"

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

        Vaults,
        Portfolio,
        Insights,
        DropdownTraderProfile ,

        DeployedAlgo,
        Trade,
        Algos,
        Backtest,


        DropdownOrderflowIndicators,
        RightOpen,
        BalanceIndicator,
        DropdownTimeframes,
        AllChartPanels,
        DropdownChartLayouts,
        DropdownMarkets,
        Footprint,
        MarketNews,
        MarketDepth,
        CodeEditor,
        BacktestsList,
        BacktestLogs,
        Accordion, AccordionContent, AccordionItem, AccordionTrigger,
        CRangePicker,
        ResizableHandle,
        ResizablePanel,
        ResizablePanelGroup,
        BacktestResult,
        Performance,
        Chart,
        Copy,
        History,
        Markets,
        OrderBook,

    },
    data() {
        return {
            activeTab: 'vaults', // backtest,  trade
            tabs: [
            

                      {
                    id: 'portfolio', name: 'Portfolio',
                    icon: `
          
        

<svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
</svg>

       
          `,
                    count: 0
                },

                    {
                    id: 'vaults', name: 'Vaults',
                    icon: `
          
        

<svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
</svg>

       
          `,
                    count: 0
                },
                


                {
                    id: 'backtest', name: 'Studio',
                    icon: `  <svg  class="  w-7 h-7 inline-flex " width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M7.54277 12.9218C7 14.4131 7 16.2754 7 20C7 23.7246 7 25.5869 7.54277 27.0782C8.45265 29.5781 10.4219 31.5473 12.9218 32.4572C14.4131 33 16.2754 33 20 33C23.7246 33 25.5869 33 27.0782 32.4572C29.5781 31.5473 31.5473 29.5781 32.4572 27.0782C33 25.5869 33 23.7246 33 20C33 16.2754 33 14.4131 32.4572 12.9218C31.5473 10.4219 29.5781 8.45265 27.0782 7.54277C25.5869 7 23.7246 7 20 7C16.2754 7 14.4131 7 12.9218 7.54277C10.4219 8.45265 8.45265 10.4219 7.54277 12.9218ZM22.3748 16.2353C22.3748 15.5531 22.8796 15 23.5023 15H26.8725C27.4952 15 28 15.5531 28 16.2353V19.8655C28 20.5478 27.4952 21.1008 26.8725 21.1008C26.2498 21.1008 25.745 20.5478 25.745 19.8655V19.1822L22.046 23.1666C21.6073 23.6392 20.9038 23.6392 20.4651 23.1666L17.8842 20.3865L13.9168 24.6469C13.4721 25.1245 12.7582 25.1166 12.3223 24.6294C11.8864 24.1422 11.8936 23.3601 12.3383 22.8825L17.0961 17.7733C17.5351 17.3019 18.2376 17.3025 18.6759 17.7746L21.2555 20.5534L24.1175 17.4706H23.5023C22.8796 17.4706 22.3748 16.9175 22.3748 16.2353Z" fill="currentColor"/>
</svg>  `,
                    count: 12
                },

              
                
                {
                  id: 'algos', name: 'Algos',
                  icon: `
                  
                   <svg class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M24 9.01477V12C24 13.1046 24.8954 14 26 14H28.9852C28.9313 13.559 28.7316 13.1459 28.4142 12.8284L25.1716 9.58579C24.8541 9.26836 24.441 9.06866 24 9.01477ZM9 14C9 10.134 12.134 7 16 7H23.7574C24.8182 7 25.8356 7.42143 26.5858 8.17157L29.8284 11.4142C30.5786 12.1644 31 13.1818 31 14.2426V26C31 29.866 27.866 33 24 33H16C12.134 33 9 29.866 9 26V14ZM14 21C13.4477 21 13 21.4477 13 22C13 22.5523 13.4477 23 14 23H25.5C26.0523 23 26.5 22.5523 26.5 22C26.5 21.4477 26.0523 21 25.5 21H14ZM13 18C13 17.4477 13.4477 17 14 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H14C13.4477 19 13 18.5523 13 18Z" fill="currentColor"/>
        </svg>
        
               
                  `,
                  count: 0
                },
                

//                 {
//                     id: 'insights', name: 'Insights',
//                     icon: `   <svg  class="  w-7 h-7 inline-flex " width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
// <path fill-rule="evenodd" clip-rule="evenodd" d="M20 7C12.8203 7 7 12.8203 7 20C7 27.1797 12.8203 33 20 33H28.6176C29.2464 33 29.7888 33 30.2325 32.957C30.7025 32.9114 31.1662 32.8103 31.5961 32.5402C31.9777 32.3004 32.3004 31.9777 32.5402 31.5961C32.8103 31.1662 32.9114 30.7025 32.957 30.2325C33 29.7888 33 29.2464 33 28.6176V20C33 12.8203 27.1797 7 20 7ZM13 18C13 17.4477 13.4477 17 14 17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H14C13.4477 19 13 18.5523 13 18ZM13 22C13 21.4477 13.4477 21 14 21H26C26.5523 21 27 21.4477 27 22C27 22.5523 26.5523 23 26 23H14C13.4477 23 13 22.5523 13 22Z" fill="currentColor"/>
// </svg>
//  `,
//                     count: 12
//                 },





                //  { id: 'pumps', name: 'My pumps', count: 12 },
                //  { id: 'traders', name: 'Traders', count: 12 },

            ],

            svgLogo: SvgLogo,
            layout: {
                visibleMember: '1_1',
            },
            selectedDropdowns: {
                symbol: 0,
                timeframe: 0,
                exchange: 0,
            },
            spacing: ' space-x-0 space-y-0  p-0 py-[1px] ',
            rounded: '  ',
            BACKTEST_CHART_DATA: [],
            timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
            markets: marketSymbols,
            symbols: ["BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD"],
            backtest: {},
            config: {
                symbol: "BTCUSD",
                timeframe: "M15",
                initialBalance: 1000,
                minimumVolume: 0.05,
                trendTradingEnabled: true,
                startDate: "2024-10-01T00:00:00",
                endDate: "2024-10-12T00:00:00",
                maxOpenTrades: 3,
                maxDrawdown: 60,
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
            tradeType: 'buy',
            logsViewing: 'logs',
            backtestViewing: 'backtesting',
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
            periodsChart: ["1m", "5m", "15m", "30m",], //   "1h", "4h", "12h", "1D"
            periods: ["1m", "5m", "1h", "6h", "24h"],
            tradeViews: ["Positions", "History", "Ai Insights"],
            sortBy: 'mcap',
            newTokens: [
                {
                    icon: 'https://example.com/icon1.png',
                    mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                    symbol: 'COINAI',
                    name: 'CoinArt',
                    marketCapSol: 27.958993476234856,
                    liquidity: 100000,
                    holders: 1500,
                    price: 1.23,
                    priceChange: 5,
                    signature: '',
                    initialBuy: 0,
                    solAmount: 0,
                    timestamp: 1738692756712
                },

            ],
            marketCapTokens: [], // Populate this with realistic data as needed
            trades: [], // Populate this with realistic data as needed
            mints: {},
            volume: 0.01,
            lotSizes: [0.01, 0.05, 0.1, 0.5, 1.0],
            stopLoss: null,
            takeProfit: null,
            orderType: 'market',
            spread: 1.2,
            searchMarket: '',
            selectedMarketType: 'all',
            marketTypes: ['all', 'forex', 'crypto', 'indices', 'commodities'],
            // markets: [
            //     { symbol: 'EUR/USD', type: 'forex', price: '1.0932', bid: '1.0930', ask: '1.0934', change: 0.12, spread: 2 },
            //     { symbol: 'GBP/USD', type: 'forex', price: '1.2645', bid: '1.2643', ask: '1.2647', change: -0.08, spread: 2 },
            //     { symbol: 'USD/JPY', type: 'forex', price: '148.12', bid: '148.10', ask: '148.14', change: 0.25, spread: 4 },
            //     { symbol: 'BTC/USD', type: 'crypto', price: '52145', bid: '52140', ask: '52150', change: 1.45, spread: 10 },
            //     { symbol: 'ETH/USD', type: 'crypto', price: '3245', bid: '3244', ask: '3246', change: 2.1, spread: 2 },
            //     { symbol: 'XAU/USD', type: 'commodities', price: '2024.50', bid: '2024.45', ask: '2024.55', change: -0.32, spread: 10 },
            //     { symbol: 'US30', type: 'indices', price: '38892', bid: '38890', ask: '38894', change: 0.75, spread: 4 },
            //     { symbol: 'NAS100', type: 'indices', price: '17892', bid: '17890', ask: '17894', change: 1.2, spread: 4 },
            // ],
            selectedChartLayout: 'single',
            chartLayouts: {
                'single': { name: 'Single Chart', layout: [[1]], imageUrl: '/layout-icons/single.png' },
                'two_vertical': { name: 'Two Vertical', layout: [[1], [1]], imageUrl: '/layout-icons/two_vertical.png' },
                'two_horizontal': { name: 'Two Horizontal', layout: [[1, 1]], imageUrl: '/layout-icons/two_horizontal.png' },
                'three_vertical': { name: 'Three Vertical', layout: [[1], [1], [1]], imageUrl: '/layout-icons/three_vertical.png' },
                'three_horizontal': { name: 'Three Horizontal', layout: [[1, 1, 1]], imageUrl: '/layout-icons/three_horizontal.png' },
                'three_grid': { name: 'Three Grid', layout: [[1, 1], [1]], imageUrl: '/layout-icons/three_grid.png' },
                'four_grid': { name: 'Four Grid', layout: [[1, 1], [1, 1]], imageUrl: '/layout-icons/four_grid.png' },
                'four_vertical': { name: 'Four Vertical', layout: [[1], [1], [1], [1]], imageUrl: '/layout-icons/four_vertical.png' },
                'four_horizontal': { name: 'Four Horizontal', layout: [[1, 1, 1, 1]], imageUrl: '/layout-icons/four_horizontal.png' },
                'five_grid': { name: 'Five Grid', layout: [[1, 1, 1], [1, 1]], imageUrl: '/layout-icons/five_grid.png' },
                'six_grid': { name: 'Six Grid', layout: [[1, 1, 1], [1, 1, 1]], imageUrl: '/layout-icons/six_grid.png' },
                'eight_grid': { name: 'Eight Grid', layout: [[1, 1, 1, 1], [1, 1, 1, 1]], imageUrl: '/layout-icons/eight_grid.png' },
                'nine_grid': { name: 'Nine Grid', layout: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], imageUrl: '/layout-icons/nine_grid.png' },
                'twelve_grid': { name: 'Twelve Grid', layout: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], imageUrl: '/layout-icons/twelve_grid.png' },
                'sixteen_grid': { name: 'Sixteen Grid', layout: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], imageUrl: '/layout-icons/sixteen_grid.png' },
            },
        };
    },
    computed: {
        filteredMarkets() {
            return this.markets.filter(market => {
                const matchesSearch = market.symbol.toLowerCase().includes(this.searchMarket.toLowerCase());
                const matchesType = this.selectedMarketType === 'all' || market.type === this.selectedMarketType;
                return matchesSearch && matchesType;
            });
        }
    },
    methods: {

        async prepareLiveChart() {
            //this.QSignal.subscribe('backtest_complete', async (data) => {
            this.resultAvailable = false;
            const go = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(0);
                }, 300);
            });
            // const trades = data.data.history;
            // // finalBalance
            // const config = data.data.config;
            // this.performance = {
            //     trades: data.data.history,
            //     balance: data.data.statement.finalBalance,
            //     initialBalance: data.data.statement.initialBalance,

            // }

            // this.resultAvailable = true;
            // this.result['statement'] = data.data.statement;
            // this.trades = trades.map((trade) => {
            //     const result = {
            //         ...trade,
            //         symbol: 'BTC/USDT',
            //         signature: '',
            //         type: trade.type == 'ORDER_TYPE_BUY' ? 'buy' : 'sell',
            //         price: 9,
            //         amount: trade.profit,
            //     }
            //     return result;
            // })
            this.resultAvailable = true;
            this.trades = []
            //console.log(this.trades, data, this.result)
            this.BACKTEST_CHART_DATA = {}
            this.BACKTEST_CHART_DATA['trades'] = this.trades;
            this.BACKTEST_CHART_DATA['data'] = [] //data.data;
            this.BACKTEST_CHART_DATA['candles'] = []
            // data.data.candles.map((candle) => {
            //     candle.time = candle.time / 1000;
            //     return candle;
            // })
            //console.log(this.trades, data, this.result)
            console.log('BACKTEST_CHART_DATA: ', this.BACKTEST_CHART_DATA)
            //})
        },

        formatMarketCap(value) {
            if (value >= 1_000_000_000) {
                return (value / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
            } else if (value >= 1_000_000) {
                return (value / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
            } else if (value >= 1_000) {
                return (value / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
            } else {
                return value.toString(); // Less than 1K, return as is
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

        calculateMargin() {
            // Implement margin calculation based on your broker's requirements
            return (this.volume * 1000).toFixed(2)
        },
        setChartLayout(value) {
            this.selectedChartLayout = value;
        },

    },
    async mounted() {
        // Fetch data for marketCapTokens and trades if needed
        this.mint = this.$route.params.mint
        // this.token = await this.mintStore.getTokenByMint( this.mint );
        const storedTokens = this.mintStore.tokens;
        for (let i = 0; i < storedTokens.length; i++) {
            this.newTokens.push(storedTokens[i])
        }
        this.emitter.on('date-updated', (data) => {
            console.log('date-updated', data)
            const d1 = new Date(data.startDate);
            this.config.startDate = d1.toISOString().split('.')[0] + 'Z';
            const d2 = new Date(data.endDate);
            this.config.endDate = d2.toISOString().split('.')[0] + 'Z';
        });

        // console.log(' this.token ', this.token)

        this.prepareLiveChart()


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