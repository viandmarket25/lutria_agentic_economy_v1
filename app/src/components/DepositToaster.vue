<template>
    <div class="deposit-toast-content">
        <div class="toast-icon">
            <svg v-if="type === 'success'" class="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2">
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg v-else-if="type === 'error'" class="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <div v-else class="loading-spinner">
                <div class="spinner"></div>
            </div>
        </div>

        <div class="toast-content">
            <div class="toast-title">{{ title }}</div>
            <div v-if="description" class="toast-description">{{ description }}</div>
            <div v-if="amount" class="toast-amount">{{ formatAmount(amount) }}</div>
            <div v-if="txHash" class="toast-tx">
                <a :href="getExplorerUrl(txHash)" target="_blank" class="tx-link">
                    View Transaction
                    <svg class="external-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15,3 21,3 21,9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                </a>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'DepositToaster',
    props: {
        type: {
            type: String,
            required: true,
            validator: value => ['success', 'error', 'loading'].includes(value)
        },
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            default: ''
        },
        amount: {
            type: [String, Number],
            default: null
        },
        token: {
            type: String,
            default: 'SOL'
        },
        txHash: {
            type: String,
            default: ''
        }
    },
    methods: {
        formatAmount(amount) {
            if (!amount) return '';
            const num = parseFloat(amount);
            return `+${num.toLocaleString()} ${this.token}`;
        },
        getExplorerUrl(hash) {
            return `https://solscan.io/tx/${hash}`;
        }
    }
}
</script>

<style scoped>
.deposit-toast-content {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    min-width: 320px;
    padding: 2px 0;
}

.toast-icon {
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.success-icon {
    color: #059669;
    width: 22px;
    height: 22px;
    stroke-width: 2.5;
}

.error-icon {
    color: #dc2626;
    width: 22px;
    height: 22px;
    stroke-width: 2.5;
}

.loading-spinner {
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.spinner {
    width: 18px;
    height: 18px;
    border: 2.5px solid #e5e7eb;
    border-top: 2.5px solid #3b82f6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.toast-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
}

.toast-title {
    font-weight: 600;
    font-size: 12px;
    line-height: 1.3;
    color: inherit;
    margin: 0;
    letter-spacing: -0.01em;
}

.toast-description {
    font-size: 11px;
    line-height: 1.4;
    opacity: 0.75;
    margin: 0;
    color: inherit;
}

.toast-amount {
    font-size: 11px;
    font-weight: 700;
    color: #059669;
    margin: 2px 0 0 0;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
}

.toast-tx {
    margin-top: 8px;
}

.tx-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    color: #29aabb;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.15s ease;
    padding: 2px 0;
    border-radius: 3px;
}

.tx-link:hover {
    color: #1e8d95;
    text-decoration: underline;
    text-underline-offset: 2px;
}

.external-link {
    width: 13px;
    height: 13px;
    stroke-width: 2;
}

/* Dark theme adjustments */
:global([data-sonner-theme='dark']) .spinner {
    border-color: #374151;
    border-top-color: #60a5fa;
}

:global([data-sonner-theme='dark']) .toast-description {
    opacity: 0.65;
}

:global([data-sonner-theme='dark']) .toast-amount {
    color: #10b981;
}

:global([data-sonner-theme='dark']) .success-icon {
    color: #10b981;
}

:global([data-sonner-theme='dark']) .error-icon {
    color: #f87171;
}

:global([data-sonner-theme='dark']) .tx-link {
    color: #60a5fa;
}

:global([data-sonner-theme='dark']) .tx-link:hover {
    color: #93c5fd;
}
</style>