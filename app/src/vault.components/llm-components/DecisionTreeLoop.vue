<template>
    <div class="rounded border border-theme-lux bg-theme-card cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <label class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        Policy Tree Loop
                    </label>
                    <label class="mt-3 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        Exploration balanced with deterministic guardrails
                    </label>
                </div>
                <div class="flex flex-col items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">temperature 0.2</span>
                    <span class="font-mono">loop 04 · active</span>
                </div>
            </div>

            <div class="mt-4 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
                <div class="space-y-3">
                    <div class="text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">Candidate Actions</div>
                    <button v-for="n in nodesLocal" :key="n.id"
                        class="w-full rounded border border-theme-lux bg-columns p-3 text-left transition hover:bg-theme-hover"
                        @click="choose(n)">
                        <div class="flex items-start justify-between gap-3">
                            <div>
                                <p class="text-[12px] font-medium text-ui-neutral-300">{{ n.text }}</p>
                                <p class="mt-1 text-[11px] text-ui-neutral-400">{{ n.detail }}</p>
                            </div>
                            <div class="flex flex-col items-end gap-1 text-[10px] text-ui-neutral-400 font-mono">
                                <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">{{ n.probability }}%</span>
                                <span class="font-mono">{{ n.cost }}</span>
                            </div>
                        </div>
                    </button>
                </div>

                <div class="rounded border border-theme-lux bg-columns p-3">
                    <div class="flex items-center justify-between">
                        <p class="text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">Decision History</p>
                        <span class="text-[10px] font-mono text-ui-neutral-400">{{ history.length }} actions</span>
                    </div>
                    <div v-if="history.length" class="mt-4 space-y-2 text-[12px] text-ui-neutral-300">
                        <div v-for="h in history" :key="h.id" class="flex items-start justify-between gap-3 rounded border border-theme-lux bg-theme-tertiary px-3 py-2">
                            <span>{{ h.text }}</span>
                            <span class="text-[10px] text-ui-neutral-400 font-mono">{{ h.time }}</span>
                        </div>
                    </div>
                    <div v-else class="mt-4 rounded border border-dashed border-theme-lux px-3 py-6 text-center text-[11px] text-ui-neutral-400">
                        No decisions captured yet. Select an action to log.
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        nodes: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    text: 'Execute trade',
                    detail: 'Proceed with swap and confirm ledger entries.',
                    probability: 62,
                    cost: 'risk +0.3'
                },
                {
                    id: 2,
                    text: 'Request confirmation',
                    detail: 'Ask user to confirm price impact and fees.',
                    probability: 26,
                    cost: 'latency +1.2s'
                },
                {
                    id: 3,
                    text: 'Abort transaction',
                    detail: 'Reject due to low liquidity and spread spike.',
                    probability: 12,
                    cost: 'risk -0.8'
                }
            ]
        }
    },
    data() {
        return {
            history: [],
            nodesLocal: this.nodes
        }
    },
    methods: {
        choose(n) {
            const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            this.history.unshift({ id: `${n.id}-${timestamp}`, text: n.text, time: timestamp })
        }
    }
}
</script>
