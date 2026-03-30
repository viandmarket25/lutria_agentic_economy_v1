<template>
    <div class="rounded  border-theme-lux  cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <label
                class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                Trades History
            </label>
            <label
                class="mt-3 text-[11px] font-medium text-ui-neutral-500 flex items-start transition-colors duration-300">
                Each fill includes the agent’s decision trace
            </label>

            <div class="mt-4 space-y-1 ">
                <details v-for="trade in tradesLocal" :key="trade.id"
                    class="group rounded-md border border-theme-layout bg-columns px-3 py-1.5 " open>
                    <summary
                        class="flex cursor-pointer list-none items-center justify-between gap-3 text-[12px] font-medium text-ui-neutral-300">
                        <div class="flex items-center gap-2">
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-300">{{ trade.symbol
                                }}</span>
                            <span class="border px-1.5 text-[10px] font-medium"
                                :class="trade.side === 'LONG' ? 'text-green-500' : 'text-red-400'">
                                {{ trade.side }}
                            </span>
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">#{{ trade.id
                                }}</span>
                            <span class="border px-1.5 text-[10px] font-medium text-blue-400">{{ trade.venue }}</span>
                        </div>
                        <div class="flex items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                            <span>{{ trade.time }}</span>
                            <span :class="trade.pnl >= 0 ? 'text-green-500' : 'text-red-400'">
                                {{ trade.pnl >= 0 ? '+' : '' }}{{ trade.pnl }}
                            </span>
                        </div>
                    </summary>

                    <div class="mt-3 text-[11px] text-ui-neutral-300">
                        <div class="flex flex-wrap items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">entry {{ trade.entry
                                }}</span>
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">size {{ trade.size
                                }}</span>
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">slippage {{
                                trade.slippage }}</span>
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">risk {{ trade.risk
                                }}</span>
                        </div>
                    </div>

                    <div class="mt-3">
                        <ChainOfThought :steps="trade.thoughts" :thought-duration="trade.thoughtDuration" />
                    </div>
                </details>
            </div>
        </div>
    </div>
</template>

<script>
import ChainOfThought from './ChainOfThought.vue'

export default {
    props: {
        trades: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    symbol: 'SOL/USDC',
                    side: 'LONG',
                    venue: 'Jupiter',
                    time: '09:32',
                    entry: '142.40',
                    size: '0.8 SOL',
                    slippage: '0.28%',
                    risk: 'low',
                    pnl: 18.2,
                    thoughtDuration: '9 seconds',
                    thoughts: [
                        {
                            id: 't1',
                            phase: 'Signal check',
                            time: '09:31:44',
                            confidence: 82,
                            market: 'SOL/USDC',
                            venue: 'Jupiter',
                            risk: 'low',
                            segments: [
                                { type: 'text', value: 'Momentum stabilized after pullback; spread within guardrail.' }
                            ]
                        },
                        {
                            id: 't2',
                            phase: 'Risk gate',
                            time: '09:31:50',
                            confidence: 86,
                            market: 'SOL/USDC',
                            venue: 'Jupiter',
                            risk: 'low',
                            segments: [
                                { type: 'text', value: 'Size reduced to 0.8 SOL to keep exposure minimal.' }
                            ]
                        }
                    ]
                },
                {
                    id: 2,
                    symbol: 'JUP/USDC',
                    side: 'SHORT',
                    venue: 'Orca',
                    time: '09:48',
                    entry: '1.124',
                    size: '120 JUP',
                    slippage: '0.31%',
                    risk: 'medium',
                    pnl: -9.4,
                    thoughtDuration: '11 seconds',
                    thoughts: [
                        {
                            id: 't3',
                            phase: 'Volatility scan',
                            time: '09:47:18',
                            confidence: 74,
                            market: 'JUP/USDC',
                            venue: 'Orca',
                            risk: 'medium',
                            segments: [
                                { type: 'text', value: 'Short-term volatility spiked; mean reversion likely.' }
                            ]
                        },
                        {
                            id: 't4',
                            phase: 'Execution',
                            time: '09:47:26',
                            confidence: 78,
                            market: 'JUP/USDC',
                            venue: 'Orca',
                            risk: 'medium',
                            segments: [
                                { type: 'text', value: 'Executed with tight slippage and stop guard.' }
                            ]
                        }
                    ]
                }
            ]
        }
    },
    data() {
        return {
            tradesLocal: this.trades
        }
    },
    components: {
        ChainOfThought
    }
}
</script>
