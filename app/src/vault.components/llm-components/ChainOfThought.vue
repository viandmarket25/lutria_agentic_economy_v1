<template>
    <div class="rounded border-theme-lux  cursor-pointer pb-4 pt-1 px-0 shadow-sm">
        <div class="px-2">
            <div class="flex items-center justify-between gap-4">
                <div>

                    <label
                        class="mt-1 text-[11px] font-medium text-ui-neutral-400 flex items-start transition-colors duration-300">
                        <svg class=" text-pink-400 w-4 h-4 mr-1 " width="40" height="40" viewBox="0 0 40 40" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M14 19H22M14 15H26M14 8H26C29.3137 8 32 10.7982 32 14.25V20.4167C32 23.8685 29.3137 26.6667 26 26.6667H20.4684C20.1716 26.6667 19.8901 26.804 19.7002 27.0415L15.8841 31.8116C15.5847 32.1858 15 31.9653 15 31.4781V27.7084C15 27.1331 14.5523 26.6667 14 26.6667C10.6863 26.6667 8 23.8685 8 20.4167V14.25C8 10.7982 10.6863 8 14 8Z"
                                stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
                        </svg>
                        Thought for {{ thoughtDuration }}
                    </label>
                </div>
                <div class="text-[10px] text-ui-neutral-400 font-mono">
                    <span class="font-mono">{{ sessionId }}</span>
                </div>
            </div>

            <details class=" group mt-1 rounded border border-theme-lux bg-columns px-2 py-2 pb-6 " open>
                <summary
                    class="flex cursor-pointer list-none items-center justify-start gap-3 text-[12px] font-medium text-ui-neutral-300">
                    <span class="text-[10px] text-ui-neutral-400 ">Thought timeline</span>
                </summary>
                <div class="mt-4">
                    <ol class="space-y-4 border-l border-theme-lux pl-5">
                        <li v-for="step in localSteps" :key="step.id" class="relative">
                            <span
                                class="absolute -left-[9px] top-[6px] h-3 w-3 rounded-full border border-theme-lux bg-theme-card"></span>
                            <div class="flex flex-col gap-2">
                                <div
                                    class="flex flex-wrap items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">{{
                                        step.phase }}</span>
                                    <span class="font-mono">{{ step.time }}</span>
                                    <span>confidence {{ step.confidence }}%</span>
                                </div>
                                <div class="text-[12px] leading-relaxed text-ui-neutral-300">
                                    <template v-for="(segment, index) in step.segments" :key="`${step.id}-${index}`">
                                        <span v-if="segment.type === 'text'">{{ segment.value }}</span>
                                        <span v-else
                                            class="mx-1 inline-flex items-center border px-1.5 text-[10px] font-mono text-ui-neutral-300">
                                            {{ segment.value }}
                                        </span>
                                    </template>
                                </div>
                                <div
                                    class="flex flex-wrap items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                                    <span class="border px-1.5 text-[10px] font-medium text-purple-400">{{ step.market
                                        }}</span>
                                    <span class="border px-1.5 text-[10px] font-medium text-blue-400">{{ step.venue
                                        }}</span>
                                    <span class="uppercase border px-1.5 text-[10px] font-medium text-green-500">{{
                                        step.risk }}</span>
                                </div>
                            </div>
                        </li>
                    </ol>
                </div>
            </details>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        thoughtDuration: {
            type: String,
            default: '20 seconds'
        },
        steps: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    phase: 'Market scan',
                    time: '09:41:12',
                    confidence: 86,
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low',
                    segments: [
                        { type: 'text', value: 'Scanning Solana liquidity and recent volume spikes. Best route shows stable depth but widening spread near the open.' }
                    ]
                },
                {
                    id: 2,
                    phase: 'Policy check',
                    time: '09:41:18',
                    confidence: 82,
                    market: 'SOL/USDC',
                    venue: 'Vault',
                    risk: 'medium',
                    segments: [
                        { type: 'text', value: 'Vault balance verified. Applying ' },
                        { type: 'code', value: 'max_slippage = 0.40%' },
                        { type: 'text', value: ' and reducing order size to stay within exposure limits.' }
                    ]
                },
                {
                    id: 3,
                    phase: 'Execution prep',
                    time: '09:41:26',
                    confidence: 90,
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low',
                    segments: [
                        { type: 'text', value: 'Drafting swap instructions, adding settlement tags, and staging user confirmation before broadcast.' }
                    ]
                }
            ]
        }
    },
    data() {
        return {
            sessionId: 'trace-7f2a',
            toolMeta: {
                tokens: '932'
            },
            localSteps: this.steps
        }
    }
}
</script>
