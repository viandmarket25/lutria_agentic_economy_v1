<template>
    <div class=" select-none h-screen bg-theme-primary overflow-hidden">
        <!-- Main Container -->
        <div v-if="token" class="  w-full lg:max-w-[1640px] mx-auto p-0 ">
            <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
            <div class="  pt-0 px-0 w-full flex  gap-1 ">

                <div :class="` `"
                    class="  h-[calc(100vh-0.5rem)]  md:rounded-xl  lg:rounded-lg overflow-hidden w-[150px] flex-grow border-theme-lux  bg-layout  overflow-hidden flex flex-col">
                    <MarketNews />
                </div>
                <MarketDepth v-if="false" />
             
            </div>
        </div>
    </div>
</template>

<script>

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
import Chart from "@/backtesting/forex.components/chart.trade.vue"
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
        MarketNews,
        MarketDepth,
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
        Markets,
        OrderBook,

    },
    data() {
        return {

            BACKTEST_CHART_DATA: [],
            timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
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
            periodsChart: ["1s", "15s", "1m", "5m", "15m", "30m", "1h", "4h", "12h", "1D"],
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
            markets: [
                { symbol: 'EUR/USD', type: 'forex', price: '1.0932', bid: '1.0930', ask: '1.0934', change: 0.12, spread: 2 },
                { symbol: 'GBP/USD', type: 'forex', price: '1.2645', bid: '1.2643', ask: '1.2647', change: -0.08, spread: 2 },
                { symbol: 'USD/JPY', type: 'forex', price: '148.12', bid: '148.10', ask: '148.14', change: 0.25, spread: 4 },
                { symbol: 'BTC/USD', type: 'crypto', price: '52145', bid: '52140', ask: '52150', change: 1.45, spread: 10 },
                { symbol: 'ETH/USD', type: 'crypto', price: '3245', bid: '3244', ask: '3246', change: 2.1, spread: 2 },
                { symbol: 'XAU/USD', type: 'commodities', price: '2024.50', bid: '2024.45', ask: '2024.55', change: -0.32, spread: 10 },
                { symbol: 'US30', type: 'indices', price: '38892', bid: '38890', ask: '38894', change: 0.75, spread: 4 },
                { symbol: 'NAS100', type: 'indices', price: '17892', bid: '17890', ask: '17894', change: 1.2, spread: 4 },
            ],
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

        async prepareLiveChart(){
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
            this.trades =[]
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
        async loadMint(mint) {
            this.mint = mint;  //this.$route.params.mint 
            this.token = await this.mintStore.getTokenByMint(this.mint);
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
        executeTrade() {
            if (!this.tradeAmount) {
                // Show error or notification
                return;
            }
            console.log(`Executing ${this.tradeType} trade for ${this.tradeAmount} SOL with ${this.slippage}% slippage`);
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

        startBacktest() {
            // if (!this.isFormValid) return
            // Convert dates to milliseconds for API
            // const formData = {
            //     ...this.config,
            //     startDate: new Date(this.config.startDate).getTime(),
            //     endDate: new Date(this.config.endDate).getTime()
            // }
            // Emit event with form data
            //this.$emit('start-backtest', formData)
            console.log(this.config)
            this.config.startDate = new Date(this.config.startDate) //.getTime()
            this.config.endDate = new Date(this.config.endDate) //.getTime()
            this.QSignal.publish({
                topic: 'backtest/run',
                data: {
                    text: '🔻 ea signals',
                    config: JSON.stringify(this.config),
                },
            });
        },
        // Add more methods as needed
        executeMT5Trade(type) {
            const trade = {
                symbol: this.token.symbol,
                type: type,
                volume: this.volume,
                stopLoss: this.stopLoss,
                takeProfit: this.takeProfit,
                orderType: this.orderType
            }
            console.log('Executing MT5 trade:', trade)
            // Emit trade execution event
            this.$emit('execute-mt5-trade', trade)
        },
        calculateMargin() {
            // Implement margin calculation based on your broker's requirements
            return (this.volume * 1000).toFixed(2)
        }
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

      
        setTimeout(()=>{
          //  this.startBacktest();
        }, 1000)
        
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