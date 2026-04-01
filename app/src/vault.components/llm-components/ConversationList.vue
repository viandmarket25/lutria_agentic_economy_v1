<template>
    <div class="rounded  border-theme-lux  cursor-pointer pb-4 pt-1 px-0 ">
        <div class="px-2">
            <div class="flex items-start justify-between gap-4">
                <div class="flex items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="font-mono">last sync 28s</span>
                </div>
                <div class="flex items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                    <span class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">{{ localMessages.length }}
                        messages</span>
                </div>
            </div>

            <div ref="scrollEl" class=" py-6 mt-4 space-y-3">
                <div v-for="m in localMessages" :key="m.id"
                    :class="['group rounded  py-3 transition relative', m.role === 'user' ? 'ml-auto w-fit max-w-[520px]' : 'mr-auto max-w-[620px] w-full']">
                    <div class="flex items-start gap-2" :class="m.role === 'user' ? 'flex-row-reverse text-right' : ''">
                        <!-- <span
                            class="inline-flex h-5 w-5 items-center justify-center border border-theme-lux bg-theme-tertiary text-[10px] font-medium text-ui-neutral-300"
                            :class="m.role === 'user' ? 'ml-2' : 'mr-2'">
                            {{ m.roleShort }}
                        </span> -->
                        <div class=" flex-1">
                            <div class="flex items-center justify-between gap-2 text-[10px] text-ui-neutral-400 font-mono absolute top-1"
                                :class="m.role === 'user' ? 'right-0.5 flex-row-reverse' : 'left-0.5 '">
                                <div class=" flex items-center gap-2"
                                    :class="m.role === 'user' ? 'flex-row-reverse' : ''">
                                    <!-- <span v-if="m.role === 'user'"
                                        class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">{{ m.role
                                        }}</span> -->
                                    <!-- <agentMessageAvatar class="  border flex items-center w-[60px]"
                                        v-if="m.role !== 'user'" /> -->
                                    <span class="shrink-0">{{ m.time }}</span>
                                </div>
                                <span v-if="m.type !== 'text'" class="text-[10px] text-ui-neutral-400">{{ m.context
                                }}</span>
                            </div>

                            <div v-if="m.type === 'text'"
                                :class="m.role === 'user' ? 'bg-chat-user px-3' : ''"
                                class="  rounded-xl   mt-2">
                                <CasualTextMessage :text="m.main || m.text" :streaming="m.streaming" />
                                <div v-if="m.role !== 'user' && m.comment" class="mt-2 text-[11px] text-ui-neutral-300">
                                    {{ m.comment }}
                                </div>
                                <div v-if="m.role !== 'user' && m.suggestion" class="mt-2 text-[11px] text-ui-neutral-400">
                                    {{ m.suggestion }}
                                </div>
                            </div>

                            <div v-else-if="m.type === 'analysis'" class="mt-3">
                                <Analysis :summary="m.payload.summary" />
                            </div>

                            <div v-else-if="m.type === 'chain_of_thought'" class="mt-3">
                                <ChainOfThought :steps="m.payload.steps"
                                    :thought-duration="m.payload.thoughtDuration" />
                            </div>

                            <div v-else-if="m.type === 'thinking'" class="mt-2">
                                <ThinkingIndicator :text="m.text" />
                            </div>

                            <div v-else-if="m.type === 'llm_output'" class="mt-3">
                                <LLMOutput :lines="m.payload.lines" :tokens="m.payload.tokens"
                                    :typing-line="m.payload.typingLine" />
                            </div>

                            <div v-else-if="m.type === 'response_stream'" class="mt-3">
                                <LLMOutput :lines="m.payload.lines" :tokens="m.payload.tokens"
                                    :typing-line="m.payload.typingLine" />
                            </div>

                            <div v-else-if="m.type === 'research'" class="mt-3">
                                <Research :items="m.payload.items" />
                            </div>

                            <div v-else-if="m.type === 'result_flow'" class="mt-3">
                                <ResultFlow :results="m.payload.results" />
                            </div>

                            <div v-else-if="m.type === 'stream'" class="mt-3">
                                <StreamViewer :stream-tokens="m.payload.streamTokens" />
                            </div>

                            <div v-else-if="m.type === 'executed_trades'" class="mt-3">
                                <ExecutedTradesWithThoughts :trades="m.payload.trades" />
                            </div>

                            <div v-if="(m.options && m.options.length) || (m.suggestions && m.suggestions.length)" class="mt-3">
                                <div class=" my-1 text-[10px]  tracking-[0.22em] text-ui-neutral-400">
                                    Ask Followup
                                </div>
                                <div class=" mb-2 mt-2 space-y-0.5 ">
                                    <button v-for="s in (m.options && m.options.length ? m.options : m.suggestions)" :key="s"
                                        @click="$emit('suggestion-click', s)"
                                        class=" border border-theme-layout mr-1 mt-1 min-w-[20px] text-left border border-theme-lux bg-theme-tertiary hover:bg-theme-hover text-[11px] text-ui-neutral-300 px-3 py-1 rounded-md ">
                                        {{ s }}
                                    </button>
                                </div>
                            </div>

                            <div v-if="m.type !== 'text'"
                                class="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ui-neutral-400 font-mono">
                                <span v-if="m.market" class="border px-1.5 text-[10px] font-medium text-blue-400">{{
                                    m.market }}</span>
                                <span v-if="m.venue"
                                    class="border px-1.5 text-[10px] font-medium text-ui-neutral-400">venue {{ m.venue
                                    }}</span>
                                <span v-if="m.risk" class="border px-1.5 text-[10px] font-medium text-green-500">risk {{
                                    m.risk }}</span>
                            </div>
                            <div v-if="m.type === 'text'"
                                :class="[m.role === 'user' ? 'right-0 opacity-0 group-hover:opacity-100' : 'left-0 opacity-100']"
                                class="absolute top-full -mt-1.5 flex items-center gap-2 transition">
                                <button @click="copyMessage(m)"
                                    class="text-[10px] px-2 py-1 border border-theme-layout rounded-md text-ui-neutral-300 hover:bg-theme-hover"> 
                                 
    
    <svg class="  text-theme-tertiary cursor-pointer  inline-flex  w-3 h-3 "  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" >
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
</svg>

</button>
                                <button v-if="m.role === 'user'" @click="startEdit(m)"
                                    class="text-[10px] px-2 py-1 border border-theme-layout rounded-md text-ui-neutral-300 hover:bg-theme-hover">
                        

<svg  class=" w-3 h-3 inline-flex "  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" >
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
</svg>


</button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import agentMessageAvatar from '../design.v2/agent.message.avatar.vue'
import ChainOfThought from './ChainOfThought.vue'
import Analysis from './Analysis.vue'
import LLMOutput from './LLMOutput.vue'
import Research from './Research.vue'
import ResultFlow from './ResultFlow.vue'
import StreamViewer from './StreamViewer.vue'
import CasualTextMessage from './CasualTextMessage.vue'
import ExecutedTradesWithThoughts from './ExecutedTradesWithThoughts.vue'
import ThinkingIndicator from './ThinkingIndicator.vue'

export default {
    props: {
        messages: {
            type: Array,
            default: () => [
                {
                    id: 'u1',
                    role: 'user',
                    roleShort: 'U',
                    time: '09:12',
                    context: 'strategy intent',
                    type: 'text',
                    text: 'I want a cautious swing entry on SOL. Keep risk low and confirm before executing.',
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'a0',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:12',
                    context: 'acknowledgement',
                    type: 'text',
                    text: 'Understood. I will keep risk low and request confirmation before any execution.',
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'a1',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:13',
                    context: 'market scan',
                    type: 'analysis',
                    payload: {
                        summary: 'SOL liquidity is stable with a mild spread widening. Short-term momentum softened, but depth is adequate for a small entry. Recommend reduced size and a tight slippage cap.'
                    },
                    suggestions: [
                        'Want me to set a tighter entry range?',
                        'Should I prepare a confirmation prompt before execution?',
                        'Do you want a quick liquidity snapshot chart?'
                    ],
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'u2',
                    role: 'user',
                    roleShort: 'U',
                    time: '09:14',
                    context: 'risk controls',
                    type: 'text',
                    text: 'Set max slippage to 0.35% and ask before the swap. The account manager is off duty now.here’s the 7*24h support link, if u need help you can describe the issue and our tech support team will reply asap:  https://console.surfercloud.com/uaccount/work_ticket        客戶經理現在下班了。這裡是7*24小時支持鏈接，如果您需要幫助，您可以描述問題，我們的技術支持團隊將盡快回復：https://console.surfercloud.com/uaccount/work_ticket',
                    market: 'JUP/USDC',
                    venue: 'Orca',
                    risk: 'medium'
                },
                {
                    id: 'a2',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:14',
                    context: 'route plan',
                    type: 'response_stream',
                    payload: {
                        lines: [
                            'Confirmed. Updating route with a 0.35% slippage cap.',
                            'Current path uses two hops to minimize price impact.'
                        ],
                        tokens: ['confirm', 'slippage', 'route', 'impact'],
                        typingLine: 'Finalizing order and preparing execution confirmation...'
                    },
                    suggestions: [
                        'Review the expected price impact?',
                        'Set a max order size for this trade?',
                        'Add an auto-cancel if spread widens?'
                    ],
                    market: 'JUP/USDC',
                    venue: 'Orca',
                    risk: 'medium'
                },
                {
                    id: 'u3',
                    role: 'user',
                    roleShort: 'U',
                    time: '09:15',
                    context: 'execution hold',
                    type: 'text',
                    text: 'Pause if the spread widens above 0.4%.',
                    market: 'BONK/USDC',
                    venue: 'Raydium',
                    risk: 'high'
                },
                {
                    id: 'a3',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:15',
                    context: 'decision log',
                    type: 'chain_of_thought',
                    payload: {
                        thoughtDuration: '12 seconds',
                        steps: [
                            {
                                id: 1,
                                phase: 'Spread monitor',
                                time: '09:15:06',
                                confidence: 81,
                                market: 'SOL/USDC',
                                venue: 'Jupiter',
                                risk: 'low',
                                segments: [
                                    { type: 'text', value: 'Set guardrail at 0.40% spread. Will pause if exceeded.' }
                                ]
                            },
                            {
                                id: 2,
                                phase: 'Route check',
                                time: '09:15:12',
                                confidence: 85,
                                market: 'SOL/USDC',
                                venue: 'Jupiter',
                                risk: 'low',
                                segments: [
                                    { type: 'text', value: 'Confirmed two-hop route with stable depth.' }
                                ]
                            }
                        ]
                    },
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'a4',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:16',
                    context: 'research',
                    type: 'research',
                    payload: {
                        items: [
                            {
                                id: 1,
                                title: 'Solana liquidity conditions',
                                domain: 'dex-ops',
                                note: 'Depth stable on SOL majors; mid-cap pairs show mild thinning.',
                                relevance: 82,
                                reliability: 80,
                                updated: '4m ago'
                            },
                            {
                                id: 2,
                                title: 'Funding rate check',
                                domain: 'derivatives',
                                note: 'Funding neutral; no immediate carry pressure.',
                                relevance: 71,
                                reliability: 76,
                                updated: '6m ago'
                            }
                        ]
                    }
                },
                {
                    id: 'a5',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:17',
                    context: 'execution plan',
                    type: 'result_flow',
                    payload: {
                        results: [
                            {
                                id: 1,
                                order: '01',
                                title: 'Order prepared',
                                detail: 'Routing complete with 0.35% slippage guard.',
                                status: 'ready',
                                timestamp: '09:17',
                                progress: 100
                            },
                            {
                                id: 2,
                                order: '02',
                                title: 'Awaiting confirmation',
                                detail: 'User confirmation required before broadcast.',
                                status: 'pending',
                                timestamp: '09:17',
                                progress: 55
                            }
                        ]
                    }
                },
                {
                    id: 'u4',
                    role: 'user',
                    roleShort: 'U',
                    time: '09:18',
                    context: 'confirm',
                    type: 'text',
                    text: 'Proceed with a small entry and notify me when filled.',
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'a6',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:18',
                    context: 'response stream',
                    type: 'response_stream',
                    payload: {
                        lines: [
                            'Acknowledged. Executing small entry with strict slippage.',
                            'Will notify on fill and update the vault ledger.'
                        ],
                        tokens: ['execute', 'small', 'entry', 'notify', 'ledger'],
                        typingLine: 'Broadcasting transaction and awaiting confirmation...'
                    },
                    suggestions: [
                        'Set a trailing stop after fill?',
                        'Notify me only on fill, not partials',
                        'Show estimated fees for this route'
                    ],
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low'
                },
                {
                    id: 'a6b',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:19',
                    context: 'detail',
                    type: 'text',
                    text: 'I will execute in two slices to reduce impact. If spread exceeds 0.40% or liquidity drops below the threshold, I will pause and request confirmation. Estimated fees are low and the route is stable.',
                    market: 'SOL/USDC',
                    venue: 'Jupiter',
                    risk: 'low',
                    suggestions: [
                        'Set a stop-loss threshold?',
                        'Should I set a take-profit target?',
                        'Only notify on full fill?'
                    ]
                },
                {
                    id: 'a7',
                    role: 'agent',
                    roleShort: 'A',
                    time: '09:28',
                    context: 'executed trades',
                    type: 'executed_trades',
                    payload: {
                        trades: [
                            {
                                id: 1,
                                symbol: 'SOL/USDC',
                                side: 'LONG',
                                venue: 'Jupiter',
                                time: '09:24',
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
                                        time: '09:23:44',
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
                                        time: '09:23:50',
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
                                symbol: 'BTC/USDC',
                                side: 'LONG',
                                venue: 'Phoenix',
                                time: '09:26',
                                entry: '64218',
                                size: '0.012 BTC',
                                slippage: '0.22%',
                                risk: 'medium',
                                pnl: 31.7,
                                thoughtDuration: '10 seconds',
                                thoughts: [
                                    {
                                        id: 't3',
                                        phase: 'Trend filter',
                                        time: '09:25:18',
                                        confidence: 79,
                                        market: 'BTC/USDC',
                                        venue: 'Phoenix',
                                        risk: 'medium',
                                        segments: [
                                            { type: 'text', value: 'Higher timeframe trend held; entry aligned with support band.' }
                                        ]
                                    },
                                    {
                                        id: 't4',
                                        phase: 'Liquidity check',
                                        time: '09:25:26',
                                        confidence: 83,
                                        market: 'BTC/USDC',
                                        venue: 'Phoenix',
                                        risk: 'medium',
                                        segments: [
                                            { type: 'text', value: 'Book depth adequate; slippage within 0.25% cap.' }
                                        ]
                                    }
                                ]
                            },
                            {
                                id: 3,
                                symbol: 'JUP/USDC',
                                side: 'SHORT',
                                venue: 'Orca',
                                time: '09:27',
                                entry: '1.124',
                                size: '180 JUP',
                                slippage: '0.35%',
                                risk: 'high',
                                pnl: -12.6,
                                thoughtDuration: '12 seconds',
                                thoughts: [
                                    {
                                        id: 't5',
                                        phase: 'Volatility spike',
                                        time: '09:26:40',
                                        confidence: 72,
                                        market: 'JUP/USDC',
                                        venue: 'Orca',
                                        risk: 'high',
                                        segments: [
                                            { type: 'text', value: 'Volatility spike suggested mean reversion; tight stop required.' }
                                        ]
                                    },
                                    {
                                        id: 't6',
                                        phase: 'Execution guard',
                                        time: '09:26:48',
                                        confidence: 75,
                                        market: 'JUP/USDC',
                                        venue: 'Orca',
                                        risk: 'high',
                                        segments: [
                                            { type: 'text', value: 'Executed with reduced size and auto-cancel on spread widening.' }
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                }
            ]
        }
    },
    data() {
        return {
            localMessages: this.messages,
            emitterHandlers: null
        }
    },
    watch: {
        messages: {
            handler() {
                this.localMessages = this.messages
                this.$nextTick(() => {
                    this.scrollToBottom()
                })
            },
            deep: true
        }
    },
    mounted() {
        this.scrollToBottom()
        if (this.emitter && this.emitter.on) {
            const handleAdd = (message) => {
                const exists = this.localMessages.find((m) => m.id === message.id)
                if (!exists) {
                    this.localMessages.push(message)
                    this.$nextTick(() => this.scrollToBottom())
                }
            }
            const handleUpdate = ({ id, text, streaming }) => {
                const target = this.localMessages.find((m) => m.id === id)
                if (target) {
                    if (typeof target.main === 'string' || target.main === '') {
                        target.main = text
                    }
                    target.text = text
                    if (typeof streaming === 'boolean') {
                        target.streaming = streaming
                    }
                    this.localMessages = [...this.localMessages]
                    this.$nextTick(() => this.scrollToBottom())
                }
            }
            this.emitter.on('chat:add', handleAdd)
            this.emitter.on('chat:update', handleUpdate)
            this.emitterHandlers = { handleAdd, handleUpdate }
        }
    },
    beforeUnmount() {
        if (this.emitter && this.emitter.off && this.emitterHandlers) {
            this.emitter.off('chat:add', this.emitterHandlers.handleAdd)
            this.emitter.off('chat:update', this.emitterHandlers.handleUpdate)
        }
    },
    components: {
        agentMessageAvatar,
        ChainOfThought,
        Analysis,
        LLMOutput,
        Research,
        ResultFlow,
        StreamViewer,
        CasualTextMessage,
        ExecutedTradesWithThoughts,
        ThinkingIndicator
    },
    methods: {
        copyMessage(message) {
            const main = message?.main || message?.text || ''
            const comment = message?.comment || ''
            const suggestion = message?.suggestion || ''
            const options = Array.isArray(message?.options) ? message.options : []
            const pieces = [main, comment, suggestion, options.length ? `Options: ${options.join(' | ')}` : '']
                .map((s) => String(s || '').trim())
                .filter(Boolean)
            const text = pieces.join('\n')
            if (!text) return
            if (navigator?.clipboard?.writeText) {
                navigator.clipboard.writeText(text)
                return
            }
            const textarea = document.createElement('textarea')
            textarea.value = text
            textarea.style.position = 'fixed'
            textarea.style.left = '-9999px'
            document.body.appendChild(textarea)
            textarea.select()
            document.execCommand('copy')
            document.body.removeChild(textarea)
        },
        startEdit(message) {
            this.$emit('message-edit', { id: message.id, text: message.text || '' })
        },
        scrollToBottom() {
            const el = this.$refs.scrollEl
            if (!el) return
            el.scrollIntoView({ block: 'end', behavior: 'smooth' })
        }
    }
}
</script>
