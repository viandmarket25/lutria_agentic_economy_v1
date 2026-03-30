<template>
    <!-- Crypto Payment & Chat Interface -->
    <div v-if="selectedMessage">
        <div
            class="flex flex-col lg:flex-row h-[calc(100vh-8.3rem)] mt-4 bg-columns border border-theme-lux rounded-lg overflow-hidden">
            <!-- Left Panel - Message List -->
            <div class="w-full lg:w-1/3 border-r border-theme-lux flex flex-col">
                <!-- Header -->
                <div class="p-3 border-b border-theme-lux">
                    <div class="flex items-center justify-between mb-2">
                        <h2 class="text-[13px] font-medium text-theme-primary">Messages</h2>
                        <div class="flex items-center gap-1">
                            <!-- Filter toggle -->
                            <button @click="messageFilter = messageFilter === 'all' ? 'payment' : 'all'" :class="[
                                'px-2 py-1 rounded text-[10px] font-medium transition-colors',
                                messageFilter === 'payment'
                                    ? 'bg-theme-secondary text-theme-primary'
                                    : 'text-theme-secondary hover:text-theme-primary'
                            ]">
                                {{ messageFilter === 'payment' ? 'Payments' : 'All' }}
                            </button>
                        </div>
                    </div>

                    <!-- Search -->
                    <div class="relative">
                        <input v-model="searchQuery" type="text" placeholder="Search..."
                            class="w-full h-7 pl-7 pr-3 bg-theme-tertiary border border-theme-lux rounded text-[11px] text-theme-primary placeholder-theme-secondary focus:outline-none focus:border-theme-primary transition-colors" />
                        <svg class="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-theme-secondary"
                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                <!-- Messages List -->
                <div class="flex-1 overflow-y-auto">
                    <div class="p-1">
                        <div v-for="(message, index) in filteredMessages" :key="message.id"
                            @click="selectMessage(message)" :class="[
                                'group relative p-2 rounded cursor-pointer transition-all duration-150',
                                selectedMessage?.id === message.id
                                    ? 'bg-theme-secondary border border-theme-layout'
                                    : 'hover:bg-theme-tertiary'
                            ]">
                            <!-- Unread dot -->
                            <div v-if="!message.read"
                                class="absolute left-1 top-3 w-1.5 h-1.5 bg-blue-400 rounded-full">
                            </div>

                            <div class="flex items-start gap-2 ml-2">
                                <!-- Avatar -->
                                <div class="relative flex-shrink-0">
                                    <div :class="[
                                        'w-8 h-8 rounded-lg flex items-center justify-center text-white text-[11px] font-medium',
                                        message.type === 'payment'
                                            ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                                            : 'bg-gradient-to-br from-gray-500 to-gray-600'
                                    ]">
                                        {{ message.sender.charAt(0).toUpperCase() }}
                                    </div>
                                    <!-- Payment indicator -->
                                    <div v-if="message.type === 'payment'"
                                        class="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                                        <svg class="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                            <path fill-rule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </div>
                                </div>

                                <!-- Content -->
                                <div class="flex-1 min-w-0">
                                    <div class="flex items-center justify-between mb-1">
                                        <h3 class="text-[12px] font-medium text-theme-primary truncate">{{
                                            message.sender }}
                                        </h3>
                                        <span class="text-[10px] text-theme-secondary">{{ formatDate(message.timestamp)
                                            }}</span>
                                    </div>

                                    <!-- Payment info -->
                                    <div v-if="message.type === 'payment'" class="space-y-1">
                                        <div :class="[
                                            'inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-medium',
                                            message.status === 'sent' ? 'bg-blue-100 text-blue-700' :
                                                message.status === 'claimed' ? 'bg-green-100 text-green-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                        ]">
                                            <div :class="[
                                                'w-1 h-1 rounded-full mr-1',
                                                message.status === 'sent' ? 'bg-blue-500' :
                                                    message.status === 'claimed' ? 'bg-green-500' :
                                                        'bg-yellow-500'
                                            ]"></div>
                                            {{ getStatusText(message.status) }}
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-[12px] font-mono font-semibold"
                                                :class="getAmountColor(message.status)">
                                                {{ formatAmount(message.amount) }} {{ message.token }}
                                            </span>
                                            <div v-if="message.status === 'waiting'"
                                                class="text-[9px] text-yellow-600 bg-yellow-100 px-1 py-0.5 rounded">
                                                Claim
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Regular message -->
                                    <p v-else class="text-[11px] text-theme-secondary line-clamp-2">
                                        {{ message.content }}
                                    </p>
                                </div>
                            </div>

                            <!-- Quick action -->
                            <div v-if="message.type === 'payment' && message.status === 'waiting'"
                                class="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button @click.stop="quickClaim(message)"
                                    class="px-2 py-1 bg-green-500 text-white text-[9px] font-medium rounded hover:bg-green-600 transition-colors">
                                    Claim
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Empty state -->
                    <div v-if="filteredMessages.length === 0"
                        class="flex flex-col items-center justify-center h-full text-center p-6">
                        <div class="w-12 h-12 bg-theme-tertiary rounded-lg flex items-center justify-center mb-3">
                            <svg class="w-6 h-6 text-theme-secondary" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <p class="text-[11px] text-theme-secondary">No messages found</p>
                    </div>
                </div>
            </div>

            <!-- Right Panel - Message Details -->
            <div class="w-full lg:w-2/3 flex flex-col">
                <!-- Header -->
                <div class="p-3 border-b border-theme-lux">
                    <div v-if="selectedMessage" class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div :class="[
                                'w-9 h-9 rounded-lg flex items-center justify-center text-white text-[12px] font-medium',
                                selectedMessage.type === 'payment'
                                    ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                                    : 'bg-gradient-to-br from-gray-500 to-gray-600'
                            ]">
                                {{ selectedMessage.sender.charAt(0).toUpperCase() }}
                            </div>
                            <div>
                                <h2 class="text-[13px] font-medium text-theme-primary">{{ selectedMessage.sender }}</h2>
                                <p class="text-[10px] text-theme-secondary">{{ formatFullDate(selectedMessage.timestamp)
                                    }}
                                </p>
                            </div>
                        </div>

                        <!-- Actions -->
                        <div class="flex items-center gap-1">
                            <button v-if="selectedMessage.type === 'payment'"
                                class="p-1.5 rounded bg-theme-tertiary hover:bg-theme-secondary transition-colors"
                                title="Copy details">
                                <svg class="w-3 h-3 text-theme-primary" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div v-else class="text-center">
                        <h2 class="text-[13px] font-medium text-theme-primary">Select a message</h2>
                        <p class="text-[10px] text-theme-secondary">Choose a conversation to view details</p>
                    </div>
                </div>

                <!-- Content -->
                <div class="flex-1 overflow-y-auto">
                    <div v-if="selectedMessage" class="p-4">
                        <!-- Payment Details -->
                        <div v-if="selectedMessage.type === 'payment'" class="space-y-4">
                            <!-- Status Card -->
                            <div :class="[
                                'p-3 rounded-lg border',
                                selectedMessage.status === 'sent'
                                    ? 'bg-blue-50 border-blue-200' :
                                    selectedMessage.status === 'claimed'
                                        ? 'bg-green-50 border-green-200' :
                                        'bg-yellow-50 border-yellow-200'
                            ]">
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <div :class="[
                                            'w-8 h-8 rounded-lg flex items-center justify-center',
                                            selectedMessage.status === 'sent' ? 'bg-blue-500' :
                                                selectedMessage.status === 'claimed' ? 'bg-green-500' :
                                                    'bg-yellow-500'
                                        ]">
                                            <svg v-if="selectedMessage.status === 'claimed'" class="w-4 h-4 text-white"
                                                fill="currentColor" viewBox="0 0 20 20">
                                                <path fill-rule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                            <svg v-else-if="selectedMessage.status === 'sent'"
                                                class="w-4 h-4 text-white" fill="none" stroke="currentColor"
                                                viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                            </svg>
                                            <svg v-else class="w-4 h-4 text-white" fill="none" stroke="currentColor"
                                                viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 class="text-[12px] font-medium" :class="selectedMessage.status === 'sent' ? 'text-blue-800' :
                                                selectedMessage.status === 'claimed' ? 'text-green-800' :
                                                    'text-yellow-800'">
                                                {{ getStatusText(selectedMessage.status) }}
                                            </h3>
                                            <p class="text-[10px]" :class="selectedMessage.status === 'sent' ? 'text-blue-600' :
                                                selectedMessage.status === 'claimed' ? 'text-green-600' :
                                                    'text-yellow-600'">
                                                {{ getStatusDescription(selectedMessage.status) }}
                                            </p>
                                        </div>
                                    </div>

                                    <!-- Amount -->
                                    <div class="text-right">
                                        <div class="text-[18px] font-mono font-bold"
                                            :class="getAmountColor(selectedMessage.status)">
                                            {{ formatAmount(selectedMessage.amount) }}
                                        </div>
                                        <div class="text-[10px] font-medium" :class="selectedMessage.status === 'sent' ? 'text-blue-600' :
                                            selectedMessage.status === 'claimed' ? 'text-green-600' :
                                                'text-yellow-600'">
                                            {{ selectedMessage.token }}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Transaction Details -->
                            <div class="grid grid-cols-2 gap-3">
                                <div class="bg-theme-tertiary p-3 rounded-lg">
                                    <div class="flex items-center gap-1 mb-1">
                                        <svg class="w-3 h-3 text-theme-secondary" fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <p class="text-[9px] font-medium text-theme-secondary uppercase tracking-wide">
                                            From
                                        </p>
                                    </div>
                                    <p class="text-[11px] font-medium text-theme-primary">{{ selectedMessage.sender }}
                                    </p>
                                    <p class="text-[9px] text-theme-secondary font-mono mt-0.5">{{
                                        truncateAddress(selectedMessage.senderAddress) }}</p>
                                </div>

                                <div class="bg-theme-tertiary p-3 rounded-lg">
                                    <div class="flex items-center gap-1 mb-1">
                                        <svg class="w-3 h-3 text-theme-secondary" fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <p class="text-[9px] font-medium text-theme-secondary uppercase tracking-wide">
                                            To
                                        </p>
                                    </div>
                                    <p class="text-[11px] font-medium text-theme-primary">{{ selectedMessage.recipient
                                        }}
                                    </p>
                                    <p class="text-[9px] text-theme-secondary font-mono mt-0.5">{{
                                        truncateAddress(selectedMessage.recipientAddress) }}</p>
                                </div>
                            </div>

                            <!-- Action Button -->
                            <div v-if="selectedMessage.status === 'waiting'">
                                <button @click="claimPayment(selectedMessage)"
                                    class="w-full py-2.5 px-4 bg-green-500 text-white text-[12px] font-medium rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd"
                                            d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                                            clip-rule="evenodd" />
                                    </svg>
                                    Claim {{ formatAmount(selectedMessage.amount) }} {{ selectedMessage.token }}
                                </button>
                                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-2 mt-2">
                                    <div class="flex items-start gap-2">
                                        <svg class="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor"
                                            viewBox="0 0 20 20">
                                            <path fill-rule="evenodd"
                                                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                                                clip-rule="evenodd" />
                                        </svg>
                                        <div>
                                            <p class="text-[10px] font-medium text-yellow-800">Private Payment</p>
                                            <p class="text-[9px] text-yellow-700 mt-0.5">Use your proof to claim
                                                securely
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div v-else-if="selectedMessage.status === 'sent'" class="text-center py-3">
                                <div class="inline-flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span class="text-[10px] font-medium">Waiting for recipient</span>
                                </div>
                            </div>

                            <!-- Technical Details -->
                            <div class="border-t border-theme-lux pt-3">
                                <h4 class="text-[11px] font-medium text-theme-primary mb-2 flex items-center gap-1">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    Details
                                </h4>
                                <div class="space-y-2 text-[10px]">
                                    <div class="flex justify-between items-center py-1 border-b border-theme-lux">
                                        <span class="text-theme-secondary">TX ID</span>
                                        <span class="font-mono text-theme-primary">{{ truncateHash(selectedMessage.txid)
                                            }}</span>
                                    </div>
                                    <div class="flex justify-between items-center py-1 border-b border-theme-lux">
                                        <span class="text-theme-secondary">Proof</span>
                                        <span class="font-mono text-theme-primary">{{
                                            truncateHash(selectedMessage.proof)
                                            }}</span>
                                    </div>
                                    <div class="flex justify-between items-center py-1">
                                        <span class="text-theme-secondary">Created</span>
                                        <span class="text-theme-primary">{{ formatFullDate(selectedMessage.timestamp)
                                            }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Regular Message -->
                        <div v-else class="space-y-4">
                            <div class="bg-theme-tertiary p-4 rounded-lg">
                                <p class="text-[12px] text-theme-primary leading-relaxed">{{ selectedMessage.content }}
                                </p>
                            </div>

                            <!-- Reply -->
                            <div class="border-t border-theme-lux pt-4">
                                <div class="flex gap-2">
                                    <div
                                        class="w-7 h-7 bg-gray-500 rounded-lg flex items-center justify-center text-white text-[10px] font-medium">
                                        Y
                                    </div>
                                    <div class="flex-1">
                                        <textarea placeholder="Type your reply..."
                                            class="w-full p-2 bg-theme-tertiary border border-theme-lux rounded-lg text-[11px] text-theme-primary placeholder-theme-secondary focus:outline-none focus:border-theme-primary transition-colors resize-none"
                                            rows="2"></textarea>
                                        <div class="flex justify-between items-center mt-2">
                                            <button
                                                class="p-1 rounded bg-theme-tertiary hover:bg-theme-secondary transition-colors">
                                                <svg class="w-3 h-3 text-theme-primary" fill="none"
                                                    stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                                </svg>
                                            </button>
                                            <button
                                                class="px-3 py-1 bg-blue-500 text-white rounded text-[10px] font-medium hover:bg-blue-600 transition-colors">
                                                Send
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Empty State -->
                    <div v-else class="h-full flex flex-col items-center justify-center text-center p-8">
                        <div class="w-16 h-16 bg-theme-tertiary rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-8 h-8 text-theme-secondary" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <h3 class="text-[13px] font-medium text-theme-primary mb-1">Select a conversation</h3>
                        <p class="text-[11px] text-theme-secondary">Choose a message to view details</p>
                    </div>
                </div>
            </div>
            ? 'bg-emerald-50 border-emerald-200' :
            'bg-amber-50 border-amber-200'
            ]">
            <!-- Background pattern -->
            <div class="absolute inset-0 opacity-5">
                <div class="w-full h-full"
                    style="background-image: radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0); background-size: 20px 20px;">
                </div>
            </div>

            <div class="relative flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div :class="[
                        'w-12 h-12 rounded-xl flex items-center justify-center shadow-lg',
                        selectedMessage.status === 'sent' ? 'bg-blue-500' :
                            selectedMessage.status === 'claimed' ? 'bg-emerald-500' :
                                'bg-amber-500'
                    ]">
                        <svg v-if="selectedMessage.status === 'claimed'" class="w-6 h-6 text-white" fill="currentColor"
                            viewBox="0 0 20 20">
                            <path fill-rule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clip-rule="evenodd" />
                        </svg>
                        <svg v-else-if="selectedMessage.status === 'sent'" class="w-6 h-6 text-white" fill="none"
                            stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        <svg v-else class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <h3 class="font-bold text-lg" :class="selectedMessage.status === 'sent' ? 'text-blue-800' :
                            selectedMessage.status === 'claimed' ? 'text-emerald-800' :
                                'text-amber-800'">
                            {{ getStatusText(selectedMessage.status) }}
                        </h3>
                        <p class="text-sm font-medium" :class="selectedMessage.status === 'sent' ? 'text-blue-600' :
                            selectedMessage.status === 'claimed' ? 'text-emerald-600' :
                                'text-amber-600'">
                            {{ getStatusDescription(selectedMessage.status) }}
                        </p>
                    </div>
                </div>

                <!-- Amount Display -->
                <div class="text-right">
                    <div class="text-3xl font-bold" :class="getAmountColor(selectedMessage.status)">
                        {{ formatAmount(selectedMessage.amount) }}
                    </div>
                    <div class="text-sm font-semibold" :class="selectedMessage.status === 'sent' ? 'text-blue-600' :
                        selectedMessage.status === 'claimed' ? 'text-emerald-600' :
                            'text-amber-600'">
                        {{ selectedMessage.token }}
                    </div>
                </div>
            </div>
        </div>

        <!-- Enhanced Payment Details Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-theme-tertiary/20 p-4 rounded-xl border border-theme-lux/30">
                <div class="flex items-center gap-2 mb-2">
                    <svg class="w-4 h-4 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <p class="text-xs font-semibold text-theme-secondary uppercase tracking-wide">From
                    </p>
                </div>
                <p class="font-semibold text-theme-primary">{{ selectedMessage.sender }}</p>
                <p class="text-xs text-theme-secondary/70 mt-1 font-mono">{{
                    truncateAddress(selectedMessage.senderAddress) }}</p>
            </div>

            <div class="bg-theme-tertiary/20 p-4 rounded-xl border border-theme-lux/30">
                <div class="flex items-center gap-2 mb-2">
                    <svg class="w-4 h-4 text-theme-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p class="text-xs font-semibold text-theme-secondary uppercase tracking-wide">To</p>
                </div>
                <p class="font-semibold text-theme-primary">{{ selectedMessage.recipient }}</p>
                <p class="text-xs text-theme-secondary/70 mt-1 font-mono">{{
                    truncateAddress(selectedMessage.recipientAddress) }}</p>
            </div>
        </div>

        <!-- Action Button -->

        <template v-if="selectedMessage">
            <div v-if="selectedMessage.status === 'waiting'" class="space-y-4">
                <button @click="claimPayment(selectedMessage)"
                    class="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-3">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd"
                            d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                            clip-rule="evenodd" />
                    </svg>
                    Claim {{ formatAmount(selectedMessage.amount) }} {{ selectedMessage.token }}
                </button>
                <div class="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div class="flex items-start gap-3">
                        <svg class="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="currentColor"
                            viewBox="0 0 20 20">
                            <path fill-rule="evenodd"
                                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                                clip-rule="evenodd" />
                        </svg>
                        <div>
                            <p class="text-sm font-semibold text-amber-800">Secure Private Payment</p>
                            <p class="text-xs text-amber-700 mt-1">Use your private proof to claim this
                                payment. Keep your proof secure and never share it with others.</p>
                        </div>
                    </div>
                </div>
            </div>
        </template>
        <template v-if="selectedMessage">
            <div v-if="selectedMessage.status === 'sent'" class="text-center py-6">
                <div class="inline-flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-xl">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span class="text-sm font-medium">Waiting for recipient to claim</span>
                </div>
            </div>
        </template>


        <!-- Transaction Details -->
        <div v-if="false" class="border-t border-theme-lux/30 pt-6">
            <h4 class="font-semibold text-theme-primary mb-4 flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Transaction Details
            </h4>
            <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-theme-lux/20">
                    <span class="text-theme-secondary font-medium">Transaction ID</span>
                    <span class="font-mono text-theme-primary">{{ truncateHash(selectedMessage.txid)
                        }}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-theme-lux/20">
                    <span class="text-theme-secondary font-medium">Proof Hash</span>
                    <span class="font-mono text-theme-primary">{{ truncateHash(selectedMessage.proof)
                        }}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                    <span class="text-theme-secondary font-medium">Created</span>
                    <span class="text-theme-primary">{{ formatFullDate(selectedMessage.timestamp)
                        }}</span>
                </div>
            </div>
        </div>

        <!-- Regular Message Display -->
        <div v-if="false" class="space-y-6">
            <div class="bg-theme-tertiary/20 p-6 rounded-2xl border border-theme-lux/30">
                <p class="text-theme-primary whitespace-pre-wrap leading-relaxed">{{ selectedMessage.content
                    }}</p>
            </div>

            <!-- Reply section -->
            <div class="border-t border-theme-lux/30 pt-6">
                <div class="flex gap-3">
                    <div
                        class="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl flex items-center justify-center text-white font-semibold">
                        Y
                    </div>
                    <div class="flex-1">
                        <textarea placeholder="Type your reply..."
                            class="w-full p-3 bg-theme-tertiary/30 border border-theme-lux/50 rounded-xl text-theme-primary placeholder-theme-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all resize-none"
                            rows="3"></textarea>
                        <div class="flex justify-between items-center mt-3">
                            <div class="flex items-center gap-2">
                                <button
                                    class="p-2 rounded-lg bg-theme-tertiary hover:bg-theme-secondary transition-colors">
                                    <svg class="w-4 h-4 text-theme-primary" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                    </svg>
                                </button>
                            </div>
                            <button
                                class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
                                Send Reply
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Enhanced Empty State -->
        <div v-if="false" class="h-full flex flex-col items-center justify-center text-center p-12">
            <div
                class="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
                <svg class="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            <h3 class="text-xl font-semibold text-theme-primary mb-2">Select a conversation</h3>
            <p class="text-theme-secondary/70 max-w-sm">Choose a message or payment from the list to view
                details and take actions.</p>
        </div>





    </div>
</template>

<script>

import tokens from "@/data/tokens";
console.log(tokens)
import dropdownTokens from "../micros/dropdown.tokens.vue";

import desktopMoneySend from './desktop.money.send.vue';
import copy from '../micros/copy.vue';

import moneyClaimQuick from "./money.claim.quick.vue";
import moneySendQuickFlat from "./money.send.quick.flat.vue";
import moneySendQuick from './money.send.quick.vue';
import Create from './create.vue';
export default {
    name: 'Transfers',

    props: {
        callback: {
            type: Function,
            required: false,
        },
        vaults: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    name: 'Tokyo Growth',
                    strategy: 'High Yield Strategy',
                    apy: 12.3,
                    roi: 12.3,
                    tvl: 500000,
                    depositCap: 1000000,
                    balance: 250.00,
                    status: 'Open',
                    lockedUpTime: 30,
                    lockedUntil: Date.now() + 86400000 * 30,
                    logo: 'https://img.daisyui.com/images/profile/demo/2@94.webp'
                },

            ]
        }
    },
    components: {
        moneyClaimQuick,
        moneySendQuickFlat,
        dropdownTokens,
        desktopMoneySend,
        copy,
        moneySendQuick,
        Create
    },
    async mounted() {
        this.vaults ? this.loading = false : this.loading = true;
        setTimeout(() => {
            this.loading = false;
        }, 2400)

        console.log(this.GLOBAL_PROGRAM_INSTANCE)
        this.connection = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection


    },
    data() {
        return {
            selectedToken: 0,
            tokens: tokens,
            gainsPanel: 'all',
            loading: true,
            gridCols: 'grid-cols-[320px_120px_120px_140px_160px_170px_180px]',
            headers: ['Vault', 'Description', 'ROI', 'Lockup / Locked Until', 'TVL / Cap', 'Your Balance', 'Age'],
            currentPage: 1,
            itemsPerPage: 16,
            filters: {
                search: '',
                status: 'all',
                performance: 'all',
                minTvl: '',
                maxTvl: '',
                sortBy: 'createdAt',
                sortDesc: true
            },
            selectedMessage: {
                id: 1,
                sender: 'Alice Johnson',
                type: 'payment',
                status: 'sent',
                amount: 250.00,
                token: 'USDC',
                recipient: 'Bob Smith',
                senderAddress: 'PrIIBIjANBg7Zx9qKQKWLAoGrBaCkqJA4CgHbEMBdpQ',
                recipientAddress: 'BobSmithWalletAddressHere123456789',
                timestamp: new Date(Date.now() - 3600000).toISOString(),
                txid: 'tx_abc123def456',
                proof: 'proof_xyz789uvw012',
                read: true
            },
            messageFilter: 'all', // 'all' or 'payment'
            searchQuery: '',
            messages: [
                {
                    id: 1,
                    sender: 'Alice Johnson',
                    type: 'payment',
                    status: 'sent',
                    amount: 250.00,
                    token: 'USDC',
                    recipient: 'Bob Smith',
                    senderAddress: 'PrIIBIjANBg7Zx9qKQKWLAoGrBaCkqJA4CgHbEMBdpQ',
                    recipientAddress: 'BobSmithWalletAddressHere123456789',
                    timestamp: new Date(Date.now() - 3600000).toISOString(),
                    txid: 'tx_abc123def456',
                    proof: 'proof_xyz789uvw012',
                    read: true
                },
                {
                    id: 2,
                    sender: 'Charlie Brown',
                    type: 'payment',
                    status: 'waiting',
                    amount: 75.50,
                    token: 'USDC',
                    recipient: 'You',
                    senderAddress: 'CharlieWalletAddressHere123456789',
                    recipientAddress: 'YourWalletAddressHere123456789',
                    timestamp: new Date(Date.now() - 7200000).toISOString(),
                    txid: 'tx_def456ghi789',
                    proof: 'proof_uvw012rst345',
                    read: false
                },
                {
                    id: 3,
                    sender: 'Diana Prince',
                    type: 'payment',
                    status: 'claimed',
                    amount: 500.00,
                    token: 'USDC',
                    recipient: 'You',
                    senderAddress: 'DianaWalletAddressHere123456789',
                    recipientAddress: 'YourWalletAddressHere123456789',
                    timestamp: new Date(Date.now() - 86400000).toISOString(),
                    txid: 'tx_ghi789jkl012',
                    proof: 'proof_rst345opq678',
                    read: true
                },
                {
                    id: 4,
                    sender: 'Ethan Hunt',
                    type: 'message',
                    content: 'Hey, can you send me the report when you get a chance?',
                    timestamp: new Date(Date.now() - 10800000).toISOString(),
                    read: true
                },
                {
                    id: 5,
                    sender: 'Fiona Glenanne',
                    type: 'payment',
                    status: 'waiting',
                    amount: 120.75,
                    token: 'USDC',
                    recipient: 'You',
                    senderAddress: 'FionaWalletAddressHere123456789',
                    recipientAddress: 'YourWalletAddressHere123456789',
                    timestamp: new Date(Date.now() - 14400000).toISOString(),
                    txid: 'tx_jkl012mno345',
                    proof: 'proof_opq678lmn901',
                    read: false
                },
                {
                    id: 6,
                    sender: 'Game of Thrones Fan',
                    type: 'message',
                    content: 'Just finished watching the latest episode, what did you think?',
                    timestamp: new Date(Date.now() - 18000000).toISOString(),
                    read: true
                },
                {
                    id: 7,
                    sender: 'Henry Cavill',
                    type: 'payment',
                    status: 'sent',
                    amount: 300.00,
                    token: 'USDC',
                    recipient: 'Mike Chen',
                    senderAddress: 'HenryWalletAddressHere123456789',
                    recipientAddress: 'MikeWalletAddressHere123456789',
                    timestamp: new Date(Date.now() - 21600000).toISOString(),
                    txid: 'tx_mno345pqr678',
                    proof: 'proof_lmn901ijk234',
                    read: true
                }
            ]
        };
    },
    computed: {
        hasActiveFilters() {
            return this.filters.search !== '' ||
                this.filters.status !== 'all' ||
                this.filters.performance !== 'all' ||
                this.filters.minTvl !== '' ||
                this.filters.maxTvl !== ''
        },
        filteredMessages() {
            let filtered = [...this.messages];

            // Apply search filter
            if (this.searchQuery) {
                const searchTerm = this.searchQuery.toLowerCase();
                filtered = filtered.filter(message =>
                    message.sender?.toLowerCase().includes(searchTerm) ||
                    message.content?.toLowerCase().includes(searchTerm) ||
                    (message.type === 'payment' && message.amount?.toString().includes(searchTerm))
                );
            }

            // Apply message type filter
            if (this.messageFilter === 'payment') {
                filtered = filtered.filter(message => message.type === 'payment');
            }

            // Sort by timestamp (newest first)
            filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

            return filtered;
        },
        safeSelectedMessage() {
            return this.selectedMessage || {};
        },
        filteredVaults() {
            let filtered = [...this.vaults]

            // Apply search filter
            if (this.filters.search) {
                const searchTerm = this.filters.search.toLowerCase()
                filtered = filtered.filter(vault =>
                    vault.name?.toLowerCase().includes(searchTerm) ||
                    vault.strategy?.toLowerCase().includes(searchTerm) ||
                    vault.symbol?.toLowerCase().includes(searchTerm)
                )
            }

            // Apply status filter
            if (this.filters.status !== 'all') {
                filtered = filtered.filter(vault => vault.status === this.filters.status)
            }

            // Apply performance filter
            if (this.filters.performance !== 'all') {
                if (this.filters.performance === 'profitable') {
                    filtered = filtered.filter(vault => vault.roi > 0)
                } else if (this.filters.performance === 'losing') {
                    filtered = filtered.filter(vault => vault.roi < 0)
                }
            }

            // Apply TVL range filter
            if (this.filters.minTvl !== '') {
                const minTvl = parseFloat(this.filters.minTvl)
                if (!isNaN(minTvl)) {
                    filtered = filtered.filter(vault => vault.tvl >= minTvl)
                }
            }
            if (this.filters.maxTvl !== '') {
                const maxTvl = parseFloat(this.filters.maxTvl)
                if (!isNaN(maxTvl)) {
                    filtered = filtered.filter(vault => vault.tvl <= maxTvl)
                }
            }

            // Apply sorting
            filtered.sort((a, b) => {
                const aVal = a[this.filters.sortBy]
                const bVal = b[this.filters.sortBy]
                const modifier = this.filters.sortDesc ? -1 : 1

                if (typeof aVal === 'string') {
                    return aVal.localeCompare(bVal) * modifier
                }
                return (aVal - bVal) * modifier
            })

            return filtered
        },
        paginatedVaults() {
            const start = (this.currentPage - 1) * this.itemsPerPage
            const end = start + this.itemsPerPage
            return this.filteredVaults.slice(start, end)
        },
        totalPages() {
            return Math.ceil(this.filteredVaults.length / this.itemsPerPage)
        },
        startIndex() {
            return (this.currentPage - 1) * this.itemsPerPage
        },
        endIndex() {
            return Math.min(this.startIndex + this.itemsPerPage, this.filteredVaults.length)
        },
        visiblePages() {
            const pages = []
            const total = this.totalPages
            const current = this.currentPage

            if (total <= 7) {
                for (let i = 1; i <= total; i++) {
                    pages.push(i)
                }
            } else {
                if (current <= 4) {
                    for (let i = 1; i <= 5; i++) {
                        pages.push(i)
                    }
                    pages.push('...')
                    pages.push(total)
                } else if (current >= total - 3) {
                    pages.push(1)
                    pages.push('...')
                    for (let i = total - 4; i <= total; i++) {
                        pages.push(i)
                    }
                } else {
                    pages.push(1)
                    pages.push('...')
                    for (let i = current - 1; i <= current + 1; i++) {
                        pages.push(i)
                    }
                    pages.push('...')
                    pages.push(total)
                }
            }

            return pages.filter(page => page !== '...' || pages.indexOf(page) === pages.lastIndexOf(page))
        }
    },
    methods: {
        formatNumber(num) {
            if (num >= 1000000) {
                return (num / 1000000).toFixed(1) + 'M';
            } else if (num >= 1000) {
                return (num / 1000).toFixed(0) + 'k';
            }
            return num.toString();
        },
        async refreshVaults() {
            this.loading = true
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                this.$emit('refresh-vaults')
            } catch (error) {
                console.error('Error refreshing vaults:', error)
            } finally {
                this.loading = false
            }
        },
        clearAllFilters() {
            this.filters = {
                search: '',
                status: 'all',
                performance: 'all',
                minTvl: '',
                maxTvl: '',
                sortBy: 'createdAt',
                sortDesc: true
            }
            this.currentPage = 1
        },
        goToPage(page) {
            if (page >= 1 && page <= this.totalPages && page !== '...') {
                this.currentPage = page
            }
        },
        selectMessage(message) {
            this.selectedMessage = message;
            // Mark message as read when selected
            if (message && !message.read) {
                const index = this.messages.findIndex(m => m.id === message.id);
                if (index !== -1) {
                    this.messages[index].read = true;
                }
            }
        },
        formatDate(dateString) {
            const date = new Date(dateString);
            const now = new Date();
            const diffMs = now - date;
            const diffHours = Math.floor(diffMs / 3600000);
            const diffDays = Math.floor(diffMs / 86400000);

            if (diffDays > 0) {
                return `${diffDays}d ago`;
            } else if (diffHours > 0) {
                return `${diffHours}h ago`;
            } else {
                return 'Just now';
            }
        },
        formatFullDate(dateString) {
            if (!dateString) return '';
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        },
        formatAmount(amount) {
            if (!amount && amount !== 0) return '0.00';
            return new Intl.NumberFormat('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(amount);
        },
        getStatusText(status) {
            if (!status) return '';
            const statusMap = {
                'sent': 'Payment Sent',
                'claimed': 'Successfully Claimed',
                'waiting': 'Awaiting Claim'
            };
            return statusMap[status] || status;
        },
        getStatusDescription(status) {
            if (!status) return '';
            const descriptionMap = {
                'sent': 'Waiting for recipient to claim',
                'claimed': 'Payment has been claimed',
                'waiting': 'Ready to claim with proof'
            };
            return descriptionMap[status] || '';
        },
        getAmountColor(status) {
            if (!status) return 'text-theme-primary';
            const colorMap = {
                'sent': 'text-blue-600',
                'claimed': 'text-emerald-600',
                'waiting': 'text-amber-600'
            };
            return colorMap[status] || 'text-theme-primary';
        },
        truncateAddress(address) {
            if (!address) return 'N/A';
            return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
        },
        truncateHash(hash) {
            if (!hash) return 'N/A';
            return `${hash.substring(0, 8)}...${hash.substring(hash.length - 8)}`;
        },
        async quickClaim(message) {
            // Quick claim action from hover button
            await this.claimPayment(message);
        },
        async claimPayment(message) {
            // Simulate claiming a payment
            console.log('Claiming payment:', message);
            // In a real implementation, this would call the actual claim function
            this.$emit('show-toast', {
                type: 'success',
                message: 'Payment claimed successfully!'
            });

            // Update the message status
            const index = this.messages.findIndex(m => m.id === message.id);
            if (index !== -1) {
                this.messages[index].status = 'claimed';
                if (this.selectedMessage && this.selectedMessage.id === message.id) {
                    this.selectedMessage.status = 'claimed';
                }
            }
        },
        launchConfetti(event) { }
    }
}
</script>

<style scoped>
/* Line clamp utility */
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Enhanced animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes scaleIn {
    from {
        opacity: 0;
        transform: scale(0.95);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

/* Message item animations */
.message-item {
    animation: fadeInUp 0.3s ease-out;
}

.message-item:nth-child(1) {
    animation-delay: 0.05s;
}

.message-item:nth-child(2) {
    animation-delay: 0.1s;
}

.message-item:nth-child(3) {
    animation-delay: 0.15s;
}

.message-item:nth-child(4) {
    animation-delay: 0.2s;
}

.message-item:nth-child(5) {
    animation-delay: 0.25s;
}

/* Payment status animations */
.status-indicator {
    animation: scaleIn 0.2s ease-out;
}

/* Hover effects */
.message-hover-effect {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.message-hover-effect:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Custom scrollbar */
.custom-scrollbar::-webkit-scrollbar {
    width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(156, 163, 175, 0.3);
    border-radius: 3px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(156, 163, 175, 0.5);
}

/* Transfer Drop-in Animation */
.transfer-drop-enter-active {
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    animation: dropIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.transfer-drop-enter-from {
    opacity: 0;
    transform: translateY(-50px) scale(0.8);
}

.transfer-drop-enter-to {
    opacity: 1;
    transform: translateY(0) scale(1);
}

.transfer-drop-move {
    transition: transform 0.5s ease;
}

/* Individual transfer item animation */
.transfer-item {
    animation: slideInFromTop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Keyframes for drop-in effect */
@keyframes dropIn {
    0% {
        opacity: 0;
        transform: translateY(-60px) scale(0.85);
        filter: blur(4px);
    }

    50% {
        opacity: 0.8;
        transform: translateY(10px) scale(0.95);
        filter: blur(2px);
    }

    100% {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

@keyframes slideInFromTop {
    0% {
        opacity: 0;
        transform: translateY(-40px) rotateX(-90deg);
        filter: blur(3px);
    }

    60% {
        opacity: 0.7;
        transform: translateY(5px) rotateX(0deg);
        filter: blur(1px);
    }

    100% {
        opacity: 1;
        transform: translateY(0) rotateX(0deg);
        filter: blur(0);
    }
}

/* Container for staggered animations */
.transfer-items-container {
    position: relative;
}

/* Hover effects for transfer items */
.transfer-item:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Mobile optimization */
@media (max-width: 768px) {
    .transfer-drop-enter-active {
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .transfer-item {
        animation: slideInFromTop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
}
</style>