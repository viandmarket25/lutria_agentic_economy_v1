<template>
    <div class="toast-example p-6 space-y-4">
        <h2 class="text-xl font-bold mb-4">Custom Toast Examples</h2>

        <div class="space-y-2">
            <h3 class="font-semibold">Deposit Toasts</h3>
            <div class="flex gap-2">
                <button @click="showDepositLoading" class="px-4 py-2 bg-blue-500 text-white rounded">
                    Deposit Loading
                </button>
                <button @click="showDepositSuccess" class="px-4 py-2 bg-green-500 text-white rounded">
                    Deposit Success
                </button>
                <button @click="showDepositError" class="px-4 py-2 bg-red-500 text-white rounded">
                    Deposit Error
                </button>
            </div>
        </div>

        <div class="space-y-2">
            <h3 class="font-semibold">Withdrawal Toasts</h3>
            <div class="flex gap-2">
                <button @click="showWithdrawalLoading" class="px-4 py-2 bg-blue-500 text-white rounded">
                    Withdrawal Loading
                </button>
                <button @click="showWithdrawalSuccess" class="px-4 py-2 bg-green-500 text-white rounded">
                    Withdrawal Success
                </button>
                <button @click="showWithdrawalError" class="px-4 py-2 bg-red-500 text-white rounded">
                    Withdrawal Error
                </button>
            </div>
        </div>

        <div class="space-y-2">
            <h3 class="font-semibold">Sound Controls</h3>
            <div class="flex gap-2 flex-wrap">
                <button @click="playDepositSound" class="px-3 py-2 bg-green-600 text-white rounded text-sm">
                    🎵 Deposit Sound
                </button>
                <button @click="playWithdrawalSound" class="px-3 py-2 bg-blue-600 text-white rounded text-sm">
                    🎵 Withdrawal Sound
                </button>
                <button @click="playErrorSound" class="px-3 py-2 bg-red-600 text-white rounded text-sm">
                    🎵 Error Sound
                </button>
                <button @click="playProcessingSound" class="px-3 py-2 bg-gray-600 text-white rounded text-sm">
                    🎵 Processing Sound
                </button>
            </div>
        </div>

        <div class="space-y-2">
            <h3 class="font-semibold">Using Event Emitter (Your Current System)</h3>
            <div class="flex gap-2">
                <button @click="emitDepositSuccess" class="px-4 py-2 bg-purple-500 text-white rounded">
                    Emit Deposit Success
                </button>
                <button @click="emitWithdrawalError" class="px-4 py-2 bg-orange-500 text-white rounded">
                    Emit Withdrawal Error
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { useCustomToasts } from '@/composables/useCustomToasts'

export default {
    name: 'ToastExample',
    data() {
        return {
            customToasts: useCustomToasts()
        }
    },
    methods: {
        // Direct usage of custom toasts
        showDepositLoading() {
            this.customToasts.showDepositToast.loading({
                amount: 2.5,
                token: 'SOL',
                description: 'Confirming your deposit on the blockchain...'
            })

            // Simulate success after 3 seconds to show auto-dismiss
            setTimeout(() => {
                this.customToasts.showDepositToast.success({
                    amount: 2.5,
                    token: 'SOL',
                    txHash: '5KJp7z8qN9rM3xY4vW2nE8fH6gL1sA9cB3dR7tU4pQ6mN8oV',
                    description: 'Your SOL has been successfully deposited to your vault'
                })
            }, 3000)
        },

        showDepositSuccess() {
            this.customToasts.showDepositToast.success({
                amount: 2.5,
                token: 'SOL',
                txHash: '5KJp7z8qN9rM3xY4vW2nE8fH6gL1sA9cB3dR7tU4pQ6mN8oV',
                description: 'Your SOL has been successfully deposited to your vault'
            })
        },

        showDepositError() {
            this.customToasts.showDepositToast.error({
                amount: 2.5,
                token: 'SOL',
                description: 'Transaction failed due to insufficient network fees'
            })
        },

        showWithdrawalLoading() {
            this.customToasts.showWithdrawalToast.loading({
                amount: 1.8,
                token: 'SOL',
                address: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
                description: 'Processing your withdrawal request...'
            })

            // Simulate success after 3 seconds to show auto-dismiss
            setTimeout(() => {
                this.customToasts.showWithdrawalToast.success({
                    amount: 1.8,
                    token: 'SOL',
                    address: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
                    txHash: '3Hp8qN9rM5KJp7z8xY4vW2nE8fH6gL1sA9cB3dR7tU4pQ6mN8oV',
                    description: 'Your SOL has been sent to your wallet'
                })
            }, 3000)
        },

        showWithdrawalSuccess() {
            this.customToasts.showWithdrawalToast.success({
                amount: 1.8,
                token: 'SOL',
                address: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
                txHash: '3Hp8qN9rM5KJp7z8xY4vW2nE8fH6gL1sA9cB3dR7tU4pQ6mN8oV',
                description: 'Your SOL has been sent to your wallet'
            })
        },

        showWithdrawalError() {
            this.customToasts.showWithdrawalToast.error({
                amount: 1.8,
                token: 'SOL',
                address: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
                description: 'Insufficient balance for withdrawal'
            })
        },

        // Using your existing event emitter system
        emitDepositSuccess() {
            this.emitter.emit('deposit-success', {
                amount: 5.0,
                token: 'SOL',
                txHash: '7Np9qM8rL4KJp6z7xY3vW1nE7fH5gL0sA8cB2dR6tU3pQ5mN7oV',
                description: 'Deposit completed via event emitter'
            })
        },

        emitWithdrawalError() {
            this.emitter.emit('withdrawal-error', {
                amount: 3.2,
                token: 'SOL',
                address: '8VzCXwAbmkg7ZTaNMqTxvQRAyrYzDsGXdLVK8zYtAVVM',
                description: 'Network congestion caused withdrawal to fail'
            })
        },

        // Sound testing methods
        playDepositSound() {
            this.customToasts.sounds.playDepositSuccess()
        },

        playWithdrawalSound() {
            this.customToasts.sounds.playWithdrawalSuccess()
        },

        playErrorSound() {
            this.customToasts.sounds.playError()
        },

        playProcessingSound() {
            this.customToasts.sounds.playProcessing()
        }
    }
}
</script>