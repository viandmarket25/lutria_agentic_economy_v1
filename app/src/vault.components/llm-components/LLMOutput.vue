<template>
    <div class="rounded border border-theme-lux bg-theme-card cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <label class="mt-2 text-[13px] font-medium text-ui-neutral-300 flex items-start transition-colors duration-300">
                        Response Stream
                    </label>
                    <label class="mt-3 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        Live agent output with typing cadence
                    </label>
                </div>
                <div class="flex flex-col items-end gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-green-500">streaming</span>
                    <span class="font-mono">max 1024 · top_p 0.9</span>
                </div>
            </div>

            <div class="mt-4 rounded border border-theme-lux bg-columns p-3">
                <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-ui-neutral-400">
                    <span>assistant</span>
                    <span class="font-mono text-ui-neutral-300">{{ meta.model }}</span>
                </div>
                <div class="mt-3 space-y-3">
                    <div v-for="line in linesLocal" :key="line" class="flex items-start gap-2">
                        <span class="inline-flex h-5 w-5 items-center justify-center border border-theme-lux bg-theme-tertiary text-[10px] font-medium text-ui-neutral-300">A</span>
                        <p class="text-[12px] leading-relaxed text-ui-neutral-300">{{ line }}</p>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="inline-flex h-5 w-5 items-center justify-center border border-theme-lux bg-theme-tertiary text-[10px] font-medium text-ui-neutral-300">A</span>
                        <p class="text-[12px] leading-relaxed text-ui-neutral-300">
                            {{ typingText }}
                            <span class="inline-block w-2 h-[14px] align-middle bg-ui-neutral-300 animate-pulse"></span>
                        </p>
                    </div>
                </div>
                <div class="mt-4 flex flex-wrap items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">policy safe</span>
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">no refusal</span>
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">citations ready</span>
                </div>
            </div>

            <div class="mt-4 rounded border border-theme-lux bg-theme-tertiary px-3 py-3 font-mono text-[10px] text-ui-neutral-400">
                <div class="flex items-center justify-between">
                    <span>stream stats</span>
                    <span>{{ meta.tokens }} tokens · {{ meta.latency }}</span>
                </div>
                <div class="mt-3 flex flex-wrap gap-2 text-[10px] text-ui-neutral-300">
                    <span v-for="t in tokensLocal" :key="t" class="border px-1.5 py-0.5">{{ t }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        tokens: {
            type: Array,
            default: () => [
                'analyze', 'liquidity', 'risk', 'exposure', 'reduce', 'monitor', 'funding', 'rates', 'confidence'
            ]
        },
        lines: {
            type: Array,
            default: () => [
                'Detected a softening trend across the last 24 hours with liquidity compressing into a narrow band.',
                'Recommendation: reduce exposure by 10-15%, maintain staggered entries, and monitor funding rates.',
                'No critical safety flags triggered. Confidence remains high with current data quality.'
            ]
        },
        typingLine: {
            type: String,
            default: 'Generating response and validating risk controls...'
        }
    },
    data() {
        return {
            meta: {
                model: 'Lutria-4.1',
                tokens: '1,048',
                latency: '392ms'
            },
            linesLocal: this.lines,
            tokensLocal: this.tokens,
            typingText: '',
            typingIndex: 0,
            typingTimer: null
        }
    },
    mounted() {
        this.startTyping()
    },
    beforeUnmount() {
        this.stopTyping()
    },
    methods: {
        startTyping() {
            this.stopTyping()
            this.typingText = ''
            this.typingIndex = 0
            this.typingTimer = setInterval(() => {
                if (this.typingIndex < this.typingLine.length) {
                    this.typingText += this.typingLine[this.typingIndex]
                    this.typingIndex += 1
                    return
                }
                this.stopTyping()
                setTimeout(() => {
                    this.startTyping()
                }, 1200)
            }, 32)
        },
        stopTyping() {
            if (this.typingTimer) {
                clearInterval(this.typingTimer)
                this.typingTimer = null
            }
        }
    }
}
</script>
