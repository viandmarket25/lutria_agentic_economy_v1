<template>
    <div class="rounded border border-theme-lux bg-theme-card cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <label class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        Result Flow
                    </label>
                    <label class="mt-3 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        Execution checkpoints from plan to settlement
                    </label>
                </div>
                <div class="flex flex-col items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">progress 67%</span>
                    <span class="font-mono">batch 03 · live</span>
                </div>
            </div>

            <div class="mt-4 space-y-3">
                <div v-for="r in localResults" :key="r.id" class="flex items-center gap-4 rounded border border-theme-lux bg-columns p-3">
                    <div class="flex h-8 w-8 items-center justify-center rounded border border-theme-lux bg-theme-tertiary text-[10px] font-semibold text-ui-neutral-300">
                        {{ r.order }}
                    </div>
                    <div class="flex-1">
                        <div class="flex items-start justify-between gap-3">
                            <div>
                                <p class="text-[12px] font-medium text-ui-neutral-300">{{ r.title }}</p>
                                <p class="mt-1 text-[11px] text-ui-neutral-400">{{ r.detail }}</p>
                            </div>
                            <div class="flex flex-col items-end gap-1 text-[10px] text-ui-neutral-400 font-mono">
                                <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">{{ r.status }}</span>
                                <span class="font-mono">{{ r.timestamp }}</span>
                            </div>
                        </div>
                        <div class="mt-3 h-1.5 overflow-hidden rounded bg-theme-secondary">
                            <div class="h-full rounded bg-theme-primary" :style="{ width: `${r.progress}%` }"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-4 rounded border border-theme-lux bg-theme-tertiary px-3 py-3 text-[10px] text-ui-neutral-400 font-mono">
                <div class="flex items-center justify-between">
                    <span>Last checkpoint</span>
                    <span class="font-mono">settlement queue · 41s ago</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        results: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    order: '01',
                    title: 'Backtest complete',
                    detail: 'Validation passed with 1.4x risk-adjusted return.',
                    status: 'ok',
                    timestamp: '09:18',
                    progress: 100
                },
                {
                    id: 2,
                    order: '02',
                    title: 'Agent deployed',
                    detail: 'Runtime initialized with guardrails and monitoring hooks.',
                    status: 'running',
                    timestamp: '09:21',
                    progress: 72
                },
                {
                    id: 3,
                    order: '03',
                    title: 'Trade executed',
                    detail: 'Order routed; settlement pending final confirmation.',
                    status: 'pending',
                    timestamp: '09:24',
                    progress: 38
                }
            ]
        }
    },
    data() {
        return {
            localResults: this.results
        }
    }
}
</script>
