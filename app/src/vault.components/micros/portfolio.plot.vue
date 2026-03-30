<template>
    <!---  rounded-lg p-1 bg-columns   border border-theme-layout  -->
    <div style=" font-family: Nunito-Medium;"
        class="  px-0  border-theme-layout py-3 gap-x-3 divide-x   flex justify-between w-full h-[280px] ">


        <!-- Perps Overview Section -->
        <div class=" w-[380px] my-1  p-1 mb-2  border-theme-lux">
            <div class="text-xs font-medium text-theme-primary mb-3">Perps Overview</div>


            <div class=" py-0.5 mb-1.5 border-b border-theme-lux grid grid-cols-2 gap-1 text-[11.6px]">
                <div class="text-theme-tertiary">Balance</div>
                <div class=" relative -top-[4px] text-[18px] text-right text-theme-primary">$200,000</div>

            </div>
            <div class="grid grid-cols-2 gap-1 text-[11.6px]">

                <div class="text-theme-tertiary">Unrealized PNL</div>
                <div class="text-right text-theme-primary">$0.00</div>

                <div class="text-theme-tertiary">Cross Margin Ratio</div>
                <div class="text-right text-theme-primary">0.00%</div>

                <div class="text-theme-tertiary">Maintenance Margin</div>
                <div class="text-right text-theme-primary">$0.00</div>

                <div class="text-theme-tertiary">Liquidation Price</div>
                <div class="text-right text-theme-primary">N/A</div>

                <div class="text-theme-tertiary">Order Value</div>
                <div class="text-right text-theme-primary">N/A</div>

                <div class="text-theme-tertiary">Margin Required</div>
                <div class="text-right text-theme-primary">N/A</div>
            </div>

            <div class="mt-2 pt-2 border-t border-theme-lux">
                <div class="flex justify-between text-[11px]">
                    <span class="text-theme-tertiary">Slippage</span>
                    <span class="text-theme-primary">Est: 0% / Max: 8.00%</span>
                </div>
                <div class="flex justify-between text-[11px] mt-0.5">
                    <span class="text-theme-tertiary">Fees</span>
                    <span class="text-theme-primary">0.0550% / 0.0150%( Unperp taker)</span>
                </div>
            </div>
        </div>

        <!-- Performance Section -->
        <div class=" pt-2 border-theme-lux px-3 w-[420px] space-y-4">
            <!-- Best Performing Coins -->
            <div class="space-y-2">
                <div class="mb-1">
                    <div class="text-lg font-medium text-theme-primary">$71,408</div>
                </div>
                <div class="text-xs font-medium text-theme-primary">Best Performing Coins</div>

                <!-- Multi-segment Performance Bar -->
                <div class=" space-x-[3px] flex w-full h-2 bg-theme-primary/10  overflow-hidden">
                    <div class=" rounded-[2px] bg-gradient-to-r from-orange-400 to-yellow-500 transition-all duration-500"
                        style="width: 72.52%"></div>
                    <div class="rounded-[2px] bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-500"
                        style="width: 22.8%"></div>
                    <div class="rounded-[2px] bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
                        style="width: 4.68%"></div>
                </div>

                <!-- Performance Legend -->
                <div class=" space-x-[8px] flex justify-start text-[11px] text-theme-tertiary ">
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">BTC</span>
                        <span class="text-theme-secondary font-semibold">+12.5%</span>
                    </div>
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">ETH</span>
                        <span class="text-theme-secondary font-semibold">+8.3%</span>
                    </div>
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">DOGE</span>
                        <span class="text-theme-secondary font-semibold">+6.7%</span>
                    </div>
                </div>
            </div>

            <!-- Trade Volume -->
            <div class="space-y-2">
                <div class="mb-1">
                    <div class="text-lg font-medium text-theme-primary">352.tx</div>
                </div>
                <div class="text-xs font-medium text-theme-primary">Trade Volume</div>

                <!-- Multi-segment Volume Bar -->
                <div class=" space-x-[3px] flex w-full h-2 bg-theme-primary/10  overflow-hidden">
                    <div class="rounded-[2px]  bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500"
                        style="width: 37.15%"></div>
                    <div class="rounded-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                        style="width: 20.55%"></div>
                    <div class="rounded-[2px] bg-gradient-to-r from-gray-400 to-slate-500 transition-all duration-500"
                        style="width: 21.2%"></div>
                    <div class="rounded-[2px] bg-gradient-to-r from-red-400 to-pink-500 transition-all duration-500"
                        style="width: 21.1%"></div>
                </div>

                <!-- Volume Legend -->
                <div class=" space-x-[8px] flex justify-start text-[11px] text-theme-tertiary ">
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">SOL</span>
                        <span class="text-theme-secondary font-semibold">142</span>
                    </div>
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">SUI</span>
                        <span class="text-theme-secondary font-semibold">98</span>
                    </div>
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-gray-400 to-slate-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">XRP</span>
                        <span class="text-theme-secondary font-semibold">67</span>
                    </div>
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gradient-to-r from-red-400 to-pink-500 rounded-[1.8px]"></div>
                        <span class=" font-medium">AVAX</span>
                        <span class="text-theme-secondary font-semibold">45</span>
                    </div>
                </div>
            </div>
        </div>

        <div class=" flex-1 my-1   p-1.5 mb-2  border-theme-lux">
            <div class="text-[10px] font-medium text-theme-primary mb-0.5">PNL Value</div>
            <div class="text-[24px] font-medium text-theme-primary mb-1">$200,000</div>
            <div class=" cursor-pointer h-[150px] ">
                <PnlChart />
            </div>

            <div class="mt-0.5 pt-1 border-t border-theme-lux">
                <div class="flex justify-between text-[11px]">
                    <span class="text-theme-tertiary text-[11px]">1.3M USDC</span>
                    <span class="text-theme-primary">Est: 0.3% fees / Max: 8.00%</span>
                </div>

            </div>
        </div>



    </div>
</template>

<script>
import PnlChart from "@/components/PnlChart.vue"
import { useMintStore } from '@/stores/mint';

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
        PnlChart,
    },
    data() {
        return {
            expanded: true,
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
            marketCapTokens: [], // Populate this with realistic data as needed
            trades: [], // Populate this with realistic data as needed
            mints: {},
            volume: 0.01,
            lotSizes: [0.01, 0.05, 0.1, 0.5, 1.0, 2.5, 5, 20],
            stopLoss: 0.00,
            takeProfit: 0.00,
            orderType: 'market',
            spread: 1.2,
            searchMarket: '',
            selectedMarketType: 'all',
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
        formatMarketCap(value) {
            if (value >= 1_000_000_000) {
                return (value / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
            } else if (value >= 1_000_000) {
                return (value / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
            } else if (value >= 1_000) {
                return (value / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
            } else {
                return value.toString();
            }
        },
        executeTrade() {
            if (!this.tradeAmount) {
                return;
            }
            console.log(`Executing ${this.tradeType} trade for ${this.tradeAmount} SOL with ${this.slippage}% slippage`);
        },
        calculateOutput() {
            return (this.tradeAmount * 1000).toFixed(2);
        },
        calculateImpact() {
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
            this.$emit('execute-mt5-trade', trade)
        },
        calculateMargin() {
            return (this.volume * 1000).toFixed(2)
        }
    },
    async mounted() {
        setTimeout(() => {
            // this.startBacktest();
        }, 1000)
    }
};
</script>

<style scoped>
/* Remove arrows in number input - Chrome, Safari, Edge, Opera */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

/* Firefox */
input[type='number'] {
    -moz-appearance: textfield;
}

.slide-expand-enter-active,
.slide-expand-leave-active {
    transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    will-change: max-height, opacity;
    overflow: hidden;
}

.slide-expand-enter-from,
.slide-expand-leave-to {
    max-height: 0;
    opacity: 0;
}

.slide-expand-enter-to,
.slide-expand-leave-from {
    max-height: 500px;
    opacity: 1;
}

.rotate-180 {
    transform: rotate(180deg);
}

.rotate-0 {
    transform: rotate(0deg);
}
</style>