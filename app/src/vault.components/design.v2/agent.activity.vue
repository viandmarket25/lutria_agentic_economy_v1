<template>
    <div class="w-full font-sans">
        <!-- Header -->
        <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <div class="flex items-center justify-between">
                <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">Trading Activity</h2>
                <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span class="text-xs text-gray-500 dark:text-gray-400">Live</span>
                </div>
            </div>
        </div>
        
        <!-- Activity List -->
        <div class="divide-y divide-gray-200 dark:divide-gray-700">
            <div 
                v-for="(activity, index) in activities" 
                :key="activity.timestamp + activity.symbol"
                class="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
                <div class="flex items-start justify-between">
                    <!-- Left: Action Details -->
                    <div class="flex-1">
                        <div class="flex items-center space-x-3 mb-1">
                            <!-- Action Type Badge -->
                            <span 
                                :class="getTypeBadgeClass(activity.type)" 
                                class="px-2 py-1 text-xs font-medium rounded"
                            >
                                {{ getActivityTypeLabel(activity.type) }}
                            </span>
                            
                            <!-- Symbol -->
                            <span class="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {{ activity.symbol }}
                            </span>
                            
                            <!-- Status -->
                            <span 
                                :class="getStatusBadgeClass(activity.status)" 
                                class="px-2 py-1 text-xs rounded"
                            >
                                {{ activity.status }}
                            </span>
                        </div>
                        
                        <!-- Action Details -->
                        <div class="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <span v-if="activity.type === 'buy_order' || activity.type === 'sell_order' || activity.type === 'stop_loss'">
                                {{ activity.amount }} {{ activity.symbol.split('/')[0] }} @ ${{ activity.price.toLocaleString() }}
                            </span>
                            <span v-else-if="activity.type === 'position_update'">
                                Position: {{ activity.amount }} {{ activity.symbol.split('/')[0] }}
                            </span>
                            <span v-else-if="activity.type === 'portfolio_update'">
                                Portfolio: ${{ activity.total.toLocaleString() }}
                            </span>
                            <span v-else-if="activity.type === 'signal'">
                                Signal: ${{ activity.price.toLocaleString() }}
                            </span>
                        </div>
                        
                        <!-- Strategy and Confidence -->
                        <div class="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                            <span>{{ activity.strategy.replace('_', ' ') }}</span>
                            <span>•</span>
                            <span :class="getConfidenceColor(activity.confidence)">
                                {{ (activity.confidence * 100).toFixed(0) }}% confidence
                            </span>
                        </div>
                        
                        <!-- Reasoning -->
                        <div class="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                            {{ activity.notes }}
                        </div>
                    </div>
                    
                    <!-- Right: Time and P&L -->
                    <div class="text-right">
                        <!-- Time -->
                        <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">
                            {{ formatTime(activity.timestamp) }}
                        </div>
                        
                        <!-- P&L -->
                        <div v-if="activity.profitLoss !== null" class="text-sm font-medium">
                            <span :class="activity.profitLoss >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
                                {{ activity.profitLoss >= 0 ? '+' : '' }}${{ activity.profitLoss.toLocaleString() }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Empty State -->
        <div v-if="!activities.length" class="px-4 py-8 text-center">
            <div class="text-gray-400 dark:text-gray-500">
                <svg class="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
                <p class="text-sm">No trading activity yet</p>
            </div>
        </div>
    </div>
</template>

<script>

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import agentActivity from "@/data/agent.activity";
import dayjs from "dayjs";

export default {
    name: "agentActivity",
    components: {
        Badge,
        Button, 
        Spinner,
    },
    async mounted() {

    },
    data() {
        return {
            activities: agentActivity
        }
    },
    methods: {
        formatTime(timestamp) {
            return timestamp ? dayjs(timestamp).format("HH:mm") : "";
        },
        
        formatDateTime(timestamp) {
            return timestamp ? dayjs(timestamp).format("HH:mm • D MMM, YYYY") : "";
        },
        
        getActivityIcon(type) {
            switch (type) {
                case 'buy_order': return 'B';
                case 'sell_order': return 'S';
                case 'stop_loss': return 'SL';
                case 'signal': return '!';
                case 'position_update': return 'P';
                case 'portfolio_update': return 'P';
                default: return '?';
            }
        },
        
        getActivityTypeLabel(type) {
            switch (type) {
                case 'buy_order': return 'BUY';
                case 'sell_order': return 'SELL';
                case 'stop_loss': return 'STOP LOSS';
                case 'signal': return 'SIGNAL';
                case 'position_update': return 'POSITION';
                case 'portfolio_update': return 'PORTFOLIO';
                default: return type.replace('_', ' ').toUpperCase();
            }
        },
        
        getActivityIconClass(type) {
            switch (type) {
                case 'buy_order': return 'bg-green-500 border-green-600';
                case 'sell_order': return 'bg-red-500 border-red-600';
                case 'stop_loss': return 'bg-orange-500 border-orange-600';
                case 'signal': return 'bg-blue-500 border-blue-600';
                case 'position_update': return 'bg-purple-500 border-purple-600';
                case 'portfolio_update': return 'bg-indigo-500 border-indigo-600';
                default: return 'bg-gray-500 border-gray-600';
            }
        },
        
        getTypeBadgeClass(type) {
            switch (type) {
                case 'buy_order': return 'bg-green-900/50 text-green-300 border border-green-700/50';
                case 'sell_order': return 'bg-red-900/50 text-red-300 border border-red-700/50';
                case 'stop_loss': return 'bg-orange-900/50 text-orange-300 border border-orange-700/50';
                case 'signal': return 'bg-blue-900/50 text-blue-300 border border-blue-700/50';
                case 'position_update': return 'bg-purple-900/50 text-purple-300 border border-purple-700/50';
                case 'portfolio_update': return 'bg-indigo-900/50 text-indigo-300 border border-indigo-700/50';
                default: return 'bg-gray-900/50 text-gray-300 border border-gray-700/50';
            }
        },
        
        getStatusBadgeClass(status) {
            switch (status) {
                case 'executed': return 'bg-green-900/30 text-green-400 border border-green-700/30';
                case 'pending': return 'bg-yellow-900/30 text-yellow-400 border border-yellow-700/30';
                case 'triggered': return 'bg-red-900/30 text-red-400 border border-red-700/30';
                case 'alert': return 'bg-blue-900/30 text-blue-400 border border-blue-700/30';
                case 'active': return 'bg-purple-900/30 text-purple-400 border border-purple-700/30';
                case 'summary': return 'bg-indigo-900/30 text-indigo-400 border border-indigo-700/30';
                case 'warning': return 'bg-orange-900/30 text-orange-400 border border-orange-700/30';
                default: return 'bg-gray-900/30 text-gray-400 border border-gray-700/30';
            }
        },
        
        getConfidenceColor(confidence) {
            if (confidence >= 0.9) return 'text-green-400';
            if (confidence >= 0.7) return 'text-yellow-400';
            if (confidence >= 0.5) return 'text-orange-400';
            return 'text-red-400';
        },
        
        getRowAnimationClass(activity) {
            const now = Date.now();
            const activityTime = activity.timestamp;
            const isRecent = (now - activityTime) < 300000; // 5 minutes
            
            if (isRecent) {
                return 'animate-pulse';
            }
            return '';
        },
        
        getDecisionBorderClass(activity) {
            switch (activity.type) {
                case 'buy_order': return 'border-l-green-500/50';
                case 'sell_order': return 'border-l-red-500/50';
                case 'stop_loss': return 'border-l-orange-500/50';
                case 'signal': return 'border-l-blue-500/50';
                case 'position_update': return 'border-l-purple-500/50';
                case 'portfolio_update': return 'border-l-indigo-500/50';
                default: return 'border-l-gray-500/50';
            }
        },
        
        getReasoningBorderClass(activity) {
            switch (activity.type) {
                case 'buy_order': return 'border-l-green-400';
                case 'sell_order': return 'border-l-red-400';
                case 'stop_loss': return 'border-l-orange-400';
                case 'signal': return 'border-l-blue-400';
                case 'position_update': return 'border-l-purple-400';
                case 'portfolio_update': return 'border-l-indigo-400';
                default: return 'border-l-gray-400';
            }
        },
        
        getTrendColor(trend) {
            switch (trend) {
                case 'bullish': return 'text-green-400';
                case 'bearish': return 'text-red-400';
                case 'consolidating': return 'text-yellow-400';
                case 'volatile': return 'text-orange-400';
                case 'extended': return 'text-purple-400';
                case 'mixed': return 'text-blue-400';
                case 'stable': return 'text-green-300';
                default: return 'text-neutral-300';
            }
        },
        
        getVolatilityColor(volatility) {
            switch (volatility) {
                case 'very low': return 'text-green-400';
                case 'low': return 'text-green-300';
                case 'medium': return 'text-yellow-400';
                case 'high': return 'text-orange-400';
                case 'very high': return 'text-red-400';
                default: return 'text-neutral-300';
            }
        },
        
        getSentimentColor(sentiment) {
            switch (sentiment) {
                case 'positive': return 'text-green-400';
                case 'negative': return 'text-red-400';
                case 'neutral': return 'text-yellow-400';
                case 'mixed': return 'text-blue-400';
                case 'cautious': return 'text-orange-400';
                case 'stable': return 'text-green-300';
                default: return 'text-neutral-300';
            }
        },
    },
};
</script>

<style scoped>
/* Scrollbar Styling */
.flex-1::-webkit-scrollbar {
    width: 6px;
}

.flex-1::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 3px;
}

.flex-1::-webkit-scrollbar-thumb {
    background-color: #4b5563;
    border-radius: 3px;
}

.flex-1::-webkit-scrollbar-thumb:hover {
    background-color: #6b7280;
}

/* Firefox */
.flex-1 {
    scrollbar-width: thin;
    scrollbar-color: #4b5563 transparent;
}

/* Activity Row Animations */
.activity-row {
    transition: all 0.2s ease;
}

.activity-row:hover {
    transform: translateX(2px);
}

/* Pulse animation for recent activities */
@keyframes subtle-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.8; }
}

.animate-pulse {
    animation: subtle-pulse 2s infinite;
}

/* Confidence indicator animation */
.confidence-indicator {
    animation: confidence-pulse 3s infinite;
}

@keyframes confidence-pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}

/* Type icon hover effects */
.activity-row:hover .type-icon {
    transform: scale(1.05);
    transition: transform 0.2s ease;
}

/* AI Thinking Animation */
@keyframes thinking-pulse {
    0%, 100% { 
        opacity: 0.3;
        transform: scale(0.8);
    }
    50% { 
        opacity: 1;
        transform: scale(1.2);
    }
}

.animate-thinking {
    animation: thinking-pulse 1.5s infinite;
}

/* Decision Process Step Animation */
@keyframes step-appear {
    0% {
        opacity: 0;
        transform: translateX(-10px);
    }
    100% {
        opacity: 1;
        transform: translateX(0);
    }
}

.decision-step {
    animation: step-appear 0.3s ease-out forwards;
}

.decision-step:nth-child(1) { animation-delay: 0.1s; }
.decision-step:nth-child(2) { animation-delay: 0.3s; }
.decision-step:nth-child(3) { animation-delay: 0.5s; }
.decision-step:nth-child(4) { animation-delay: 0.7s; }
.decision-step:nth-child(5) { animation-delay: 0.9s; }

/* Market Analysis Glow */
.market-analysis-item {
    transition: all 0.3s ease;
}

.market-analysis-item:hover {
    background: rgba(59, 130, 246, 0.1);
    transform: translateY(-1px);
}

/* Streaming Animation */
@keyframes stream-flow {
    0% {
        transform: translateX(-100%);
        opacity: 0;
    }
    50% {
        opacity: 0.7;
    }
    100% {
        transform: translateX(100%);
        opacity: 0;
    }
}

.animate-stream {
    animation: stream-flow 3s infinite;
}

/* Indicator Badge Animation */
.indicator-badge {
    transition: all 0.2s ease;
}

.indicator-badge:hover {
    transform: scale(1.05);
    box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
}

/* Smooth transitions for all interactive elements */
* {
    transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
</style>