<template>
    <div class="flex flex-col h-full">
        <!-- Header -->
        <div v-if="false" class="px-2 py-2  border-theme-lux flex items-center justify-between">
            <div class="flex items-center space-x-2">
                <svg class="w-4 h-4 text-emerald-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                    fill="currentColor">
                    <path d="M16.5 7.5h-9v9h9v-9z" />
                    <path fill-rule="evenodd"
                        d="M8.25 2.25A.75.75 0 019 3v.75h2.25V3a.75.75 0 011.5 0v.75H15V3a.75.75 0 011.5 0v.75h.75a3 3 0 013 3v.75H21A.75.75 0 0121 9h-.75v2.25H21a.75.75 0 010 1.5h-.75V15H21a.75.75 0 010 1.5h-.75v.75a3 3 0 01-3 3h-.75V21a.75.75 0 01-1.5 0v-.75h-2.25V21a.75.75 0 01-1.5 0v-.75H9V21a.75.75 0 01-1.5 0v-.75h-.75a3 3 0 01-3-3v-.75H3A.75.75 0 013 15h.75v-2.25H3a.75.75 0 010-1.5h.75V9H3a.75.75 0 010-1.5h.75v-.75a3 3 0 013-3h.75V3a.75.75 0 01.75-.75zM6 6.75A.75.75 0 016.75 6h10.5a.75.75 0 01.75.75v10.5a.75.75 0 01-.75.75H6.75a.75.75 0 01-.75-.75V6.75z"
                        clip-rule="evenodd" />
                </svg>
                <h2 class="text-theme-primary text-sm font-medium">AI Strategy Builder</h2>
            </div>
            <span class="bg-emerald-500/10 text-emerald-500  font-semibold text-[11px] px-2 py-0.5 rounded-full">
                Beta
            </span>
        </div>

        <!-- Chat Interface -->
        <div class=" h-[600px]  overflow-y-auto p-1.5 py-1.5 space-y-4" ref="chatContainer">
            <div v-for="(message, index) in conversation" :key="index" :class="[
                'flex',
                message.role === 'user' ? 'justify-end' : 'justify-start'
            ]">
                <div :class="[
                    'max-w-[99%]  px-0.5 p-1',
                    message.role === 'user'
                        ? '  text-theme-primary '
                        : '  text-theme-primary'
                ]">
                    <div v-if="message.role === 'assistant' && message.code" class="  space-y-2">
                        <p class="text-[12px] ">{{ message.content }}</p>
                        <div class=" w-full rounded-lg overflow-hidden border border-theme-lux flex flex-col ">
                            <div
                                class=" px-2 flex justify-between border-theme-lux  border-b relative  bg-theme-tertiary p-1 ">

                                <span class=""></span>
                                <button @click="copyCode(message.code)"
                                    class=" flex space-x-1 right-2 p-1 rounded-md hover:bg-theme-tertiary transition-colors">
                                    <svg class="w-4 h-4 text-theme-secondary" xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg> <span>Copy</span>
                                </button>
                            </div>

                            <div class=" relative mt-2 rounded-md  p-2">
                               <CodePrint :aicode="message.code" />
                            </div>

                        </div>
            
                    </div>
                    <p v-else class="text-[12px]">{{ message.content }}</p>
                </div>
            </div>
            <div v-if="isTyping" class="flex justify-start">
                <div class="bg-theme-tertiary text-theme-primary rounded-lg p-1.5">
                    <div class="flex space-x-2">
                        <div class="w-2 h-2 bg-theme-secondary rounded-full animate-bounce"></div>
                        <div class="w-2 h-2 bg-theme-secondary rounded-full animate-bounce"
                            style="animation-delay: 0.2s"></div>
                        <div class="w-2 h-2 bg-theme-secondary rounded-full animate-bounce"
                            style="animation-delay: 0.4s"></div>
                    </div>
                </div>
            </div>
        </div>


        <div class=" mx-1.5 sticky bottom-0 z-10 bg-columns  border-gray-200 pt-0 pb-1 ">
            <!-- Textarea -->
            <div class="max-w-4xl mx-auto px-2 sm:px-6 lg:px-0">
                <div v-if="false" class="flex justify-between items-center mb-3">
                    <button type="button" class=" text-[11px] inline-flex justify-center items-center gap-x-1 rounded-lg font-medium 
        text-gray-800 hover:text-blue-600 focus:outline-hidden focus:text-blue-600  
        sm:text-sm  ">
                        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                        </svg>
                        New
                    </button>

                    <button type="button" class="py-0.5 px-2 inline-flex items-center gap-x-2 text-xs font-medium rounded-lg 
                        border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 
                        focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none   ">
                        <svg class="size-3" xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                            fill="currentColor" viewBox="0 0 16 16">
                            <path
                                d="M5 3.5h6A1.5 1.5 0 0 1 12.5 5v6a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 11V5A1.5 1.5 0 0 1 5 3.5z" />
                        </svg>
                        Stop
                    </button>
                </div>

                <!-- Input -->
                <div class="  overflow-hidden relative  bg-theme-tertiary ">
                    <textarea v-model="userInput" @keyup.enter="sendMessage" 
                    class=" text-theme-primary text-[12.6px] bg-transparent   p-3 sm:p-4 pb-12 sm:pb-12 block w-full border-gray-200
         focus:border-blue-500 focus:ring-blue-500 
        disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700
         dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                        placeholder="Describe your trading strategy..."></textarea>

                    <!-- Toolbar -->
                    <div class="absolute bottom-px inset-x-px p-2   dark:bg-neutral-900">
                        <div class="flex flex-wrap justify-between items-center gap-2">
                            <!-- Button Group -->
                            <div class="flex items-center">
                                <!-- Mic Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-gray-100 focus:z-10 focus:outline-hidden focus:bg-gray-100 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect width="18" height="18" x="3" y="3" rx="2" />
                                        <line x1="9" x2="15" y1="15" y2="9" />
                                    </svg>
                                </button>
                                <!-- End Mic Button -->

                                <!-- Attach Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-gray-100 focus:z-10 focus:outline-hidden focus:bg-gray-100 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path
                                            d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                                    </svg>
                                </button>
                                <!-- End Attach Button -->
                            </div>
                            <!-- End Button Group -->

                            <!-- Button Group -->
                            <div class="flex items-center gap-x-1">
                                <!-- Mic Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-gray-100 focus:z-10 focus:outline-hidden focus:bg-gray-100 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                        <line x1="12" x2="12" y1="19" y2="22" />
                                    </svg>
                                </button>
                                <!-- End Mic Button -->

                                <!-- Send Button -->
                                <button @click="sendMessage" class="inline-flex shrink-0 justify-center items-center size-8 rounded-md text-white bg-gray-700
               hover:bg-gray-900 focus:z-10 focus:outline-hidden focus:bg-blue-500">

                                    <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="16"
                                        height="16" fill="currentColor" viewBox="0 0 16 16">
                                        <path
                                            d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471-.47 1.178Z" />
                                    </svg>


                                </button>
                                <!-- End Send Button -->
                            </div>
                            <!-- End Button Group -->
                        </div>
                    </div>
                    <!-- End Toolbar -->
                </div>
                <!-- End Input -->
            </div>
            <!-- End Textarea -->
        </div>


        <!-- Input Area -->
        <div class=" p-2  border-theme-lux">
            <div v-if="false" class="flex space-x-2">
                <input v-model="userInput" @keyup.enter="sendMessage" type="text"
                    placeholder="Describe your trading strategy..."
                    class="flex-1 p-1 px-2 rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary text-[12px] focus:outline-none focus:ring-1 focus:ring-emerald-500">
                <button @click="sendMessage" :disabled="!userInput || isTyping"
                    class="px-2 py-1 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white rounded-lg transition-colors">
                    <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path
                            d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                    </svg>
                </button>
            </div>
            <div v-if="false" class="mt-0 flex justify-between items-center text-xs text-theme-tertiary">
                <div class="flex flex-col  items-start space-x-0 space-y-1 ">
                    <span>Suggested:</span>
                    <span>
                        <div class="flex space-x-1 mb-1 ">
                            <button v-for="(prompt, index) in suggestedPrompts" :key="index" @click="usePrompt(prompt)"
                                class=" text-[10px] px-2 py-1 bg-theme-tertiary hover:bg-theme-lux rounded-md transition-colors">
                                {{ prompt }}
                            </button>
                        </div>
                        <span>{{ remainingTokens }} tokens remaining</span>
                    </span>

                </div>

            </div>
        </div>
    </div>
</template>

<script>

import CodePrint from "./code-print.vue"
export default {
    name: 'Aicoder',
    components: {
        CodePrint,
    },
    data() {
        return {
            userInput: '',
            isTyping: false,
            remainingTokens: 1000,
            conversation: [
                {
                    role: 'assistant',
                    content: 'Hello! I can help you create trading strategies. What kind of strategy would you like to build?',
                }
            ],
            suggestedPrompts: [
                'MACD Strategy',
                'RSI Strategy',
                'Trend Following'
            ],
            mockResponses: [
                {
                    content: "I've created a basic MACD strategy for you. Here's the implementation:",
                    code: `
// Strategy: MACD Crossover
export default {
    name: 'MACD Crossover Strategy',
    timeframe: '1h',
    
    init() {
        this.macd = this.indicator.macd(12, 26, 9)
    },

    onTick() {
        const signal = this.macd.signal
        const main = this.macd.main
        
        if (main > signal) {
            this.buy({ lots: 0.1 })
        } else if (main < signal) {
            this.sell({ lots: 0.1 })
        }
    }
}`
                },
                {
                    content: "Here's a trend-following strategy using moving averages:",
                    code: `
// Strategy: Trend Following
export default {
    name: 'Moving Average Trend',
    timeframe: '4h',
    
    init() {
        this.ma20 = this.indicator.sma(20)
        this.ma50 = this.indicator.sma(50)
    },

    onTick() {
        if (this.ma20.value > this.ma50.value) {
            this.buy({ lots: 0.1 })
        } else {
            this.sell({ lots: 0.1 })
        }
    }
}`
                }
            ]
        }
    },
    methods: {
        async sendMessage() {
            if (!this.userInput || this.isTyping) return

            // Add user message
            this.conversation.push({
                role: 'user',
                content: this.userInput
            })

            // Clear input and scroll to bottom
            this.userInput = ''
            this.scrollToBottom()

            // Simulate AI thinking
            this.isTyping = true
            await this.simulateTyping()

            // Add mock response
            const mockResponse = this.mockResponses[Math.floor(Math.random() * this.mockResponses.length)]
            this.conversation.push({
                role: 'assistant',
                content: mockResponse.content,
                code: mockResponse.code
            })

            this.isTyping = false
            this.remainingTokens -= 100
            this.scrollToBottom()
        },
        async simulateTyping() {
            return new Promise(resolve => setTimeout(resolve, 300))
        },
        scrollToBottom() {
            setTimeout(() => {
                if (this.$refs.chatContainer) {
                    this.$refs.chatContainer.scrollTop = this.$refs.chatContainer.scrollHeight
                }
            }, 100)
        },
        usePrompt(prompt) {
            this.userInput = `Create a ${prompt} strategy`
        },
        copyCode(code) {
            navigator.clipboard.writeText(code)
            // Could add a toast notification here
        }
    }
}
</script>

<style scoped>
/* Use existing theme variables from parent */
</style>
