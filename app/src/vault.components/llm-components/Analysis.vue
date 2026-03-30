<template>
    <div class="rounded border border-theme-lux bg-theme-card cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <label class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        Market Analysis
                    </label>
                    <label class="mt-3 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        Signal summary and risk read
                    </label>
                </div>
                <div class="flex flex-col items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-green-500">live</span>
                    <span class="font-mono">{{ toolMeta.model }}</span>
                </div>
            </div>

            <div class="mt-4 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                <div class="rounded border border-theme-lux bg-columns p-3">
                    <p class="text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">Summary</p>
                    <p class="mt-2 text-[12px] leading-relaxed text-ui-neutral-300">{{ localSummary }}</p>
                </div>
                <div class="rounded border border-theme-lux bg-columns p-3">
                    <div class="flex items-center justify-between">
                        <p class="text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">Signal Score</p>
                        <span class="text-[10px] text-ui-neutral-400 font-mono">{{ confidencePercent }}</span>
                    </div>
                    <div class="mt-3 space-y-3">
                        <div class="h-2 overflow-hidden rounded bg-theme-secondary">
                            <div class="h-full rounded bg-theme-primary" :style="{ width: confidencePercent }"></div>
                        </div>
                        <div class="flex items-center justify-between text-[10px] text-ui-neutral-400 font-mono">
                            <span>{{ confidenceLabel }}</span>
                            <span>{{ toolMeta.latency }} · {{ toolMeta.tokens }} tokens</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-4 rounded border border-theme-lux bg-columns p-3">
                <div class="flex items-center justify-between">
                    <p class="text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">Key Notes</p>
                    <span class="text-[10px] text-ui-neutral-400 font-mono">last refresh 02:18</span>
                </div>
                <div class="mt-3 space-y-2 text-[12px] text-ui-neutral-300">
                    <div v-for="note in notes" :key="note" class="flex items-start gap-2">
                        <span class="mt-1 h-1.5 w-1.5 rounded-full bg-ui-neutral-400"></span>
                        <span>{{ note }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        summary: {
            type: String,
            default: 'Market volatility is moderate with a tightening liquidity band. Risk exposure is within tolerance, but directional bias is weakening ahead of macro events.'
        },
        model: {
            type: String,
            default: 'Lutria-4.1'
        },
        latency: {
            type: String,
            default: '428ms'
        },
        tokens: {
            type: [String, Number],
            default: '1,284'
        },
        confidence: {
            type: Number,
            default: 0.82
        }
    },
    data() {
        return {
            localSummary: this.summary,
            toolMeta: {
                model: this.model,
                latency: this.latency,
                tokens: this.tokens
            },
            signals: [
                { label: 'Risk Pressure', value: 62 },
                { label: 'Momentum', value: 47 },
                { label: 'Liquidity', value: 71 }
            ],
            notes: [
                'Detected regime shift from trend to range-bound conditions.',
                'Recommended: tighten stop range and reduce leverage by 12%.',
                'Next refresh scheduled in 02:18.'
            ],
            logLines: [
                'ingest · market feed · 12 sources',
                'normalize · volatility window · 30d',
                'synthesize · constraints satisfied'
            ]
        }
    },
    computed: {
        confidencePercent() {
            const value = this.confidence
            return `${Math.min(100, Math.max(0, Math.round(value * 100)))}%`
        },
        confidenceLabel() {
            const value = this.confidence
            if (value >= 0.9) return 'Very High'
            if (value >= 0.75) return 'High'
            if (value >= 0.55) return 'Medium'
            return 'Low'
        }
    }
}
</script>
