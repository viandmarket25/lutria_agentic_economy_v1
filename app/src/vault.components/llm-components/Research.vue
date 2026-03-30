<template>
    <div class="rounded border border-theme-lux bg-theme-card cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <label class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        Source Review
                    </label>
                    <label class="mt-3 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        Curated findings with relevance scoring
                    </label>
                </div>
                <div class="flex flex-col items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">6 sources</span>
                    <span class="font-mono">updated 3m ago</span>
                </div>
            </div>

            <div class="mt-4 space-y-3">
                <div v-for="i in itemsLocal" :key="i.id" class="rounded border border-theme-lux bg-columns p-3">
                    <div class="flex items-start justify-between gap-3">
                        <div>
                            <div class="flex items-center gap-2">
                                <p class="text-[12px] font-medium text-ui-neutral-300">{{ i.title }}</p>
                                <span class="border px-1.5 text-[10px] font-medium text-blue-400">{{ i.domain }}</span>
                            </div>
                            <p class="mt-1 text-[11px] text-ui-neutral-400">{{ i.note }}</p>
                        </div>
                        <div class="flex flex-col items-end gap-1 text-[10px] text-ui-neutral-400 font-mono">
                            <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">relevance {{ i.relevance }}%</span>
                            <span class="font-mono">{{ i.updated }}</span>
                        </div>
                    </div>
                    <div class="mt-3 flex items-center gap-3 text-[10px] text-ui-neutral-400 font-mono">
                        <div class="h-1.5 flex-1 overflow-hidden rounded bg-theme-secondary">
                            <div class="h-full rounded bg-theme-primary" :style="{ width: `${i.reliability}%` }"></div>
                        </div>
                        <span class="font-medium text-ui-neutral-300">reliability {{ i.reliability }}%</span>
                    </div>
                </div>
            </div>

            <div class="mt-4 rounded border border-theme-lux bg-theme-tertiary px-3 py-3 text-[10px] text-ui-neutral-400 font-mono">
                <div class="flex items-center justify-between">
                    <span>Coverage window</span>
                    <span class="font-mono">last 72h · 4 regions</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        items: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    title: 'Raydium liquidity conditions',
                    domain: 'dex-ops',
                    note: 'Liquidity thinning across mid-cap pairs; adjust slippage bands.',
                    relevance: 84,
                    reliability: 78,
                    updated: '9m ago'
                },
                {
                    id: 2,
                    title: 'Compute budget spikes',
                    domain: 'runtime',
                    note: 'Complex transactions exceeding baseline compute; expect higher fees.',
                    relevance: 72,
                    reliability: 81,
                    updated: '12m ago'
                },
                {
                    id: 3,
                    title: 'Wallet security practices',
                    domain: 'security',
                    note: 'Multi-factor confirmation improves user trust with minimal friction.',
                    relevance: 69,
                    reliability: 88,
                    updated: '18m ago'
                }
            ]
        }
    },
    data() {
        return {
            itemsLocal: this.items
        }
    }
}
</script>
