<template>
    <div class="rounded border border-theme-lux bg-theme-card cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <label class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        Token Monitor
                    </label>
                    <label class="mt-3 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        Realtime output with throughput indicators
                    </label>
                </div>
                <div class="flex flex-col items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-green-500">streaming</span>
                    <span class="font-mono">48 tok/s · 0.6s lag</span>
                </div>
            </div>

            <div class="mt-4 rounded border border-theme-lux bg-columns p-3 font-mono text-[11px] text-ui-neutral-300">
                <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">
                    <span>stdout</span>
                    <span class="text-ui-neutral-300">{{ streamMeta.session }}</span>
                </div>
                <div class="mt-3 space-y-2">
                    <div v-for="line in streamLocal" :key="line" class="flex items-start gap-2">
                        <span class="text-ui-neutral-400">›</span>
                        <span>{{ line }}</span>
                    </div>
                </div>
                <div class="mt-4 flex items-center justify-between text-[10px] text-ui-neutral-400">
                    <span>buffer 82%</span>
                    <span class="font-mono">{{ streamMeta.tokens }} tokens</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        streamTokens: {
            type: Array,
            default: () => [
                'Initializing runtime and loading system context.',
                'Fetching market state and volatility snapshot.',
                'Constructing response plan with safety constraints.',
                'Streaming completion tokens to client.'
            ]
        }
    },
    data() {
        return {
            streamMeta: {
                session: 'stream-4b12',
                tokens: '2,314'
            },
            streamLocal: this.streamTokens
        }
    }
}
</script>
