<template>
    <div class="my-1 flex justify-end mx-auto w-full max-w-screen lg:rounded md:rounded-none lg:border-0">
        <div class="border border-theme-lux mr-1 bg-theme-tertiary mb-2 mt-1 rounded w-[700px] cursor-pointer pb-4 pt-1 px-0">
            <label class="mt-2 px-3 text-[13px] text-ui-neutral-300 flex items-center transition-colors duration-300">
                {{ title }}
                <span class="px-1.5 text-[11px] ml-1.5 cursor-pointer relative font-medium text-green-400">
                    +{{ wins }}
                </span>
                <span class="px-1.5 text-[11px] ml-1 cursor-pointer relative font-medium text-red-400">
                    -{{ losses }}
                </span>
            </label>

            <span v-for="(trade, index) in tradesLocal" :key="trade.id || index" class="py-0.5 mt-2 font-mono w-full flex justify-between">
                <span class="pb-1 w-full border-b border-theme-lux flex">
                    <span class="px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-ui-neutral-300">
                        {{ trade.symbol }}
                    </span>
                    <span
                        class="px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium"
                        :class="trade.side === 'LONG' ? 'text-green-400' : 'text-red-400'">
                        {{ trade.side }}
                    </span>
                    <span
                        class="px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium"
                        :class="trade.pnl >= 0 ? 'text-green-400' : 'text-red-400'">
                        {{ trade.pnl >= 0 ? '+' : '' }}{{ trade.pnl }}
                    </span>
                    <span class="px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-red-400">
                        #{{ index + 1 }}
                    </span>
                    <span class="uppercase px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-ui-neutral-400">
                        {{ trade.risk }}
                    </span>
                </span>
            </span>

            <span class="mt-4 font-mono w-full flex justify-between">
                <span class="mr-2 flex justify-start">
                    <span class="text-[10px] ml-2 cursor-pointer relative text-neutral-500">
                        {{ winRate }}/WR
                    </span>
                    <span class="text-[10px] ml-3 cursor-pointer relative text-neutral-500">
                        {{ roi }}/ROI
                    </span>
                </span>
                <span class="mr-2 flex justify-start">
                    <span class="text-[10px] text-neutral-500">{{ snapshotLabel }}</span>
                </span>
            </span>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        title: {
            type: String,
            default: '7 trades executed'
        },
        wins: {
            type: Number,
            default: 4
        },
        losses: {
            type: Number,
            default: 3
        },
        winRate: {
            type: String,
            default: '70%'
        },
        roi: {
            type: String,
            default: '+45'
        },
        snapshotLabel: {
            type: String,
            default: 'equity curve'
        },
        trades: {
            type: Array,
            default: () => [
                { id: 1, symbol: 'SOL', side: 'LONG', pnl: 214, risk: 'low risk' },
                { id: 2, symbol: 'SOL', side: 'LONG', pnl: 82, risk: 'low risk' },
                { id: 3, symbol: 'SOL', side: 'SHORT', pnl: -54, risk: 'low risk' },
                { id: 4, symbol: 'SOL', side: 'LONG', pnl: 156, risk: 'low risk' },
                { id: 5, symbol: 'SOL', side: 'SHORT', pnl: -41, risk: 'low risk' }
            ]
        }
    },
    data() {
        return {
            tradesLocal: this.trades
        }
    }
}
</script>
