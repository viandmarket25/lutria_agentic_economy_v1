<template>
    <!-- h-[calc(100vh-9.3rem)] with header -->
    <div class="    h-[calc(100vh-5.1rem)] w-full relative ">

        <div class="  h-full flex flex-col   ">
            <div class="   h-12  flex flex-col  ">
                <div class=" px-2 h-24 flex flex-row items-center justify-between gap-3  ">
                    <button variant="outline" @click="$emit('open-mobile-nav')"
                        class=" lg:hidden mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                        <!-- text-[#db2777] -->
                        <svg class=" relative -top-[4px] w-8 h-8 text-ui-neutral-300 " width="40" height="40"
                            viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 15H32M8 20H24M15 25H25" stroke="currentColor" stroke-width="2.5"
                                stroke-linecap="round" />
                        </svg>
                    </button>

                    <div class="flex flex-wrap items-center gap-3">
                        <div class="text-right flex items-center space-x-1 text-theme-primary">
                            <div class=" h-[30px]   px-1 w-full    border-theme-layout transition-all duration-300 ">
                                <div
                                    class="  flex justify-between items-center w-full   border-theme-layout py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                                    <span
                                        class=" hover:text-neutral-300  cursor-pointer   mr-0  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                                        <div class="flex lg:mb-0.5 px-0">
                                            <div
                                                class="relative -bottom-[1px] h-[22px] flex items-center mr-2 border-theme-layout px-0 sm:px-0 px-0 lg:px-0">
                                                <div class="flex lg:flex lg:justify-between lg:items-center">
                                                    <div
                                                        class="text-right flex items-center space-x-1 text-theme-primary">
                                                        <span class=" flex bg-columns mr-1 border rounded-md  px-1">
                                                            <svg class=" relative -bottom-[0.8px] mr-1 w-4 h-4 text-theme-tertiary "
                                                                width="40" height="40" viewBox="0 0 40 40" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd"
                                                                    d="M26 17H33.9965C33.9999 17.4812 34 18.0115 34 18.6V21.4C34 21.4028 34 21.4055 34 21.4083C34 21.608 34.0004 21.8011 34.0008 21.9878C34.0015 22.348 34.0022 22.6845 34 23H26C24.3431 23 23 21.6569 23 20C23 18.3431 24.3431 17 26 17ZM27 19H26C25.4477 19 25 19.4477 25 20C25 20.5523 25.4477 21 26 21H27C27.5523 21 28 20.5523 28 20C28 19.4477 27.5523 19 27 19Z"
                                                                    fill="currentColor" />
                                                                <path fill-rule="evenodd" clip-rule="evenodd"
                                                                    d="M27.4222 8.08507C28.4846 8.17186 29.3717 8.35217 30.1779 8.76295C31.4951 9.43407 32.5659 10.5049 33.237 11.8221C33.6478 12.6283 33.8281 13.5154 33.9149 14.5778C33.9261 14.7141 33.9358 14.8548 33.9442 15H31.9965H26C23.2386 15 21 17.2386 21 20C21 22.7614 23.2386 25 26 25H31H32H33.9442C33.9358 25.1452 33.9261 25.2859 33.9149 25.4222C33.8281 26.4846 33.6478 27.3717 33.237 28.1779C32.5659 29.4951 31.4951 30.5659 30.1779 31.237C29.3717 31.6478 28.4846 31.8281 27.4222 31.9149C26.3809 32 25.087 32 23.4444 32H17.5731C15.914 32 14.3772 32 13.094 31.9161C11.8387 31.8341 10.6633 31.6657 9.82207 31.237C8.50493 30.5659 7.43407 29.4951 6.76295 28.1779C6.35217 27.3717 6.17186 26.4846 6.08507 25.4222C5.99999 24.3809 5.99999 23.087 6 21.4444V18.5556C5.99999 16.913 5.99999 15.6191 6.08507 14.5778C6.17186 13.5154 6.35217 12.6283 6.76295 11.8221C7.43407 10.5049 8.50493 9.43407 9.82207 8.76295C10.6633 8.33432 11.8387 8.16593 13.094 8.08388C14.3771 8 15.914 8 17.5731 8L23.4444 8C25.087 7.99999 26.3809 7.99999 27.4222 8.08507ZM12 13H18C18.5523 13 19 13.4477 19 14C19 14.5523 18.5523 15 18 15H12C11.4477 15 11 14.5523 11 14C11 13.4477 11.4477 13 12 13Z"
                                                                    fill="currentColor" />
                                                            </svg>
                                                            <span
                                                                class="flex text-[12px] lg:text-[12px] font-bold text-gray-800 dark:text-neutral-200">
                                                                {{ walletBalanceMajor }}
                                                                <span
                                                                    class="opacity-60 ml-0.5 inline-flex font-medium text-theme-tertiary">
                                                                    .{{ walletBalanceMinor }}
                                                                </span>
                                                            </span>

                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger as-child>
                            <button
                                class="h-[30px] w-[30px] inline-flex items-center justify-center rounded-lg border border-theme-layout bg-theme-secondary text-ui-neutral-300 hover:bg-theme-hover">
                                <Settings class="h-4 w-4" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end"
                            class="lg:px-1 bg-theme-secondary w-[200px] py-2 lg:rounded-box">
                            <DropdownMenuGroup>
                                <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                    View wallet
                                </DropdownMenuItem>
                                <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                    Export ledger
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                    Agent settings
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
            <!-- <div 
                class=" mt-2 px-2 fixed scrollbar-custom  overflow-y-scroll bg-tokens border rounded z-50  h-[720px] pb-4 overflow-hidden flex flex-col  ">
                <agentDetailPane class=" " />
            </div>  -->

            <!-- <div class="  z-10  py-6 px-3 border-t  flex-1 overflow-y-scroll flex flex-row  ">
                <div class="   z-10 scrollbar-custom py-6 px-3  flex-1 overflow-y-scroll flex flex-row  ">
                    <div class="   ">
                        <div class="  w-full lg:px-40 ">
                            <ConversationList :messages="effectiveMessages" @message-edit="onMessageEdit"
                                @suggestion-click="onSuggestionClick" />
                        </div>
                    </div>
                    <div class=" fixed right-10 top-20 z-50 h-[500px] lg:w-[400px] border bg-theme-tertiary rounded-2xl  ">
                        <div
                            class="  my-0 flex justify-end mx-auto w-full max-w-screen  lg:rounded md:rounded-none lg:border-0 ">
                        </div>
                        <div class="  w-full lg:px-40 ">

                        </div>
                    </div>
                </div>
            </div> -->

            <div 
                class="  z-10 scrollbar-custom py-6 px-3 border-t  flex-1 overflow-y-scroll flex flex-col  ">
                <div class="   ">
                    <div
                        class="  my-0 flex justify-end mx-auto w-full max-w-screen  lg:rounded md:rounded-none lg:border-0 ">
                    </div>
                    <div class="  w-full lg:px-40 ">
                        <!-- <MarketChart />
                        <IntentBacktestTrades /> -->
                        <ConversationList :messages="effectiveMessages" @message-edit="onMessageEdit"
                            @suggestion-click="onSuggestionClick" />

                        <!-- <ChainOfThought />
                        <LLMOutput /> -->
                        <!-- <Analysis /> -->
                        <!-- <DecisionTreeLoop /> -->
                        <!-- <Research /> -->
                        <!-- <ResultFlow /> -->
                        <!-- <StreamViewer /> -->
                    </div>
                </div>
            </div>
            <div class=" lg:px-40 min-h-[6rem] pb-4 flex flex-col justify-end  ">
                <div class="  z-40 px-3">
                    <!-- Input border-1.5  -->
                    <div
                        class=" border pt-1 overflow-hidden rounded-[17px] bg-chat-input border-theme-layout flex flex-col border">
                        <textarea v-if="!dropping" ref="chatTextarea" v-model="chatInput" rows="1"
                            @input="autoResizeInput" @keydown.enter.exact.prevent="sendMessage" resizeable="false"
                            class=" border-theme-layout text-[12px] min-h-[42px] resize-none
                        p-1.5 px-3 pt-2
                         pb-2 block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="Drop hi, ₿..."></textarea>
                        <!-- Toolbar -->
                        <div class="  pt-0.5 bg-chat-input border-theme-layout mt-2 px-2 pb-2 rounded-b-lg bg-layer">
                            <div v-if="editingMessageId"
                                class="mb-1 flex items-center justify-between text-[10px] text-ui-neutral-400">
                                <span>Editing message</span>
                                <button @click="cancelEdit"
                                    class="text-[10px] px-2 py-0.5 border border-theme-layout rounded hover:bg-theme-hover">Cancel</button>
                            </div>
                            <div class="flex flex-wrap justify-between items-center gap-2">
                                <!-- Button Group -->
                                <div class="flex items-center">

                                    <button variant="outline"
                                        class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                                        <!-- text-[#db2777] -->
                                        <svg class="shrink-0 w-5 h-5 " xmlns="http://www.w3.org/2000/svg" fill="none"
                                            viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="M12 4.5v15m7.5-7.5h-15" />
                                        </svg>
                                    </button>
                                    <button @click="startDrop()" :class="dropping ? 'border' : ''"
                                        class=" mr-1 h-[30px] border-theme-layout  bg-theme-tertiary text-theme-primary font-semibold  px-1 py-1 text-[12px] font-medium rounded-md transition-all duration-200">
                                        <!-- text-[#db2777] -->
                                        <svg :class="dropping ? ' text-red-400 ' : ' text-theme-tertiary opacity-60 '"
                                            class=" w-6 h-6 inline-flex" width="40" height="40" viewBox="0 0 40 40"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                                fill="currentColor" />
                                        </svg>
                                    </button>
                                    <button
                                        class=" h-[30px] rounded-md   border-theme-layout bg-theme-tertiary w-[70px]  px-2 py-2 text-[10.4px] font-medium  text-theme-secondary bg-columns  border-theme-lux hover:bg-theme-secondary  transition-colors">
                                        GPT4.5
                                    </button>
                                </div>
                                <!-- End Button Group -->

                                <!-- Button Group -->
                                <div class="flex items-center gap-x-1">
                                    <button variant="outline"
                                        class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                                        <!-- text-[#db2777] -->
                                        <svg class="shrink-0 w-5 h-5 " width="18" height="26" viewBox="0 0 18 26"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M1.92075 13.5692C1.70495 13.0609 1.11788 12.8237 0.609505 13.0395C0.10113 13.2553 -0.136043 13.8424 0.0797645 14.3508L1.92075 13.5692ZM17.9208 14.3508C18.1366 13.8424 17.8994 13.2553 17.391 13.0395C16.8826 12.8237 16.2956 13.0609 16.0798 13.5692L17.9208 14.3508ZM8.00026 25C8.00026 25.5523 8.44797 26 9.00026 26C9.55254 26 10.0003 25.5523 10.0003 25H8.00026ZM12.823 5.8V10.6H14.823V5.8H12.823ZM5.17755 10.6V5.8H3.17755V10.6H5.17755ZM9.00026 14.4C6.88458 14.4 5.17755 12.6942 5.17755 10.6H3.17755C3.17755 13.8077 5.78892 16.4 9.00026 16.4V14.4ZM12.823 10.6C12.823 12.6942 11.1159 14.4 9.00026 14.4V16.4C12.2116 16.4 14.823 13.8077 14.823 10.6H12.823ZM9.00026 2C11.1159 2 12.823 3.70576 12.823 5.8H14.823C14.823 2.5923 12.2116 0 9.00026 0V2ZM9.00026 0C5.78892 0 3.17755 2.5923 3.17755 5.8H5.17755C5.17755 3.70576 6.88458 2 9.00026 2V0ZM9.00026 18.24C5.81651 18.24 3.08575 16.3136 1.92075 13.5692L0.0797645 14.3508C1.54896 17.8117 4.99016 20.24 9.00026 20.24V18.24ZM16.0798 13.5692C14.9148 16.3136 12.184 18.24 9.00026 18.24V20.24C13.0104 20.24 16.4516 17.8117 17.9208 14.3508L16.0798 13.5692ZM8.00026 19.24V25H10.0003V19.24H8.00026Z"
                                                fill="currentColor" />
                                        </svg>
                                    </button>
                                    <!-- End Mic Button -->

                                    <!-- Send Button -->
                                    <button type="button" @click="sendMessage" :disabled="!chatInput.trim()"
                                        :class="!chatInput.trim()
                                            ? 'opacity-40 cursor-not-allowed border-theme-layout text-ui-neutral-500'
                                            : 'border-primary-line text-pink-500 hover:bg-primary-hover focus:z-10 focus:outline-hidden focus:bg-primary-focus'"
                                        class=" mr-2 inline-flex shrink-0 justify-center items-center size-8 rounded-md bg-ui-neutral-900 border">
                                        <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" fill="none"
                                            viewBox="0 0 24 24" stroke-width="3.5" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                                        </svg>
                                    </button>
                                    <!-- End Send Button -->
                                </div>
                                <!-- End Button Group -->
                            </div>
                        </div>
                        <!-- End Toolbar -->
                    </div>
                    <!-- End Input -->
                </div>
            </div>

        </div>
    </div>

</template>

<script>


import agentDetailPane from "./agent.detail.pane.vue";
import MarketChart from "../llm-components/MarketChart.vue";
import tokens from "@/data/tokens";
import IntentBacktestTrades from '../llm-components/IntentBacktestTrades.vue';
import agentCurveSnapshot from './agent.curve.snapshot.vue';
import DecisionTreeLoop from '../llm-components/DecisionTreeLoop.vue';
import ChainOfThought from '../llm-components/ChainOfThought.vue';
import Analysis from '../llm-components/Analysis.vue';
import ConversationList from '../llm-components/ConversationList.vue';
import LLMOutput from '../llm-components/LLMOutput.vue';
import Research from '../llm-components/Research.vue';
import ResultFlow from '../llm-components/ResultFlow.vue';
import StreamViewer from '../llm-components/StreamViewer.vue';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Settings } from 'lucide-vue-next'

/*

   <ResizablePanel :default-size="0">
                    <div class="h-[0px]">

                        <!---- chart -->
                    </div>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel :default-size="20">
                    <div class="">
                        <!-- backtestLogs.slice(0, 200) -->
                        <logsReader :logs="[]" theme="dark" />
                    </div>
                </ResizablePanel>

                */
import backtest from '@/backtesting/forex.components/backtest.vue';
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable'

import logsReader from '../agent.intent.tools/logs-reader.vue';
import codeEditor from '../agent.intent.tools/code-editor.vue';

export default {
    name: "CreateW",
    props: {
        vaults: {
            type: Array,
            default: () => []
        },
        messages: {
            type: Array,
            default: null
        },
        agentId: {
            type: [Number, String],
            default: null
        }
    },
    components: {

        agentDetailPane,
        MarketChart,
        IntentBacktestTrades,
        agentCurveSnapshot,
        ///
        ChainOfThought,
        ConversationList,
        DecisionTreeLoop,
        LLMOutput,
        Research,
        Analysis,
        ResultFlow,
        StreamViewer,
        DropdownMenu,
        DropdownMenuContent,
        DropdownMenuGroup,
        DropdownMenuItem,
        DropdownMenuSeparator,
        DropdownMenuTrigger,
        Settings,


        ///
        backtest,
        ///
        ResizableHandle,
        ResizablePanel,
        ResizablePanelGroup,
        logsReader,
        codeEditor,
    },
    data() {
        return {
            tokens: tokens,
            chatInput: '',
            editingMessageId: null,
            walletBalanceMajor: '7,890',
            walletBalanceMinor: '03',
            walletDelta: 1.84,
            conversationMessages: [
                {
                    id: 'u1',
                    role: 'user',
                    roleShort: 'U',
                    time: '09:12',
                    context: 'strategy intent',
                    type: 'text',
                    text: 'I want a cautious swing entry on SOL. Keep risk low and confirm before executing.',
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'a0',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:12',
                    context: 'acknowledgement',
                    type: 'text',
                    text: 'Understood. I will keep risk low and request confirmation before any execution.',
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },

            ],
            config: {
                symbol: "XAUUSD",
                timeframe: "M15",
                initialBalance: 100,
                minimumVolume: 98.02,
                trendTradingEnabled: true,
                defaultDates: {
                    startDate: "2024-01-03T00:00:00",
                    endDate: "2025-04-28T00:00:00",
                },
                startDate: "2024-01-03T00:00:00",
                endDate: "2025-04-28T00:00:00",
                maxOpenTrades: 1,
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
            dynamicCode: `
              


class TStrategy extends DefaultTStrategy {
    constructor(Client, config) {
        super(Client, config);
    }


    // limit orders
    OnOrderBook = (order) => {

    }

    OnTick = (price) => {
        if (!this.state.initialized) return null;
        this.state.ohlcv.push(price);
        let data = [...this.state.ohlcv];
        data = data.map((datum) => {
            return {
                ...datum,
                timestamp: datum.time
            }
        })

        //console.log(data)

        return null;

    }



    calculateTakeProfit = (type, price, symbol, pips) => {
        // gold
        const value = Number((pips * 100 * 0.01).toFixed(5));
        const tp = type === 'BUY' ?
            Number((price + value).toFixed(5)) :
            Number((price - value).toFixed(5));
        return tp;
    };

    calculateStopLoss = (type, price, symbol, pips) => {
        // gold
        const value = Number((pips * 100 * 0.01).toFixed(5));
        const sl =
            type === 'BUY'
                ? Number((price - value).toFixed(5))
                : Number((price + value).toFixed(5));
        return sl;
    };


}




  

      
      
      
      
      
      `,
            nodes: [],
            connections: [],
            marketDataNodes: [
                { id: 'marketData1', name: 'Price Data', type: 'priceData', inputs: [], outputs: [{ id: 'out1', name: 'Price' }] },
                { id: 'marketData2', name: 'Volume Data', type: 'volumeData', inputs: [], outputs: [{ id: 'out1', name: 'Volume' }] },
                { id: 'marketData3', name: 'Order Book', type: 'orderBook', inputs: [], outputs: [{ id: 'out1', name: 'Depth' }] }
            ],
            conditionNodes: [
                { id: 'condition1', name: 'Price Change', type: 'priceChange', inputs: [{ id: 'in1', name: 'Price' }], outputs: [{ id: 'out1', name: 'True' }, { id: 'out2', name: 'False' }], params: { asset: 'SOL', threshold: 4, direction: 'above' } },
                { id: 'condition2', name: 'Volume Spike', type: 'volumeSpike', inputs: [{ id: 'in1', name: 'Volume' }], outputs: [{ id: 'out1', name: 'True' }, { id: 'out2', name: 'False' }], params: { threshold: 200 } },
                { id: 'condition3', name: 'Time-Based', type: 'timeBased', inputs: [], outputs: [{ id: 'out1', name: 'Trigger' }], params: { interval: '1h' } }
            ],
            actionNodes: [
                { id: 'action1', name: 'Buy', type: 'buy', inputs: [{ id: 'in1', name: 'Trigger' }], outputs: [], params: { asset: 'SOL', amount: 100 } },
                { id: 'action2', name: 'Sell', type: 'sell', inputs: [{ id: 'in1', name: 'Trigger' }], outputs: [], params: { asset: 'SOL', amount: 100 } },
                { id: 'action3', name: 'Place Limit Order', type: 'limitOrder', inputs: [{ id: 'in1', name: 'Trigger' }], outputs: [], params: { asset: 'SOL', price: 100, amount: 100, side: 'buy' } }
            ],
            draggedNode: null,
            draggingConnection: null,
            selectedNode: null,
            offsetX: 0,
            offsetY: 0
        };
    },
    computed: {
        effectiveMessages() {
            return this.messages && Array.isArray(this.messages) ? this.messages : this.conversationMessages
        }
    },
    mounted() {
        this.$nextTick(() => this.autoResizeInput())
    },
    methods: {
        autoResizeInput() {
            const textarea = this.$refs.chatTextarea
            if (!textarea) return
            textarea.style.height = 'auto'
            const maxHeight = 160
            const next = Math.min(textarea.scrollHeight, maxHeight)
            textarea.style.height = `${next}px`
            textarea.style.overflowY = textarea.scrollHeight > maxHeight ? 'auto' : 'hidden'
        },
        cancelEdit() {
            this.editingMessageId = null
            this.chatInput = ''
        },
        clearEditing() {
            this.editingMessageId = null
        },
        formatTime() {
            return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        normalizeAgentPayload(payload) {
            if (!payload) {
                return { main: 'No response from agent.', comment: '', suggestion: '', options: [] }
            }
            if (typeof payload === 'string') {
                const trimmed = payload.trim()
                if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
                    try {
                        const parsed = JSON.parse(trimmed)
                        return this.normalizeAgentPayload(parsed)
                    } catch (error) {
                        return { main: payload, comment: '', suggestion: '', options: [] }
                    }
                }
                return { main: payload, comment: '', suggestion: '', options: [] }
            }
            const main = payload.main || payload.text || ''
            const comment = payload.comment || ''
            const suggestion = payload.suggestion || ''
            const options = Array.isArray(payload.options) ? payload.options : []
            if (main || comment || suggestion || options.length) {
                return { main, comment, suggestion, options }
            }
            if (payload.message || payload.type || payload.next_steps) {
                const nextSteps = Array.isArray(payload.next_steps)
                    ? payload.next_steps.map((item) => item.label || item.action || String(item)).filter(Boolean)
                    : []
                return {
                    main: payload.message || '',
                    comment: '',
                    suggestion: '',
                    options: nextSteps
                }
            }
            const legacy = []
            if (Array.isArray(payload.comments) && payload.comments.length) {
                legacy.push(payload.comments.join(' '))
            }
            if (payload.data && typeof payload.data === 'object') {
                if (typeof payload.data.question === 'string') legacy.push(payload.data.question)
                if (typeof payload.data.greeting === 'string') legacy.push(payload.data.greeting)
            }
            if (!legacy.length) {
                try {
                    return { main: JSON.stringify(payload), comment: '', suggestion: '', options: [] }
                } catch (error) {
                    return { main: 'Received response (unparseable).', comment: '', suggestion: '', options: [] }
                }
            }
            return { main: legacy.join(' '), comment: '', suggestion: '', options: [] }
        },
        sendMessage() {
            const text = this.chatInput.trim()
            if (!text) return
            if (this.messages && Array.isArray(this.messages)) {
                if (this.editingMessageId) {
                    this.$emit('edit', { id: this.editingMessageId, text })
                    this.editingMessageId = null
                } else {
                    this.$emit('send', { text })
                }
                this.chatInput = ''
                this.$nextTick(() => this.autoResizeInput())
                return
            }

            if (this.editingMessageId) {
                const target = this.conversationMessages.find((m) => m.id === this.editingMessageId)
                if (target) {
                    target.text = text
                    target.edited = true
                    this.conversationMessages = [...this.conversationMessages]
                }
                this.editingMessageId = null
                this.chatInput = ''
                this.$nextTick(() => this.autoResizeInput())
                return
            }

            const time = this.formatTime()
            const userMessage = {
                id: `u-${Date.now()}`,
                role: 'user',
                roleShort: 'U',
                time,
                context: 'user message',
                type: 'text',
                text
            }
            this.conversationMessages.push(userMessage)
            if (this.emitter) this.emitter.emit('chat:add', userMessage)
            this.chatInput = ''
            this.$nextTick(() => this.autoResizeInput())

            const thinkingId = `t-${Date.now()}`
            const thinking = {
                id: thinkingId,
                role: 'agent',
                roleShort: 'A',
                time,
                context: 'thinking',
                type: 'thinking',
                text: 'Thinking...'
            }
            this.conversationMessages.push(thinking)
            if (this.emitter) this.emitter.emit('chat:add', thinking)

            if (!this.QSignal) {
                this.conversationMessages = this.conversationMessages.filter(m => m.id !== thinkingId)
                const errorMessage = {
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time: this.formatTime(),
                    context: 'error',
                    type: 'text',
                    text: 'QSignal not available. Please refresh and try again.'
                }
                this.conversationMessages.push(errorMessage)
                if (this.emitter) this.emitter.emit('chat:add', errorMessage)
                return
            }

            const requestId = `req-${Date.now()}`
            const normalizePayload = (message) => {
                let payload = message?.data ?? {}
                if (typeof payload === 'string') {
                    try {
                        payload = JSON.parse(payload)
                    } catch (error) {
                        payload = {}
                    }
                }
                return payload
            }
            const timeoutId = setTimeout(() => {
                this.conversationMessages = this.conversationMessages.filter(m => m.id !== thinkingId)
                const errorMessage = {
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time: this.formatTime(),
                    context: 'error',
                    type: 'text',
                    text: 'No response from server. Please try again.'
                }
                this.conversationMessages.push(errorMessage)
                if (this.emitter) this.emitter.emit('chat:add', errorMessage)
                if (unsubscribe) unsubscribe()
            }, 20000)
            const unsubscribe = this.QSignal.subscribe('agentic/ask', (message) => {
                const payload = normalizePayload(message)
                if (payload.requestId && payload.requestId !== requestId) return
                clearTimeout(timeoutId)
                if (unsubscribe) unsubscribe()

                this.conversationMessages = this.conversationMessages.filter(m => m.id !== thinkingId)
                if (!payload.ok) {
                    const errorMessage = {
                        id: `a-${Date.now()}`,
                        role: 'agent',
                        roleShort: 'A',
                        time: this.formatTime(),
                        context: 'error',
                        type: 'text',
                        text: payload.error || 'Agent error.'
                    }
                    this.conversationMessages.push(errorMessage)
                    if (this.emitter) this.emitter.emit('chat:add', errorMessage)
                    return
                }

                const normalized = this.normalizeAgentPayload(payload.response)
                const responseText = normalized.main || ''
                const responseId = `a-${Date.now()}`
                const responseMessage = {
                    id: responseId,
                    role: 'agent',
                    roleShort: 'A',
                    time: this.formatTime(),
                    context: 'response',
                    type: 'text',
                    text: '',
                    main: '',
                    comment: normalized.comment,
                    suggestion: normalized.suggestion,
                    options: normalized.options,
                    streaming: true
                }
                this.conversationMessages.push(responseMessage)
                if (this.emitter) this.emitter.emit('chat:add', responseMessage)

                const responseIndex = this.conversationMessages.length - 1
                const tokens = responseText.split(' ')
                let index = 0
                let currentText = ''
                const streamTimer = setInterval(() => {
                    if (index >= tokens.length) {
                        clearInterval(streamTimer)
                        this.conversationMessages[responseIndex].streaming = false
                        this.conversationMessages[responseIndex].main = currentText
                        this.conversationMessages = [...this.conversationMessages]
                        if (this.emitter) this.emitter.emit('chat:update', { id: responseId, text: currentText, streaming: false })
                        return
                    }
                    currentText += (index === 0 ? '' : ' ') + tokens[index]
                    this.conversationMessages[responseIndex].text = currentText
                    this.conversationMessages[responseIndex].main = currentText
                    this.conversationMessages = [...this.conversationMessages]
                    if (this.emitter) this.emitter.emit('chat:update', { id: responseId, text: currentText, streaming: true })
                    index += 1
                }, 80)
            })

            const agentId = Number(this.agentId)
            if (!Number.isFinite(agentId) || agentId <= 0) {
                this.conversationMessages = this.conversationMessages.filter(m => m.id !== thinkingId)
                const errorMessage = {
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time: this.formatTime(),
                    context: 'error',
                    type: 'text',
                    text: 'Missing agent id. Please select an agent and try again.'
                }
                this.conversationMessages.push(errorMessage)
                if (this.emitter) this.emitter.emit('chat:add', errorMessage)
                return
            }

            this.QSignal.publish({
                topic: 'agentic/ask',
                data: {
                    agentId,
                    agent_id: agentId,
                    prompt: text,
                    text,
                    requestId,
                    request_id: requestId,
                    context: {
                        agentId,
                        agent_id: agentId
                    }
                }
            })
        },
        onMessageEdit({ id, text }) {
            this.chatInput = text || ''
            this.editingMessageId = id || null
            this.$nextTick(() => {
                const textarea = this.$el.querySelector('textarea')
                if (textarea) textarea.focus()
                this.autoResizeInput()
            })
        },
        onSuggestionClick(text) {
            const value = String(text || '').trim()
            if (!value) return
            this.chatInput = value
            this.$nextTick(() => {
                this.autoResizeInput()
                this.sendMessage()
            })
        },
        onDragStart(event, node) {
            this.draggedNode = JSON.parse(JSON.stringify(node));
            this.draggedNode.id = Date.now().toString();
        },
        onDrop(event) {
            if (this.draggedNode) {
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                const x = event.clientX - canvasRect.left;
                const y = event.clientY - canvasRect.top;

                this.draggedNode.x = x;
                this.draggedNode.y = y;
                this.nodes.push(this.draggedNode);
                this.draggedNode = null;
            }
        },
        onNodeMouseDown(event, node) {
            event.stopPropagation();
            this.selectedNode = node;
            this.offsetX = event.clientX - node.x;
            this.offsetY = event.clientY - node.y;

            document.addEventListener('mousemove', this.onMouseMove);
            document.addEventListener('mouseup', this.onMouseUp);
        },
        onMouseMove(event) {
            if (this.selectedNode) {
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                this.selectedNode.x = event.clientX - canvasRect.left - this.offsetX;
                this.selectedNode.y = event.clientY - canvasRect.top - this.offsetY;
                this.updateConnections();
            }
        },
        onMouseUp() {
            this.selectedNode = null;
            document.removeEventListener('mousemove', this.onMouseMove);
            document.removeEventListener('mouseup', this.onMouseUp);
        },
        onPortMouseDown(event, portType, nodeId, portId) {
            event.stopPropagation();
            this.draggingConnection = {
                startNodeId: nodeId,
                startPortId: portId,
                startPortType: portType,
                path: ''
            };

            document.addEventListener('mousemove', this.onConnectionMouseMove);
            document.addEventListener('mouseup', this.onConnectionMouseUp);
        },
        onConnectionMouseMove(event) {
            if (this.draggingConnection) {
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                const x = event.clientX - canvasRect.left;
                const y = event.clientY - canvasRect.top;

                const startNode = this.nodes.find(n => n.id === this.draggingConnection.startNodeId);
                if (startNode) {
                    const startX = startNode.x + (this.draggingConnection.startPortType === 'output' ? 180 : 0);
                    const startY = startNode.y + 50;
                    this.draggingConnection.path = `M ${startX} ${startY} L ${x} ${y}`;
                }
            }
        },
        onConnectionMouseUp(event) {
            if (this.draggingConnection) {
                // Check if we're dropping on a port
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                const x = event.clientX - canvasRect.left;
                const y = event.clientY - canvasRect.top;

                // Find the target node and port
                for (const node of this.nodes) {
                    const nodeRect = {
                        left: node.x,
                        top: node.y,
                        right: node.x + 180,
                        bottom: node.y + 200
                    };

                    if (x >= nodeRect.left && x <= nodeRect.right && y >= nodeRect.top && y <= nodeRect.bottom) {
                        // Check if it's a valid port
                        const targetPortType = this.draggingConnection.startPortType === 'output' ? 'input' : 'output';
                        const ports = targetPortType === 'input' ? node.inputs : node.outputs;

                        // Simple port detection (assuming ports are at fixed positions)
                        for (const port of ports) {
                            let portX, portY;
                            if (targetPortType === 'input') {
                                portX = node.x + 10;
                                portY = node.y + 30 + ports.indexOf(port) * 20;
                            } else {
                                portX = node.x + 170;
                                portY = node.y + 30 + ports.indexOf(port) * 20;
                            }

                            if (Math.abs(x - portX) < 10 && Math.abs(y - portY) < 10) {
                                // Create connection
                                this.connections.push({
                                    id: Date.now().toString(),
                                    startNodeId: this.draggingConnection.startNodeId,
                                    startPortId: this.draggingConnection.startPortId,
                                    endNodeId: node.id,
                                    endPortId: port.id,
                                    path: this.generateConnectionPath(
                                        this.draggingConnection.startNodeId,
                                        this.draggingConnection.startPortId,
                                        node.id,
                                        port.id
                                    )
                                });
                                break;
                            }
                        }
                        break;
                    }
                }

                this.draggingConnection = null;
                document.removeEventListener('mousemove', this.onConnectionMouseMove);
                document.removeEventListener('mouseup', this.onConnectionMouseUp);
            }
        },
        generateConnectionPath(startNodeId, startPortId, endNodeId, endPortId) {
            const startNode = this.nodes.find(n => n.id === startNodeId);
            const endNode = this.nodes.find(n => n.id === endNodeId);

            if (!startNode || !endNode) return '';

            const startX = startNode.x + 180; // Output ports on right
            const startY = startNode.y + 30 + startNode.outputs.findIndex(p => p.id === startPortId) * 20;

            const endX = endNode.x; // Input ports on left
            const endY = endNode.y + 30 + endNode.inputs.findIndex(p => p.id === endPortId) * 20;

            // Simple straight line for now
            return `M ${startX} ${startY} L ${endX} ${endY}`;
        },
        updateConnections() {
            for (const connection of this.connections) {
                connection.path = this.generateConnectionPath(
                    connection.startNodeId,
                    connection.startPortId,
                    connection.endNodeId,
                    connection.endPortId
                );
            }
        },
        removeNode(nodeId) {
            // Remove node
            this.nodes = this.nodes.filter(n => n.id !== nodeId);
            // Remove associated connections
            this.connections = this.connections.filter(c =>
                c.startNodeId !== nodeId && c.endNodeId !== nodeId
            );
        },
        saveWorkflow() {
            // Save workflow to local storage or backend
            const workflow = {
                nodes: this.nodes,
                connections: this.connections,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('tradingWorkflow', JSON.stringify(workflow));
            alert('Workflow saved successfully!');
        },
        deployWorkflow() {
            // Validate workflow
            if (!this.validateWorkflow()) {
                alert('Workflow validation failed. Please check your connections.');
                return;
            }

            // Process workflow into executable format
            const executableWorkflow = this.processWorkflow();

            // Deploy to trading system
            console.log('Deploying workflow:', executableWorkflow);
            alert('Workflow deployed successfully!');
        },
        validateWorkflow() {
            // Basic validation: ensure all nodes have necessary connections
            for (const node of this.nodes) {
                // Check if action nodes have inputs
                if (node.type === 'buy' || node.type === 'sell' || node.type === 'limitOrder') {
                    const hasInput = this.connections.some(c => c.endNodeId === node.id);
                    if (!hasInput) {
                        return false;
                    }
                }

                // Check if condition nodes have inputs
                if (node.type === 'priceChange' || node.type === 'volumeSpike') {
                    const hasInput = this.connections.some(c => c.endNodeId === node.id);
                    if (!hasInput) {
                        return false;
                    }
                }
            }
            return true;
        },
        processWorkflow() {
            // Convert workflow to executable format
            const workflowSteps = [];

            // Create a map of nodes by ID for easy access
            const nodeMap = {};
            this.nodes.forEach(node => {
                nodeMap[node.id] = node;
            });

            // Process connections to build execution flow
            this.connections.forEach(connection => {
                const startNode = nodeMap[connection.startNodeId];
                const endNode = nodeMap[connection.endNodeId];

                if (startNode && endNode) {
                    workflowSteps.push({
                        from: {
                            id: startNode.id,
                            type: startNode.type,
                            params: startNode.params
                        },
                        to: {
                            id: endNode.id,
                            type: endNode.type,
                            params: endNode.params
                        }
                    });
                }
            });

            return workflowSteps;
        }
    }
};
</script>

<style>
/* Custom scrollbar for the form */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    background: #555;
    border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
    background: #777;
}

/* Fade in animation */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Blob animation */
@keyframes blob {
    0% {
        transform: translate(0px, 0px) scale(1);
    }

    33% {
        transform: translate(30px, -50px) scale(1.1);
    }

    66% {
        transform: translate(-20px, 20px) scale(0.9);
    }

    100% {
        transform: translate(0px, 0px) scale(1);
    }
}

.animate-blob {
    animation: blob 7s infinite;
}

.animation-delay-2000 {
    animation-delay: 2s;
}

.animation-delay-4000 {
    animation-delay: 4s;
}

.animate-fadeIn {
    animation: fadeIn 0.3s ease-out forwards;
}

/* Canvas styles */
.canvas {
    background-color: #111827;
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 20px 20px;
}
</style>
