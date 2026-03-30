<template>
    <!-- Payment Timeline -->
    <div>
        <!-- Timeline -->
        <div class=" py-5 px-4">
            <!-- Heading -->
            <div class="ps-2 my-2 first:mt-0">
                <h3 class="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
                    1 Aug, 2023
                </h3>
            </div>
            <!-- End Heading -->

            <!-- Item -->
            <div class="flex gap-x-3 relative group rounded-lg ">
                <a class="z-1 absolute inset-0" href="#"></a>

                <!-- Icon -->
                <div
                    class="relative last:after:hidden after:absolute after:top-0 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700 dark:group-hover:after:bg-neutral-600">
                    <div class="relative z-10 size-7 flex justify-center items-center">
                        <div
                            class="size-2 rounded-full bg-white border-2 border-gray-300 group-hover:border-gray-600 dark:bg-neutral-800 dark:border-neutral-600 dark:group-hover:border-neutral-600">
                        </div>
                    </div>
                </div>
                <!-- End Icon -->

                <!-- Right Content -->
                <div class="grow p-2 pb-8">

                    <p class="mt-1 text-sm text-gray-600 dark:text-neutral-400">

                        <label
                            class="text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                            <br />INSTRUCTIONS:<br />
                            1. Save proof file in a secure location<br />
                            2. Share the proof key ONLY with the intended recipient<br />
                            3. The recipient will use the proof key to claim funds when ready<br />
                            4. Do not lose this file - funds cannot be recovered without it<br /><br />
                            SECURITY NOTES:<br />
                            - This proof is unique to this transaction<br />
                            - Store it securely like a password<br />
                            - Keep backups in multiple safe locations
                        </label>
                    </p>
                    <button type="button"
                        class="mt-1 -ms-1 p-1 relative z-10 inline-flex items-center gap-x-2 text-xs rounded-lg border border-transparent text-gray-500 hover:bg-white hover:shadow-2xs disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-800">
                        <img class="shrink-0 size-4 rounded-full"
                            src="https://images.unsplash.com/photo-1659482633369-9fe69af50bfb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8auto=format&fit=facearea&facepad=3&w=320&h=320&q=80"
                            alt="Avatar">
                        James Collins
                    </button>
                </div>
                <!-- End Right Content -->
            </div>
            <!-- End Item -->

            <!-- Heading -->
            <div class="ps-2 my-2 first:mt-0">
                <h3 class="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
                    31 Jul, 2023
                </h3>
            </div>
            <!-- End Heading -->

            <!-- Item -->
            <div class="flex gap-x-3 relative group rounded-lg hover:bg-gray-100 dark:hover:bg-white/10">
                <a class="z-1 absolute inset-0" href="#"></a>

                <!-- Icon -->
                <div
                    class="relative last:after:hidden after:absolute after:top-0 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700 dark:group-hover:after:bg-neutral-600">
                    <div class="relative z-10 size-7 flex justify-center items-center">
                        <div
                            class="size-2 rounded-full bg-white border-2 border-gray-300 group-hover:border-gray-600 dark:bg-neutral-800 dark:border-neutral-600 dark:group-hover:border-neutral-600">
                        </div>
                    </div>
                </div>
                <!-- End Icon -->

                <!-- Right Content -->
                <div class="grow p-2 pb-8">
                    <h3 class="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                        Take a break ⛳️
                    </h3>
                    <p class="mt-1 text-sm text-gray-600 dark:text-neutral-400">
                        Just chill for now... 😉
                    </p>
                </div>
                <!-- End Right Content -->
            </div>
            <!-- End Item -->
        </div>
        <!-- End Timeline -->
    </div>
    <!-- End Payment Timeline -->
</template>

<script>

import tokens from "@/data/tokens";
console.log(tokens)
import dropdownTokens from "../micros/dropdown.tokens.vue";

import ACCOUNTS from "../../libs/lutria_agent_sdk_v1/getters/accounts"

import desktopMoneySend from './desktop.money.send.vue';
import copy from '../micros/copy.vue';

import moneyClaimQuick from "./money.claim.quick.vue";
import moneySendQuickFlat from "./money.send.quick.flat.vue";
import moneySendQuick from './money.send.quick.vue';
import Create from './create.vue';
export default {
    name: 'MoneyTimeline',

    props: {
        callback: {
            type: Function,
            required: false,
        },
        transactions: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    type: 'sent',
                    amount: 250,
                    token: 'USDC',
                    status: 'pending',
                    timestamp: Date.now(),
                    recipient: 'Anonymous',
                    description: 'Private payment sent to recipient. Awaiting claim.'
                },
                {
                    id: 2,
                    type: 'claimed',
                    amount: 100,
                    token: 'SOL',
                    status: 'completed',
                    timestamp: Date.now() - 3600000,
                    sender: 'Alex Chen',
                    description: 'Successfully claimed private payment from vault.'
                },
                {
                    id: 3,
                    type: 'received',
                    amount: 75,
                    token: 'USDT',
                    status: 'ready_to_claim',
                    timestamp: Date.now() - 7200000,
                    sender: 'Maria Santos',
                    description: 'New private payment available for claim in your vault.'
                }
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
        this.transactions ? this.loading = false : this.loading = true;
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
            loading: true,
            currentPage: 1,
            itemsPerPage: 16,
            transactionFilter: 'all', // 'all', 'sent', 'received', 'claimed'
            searchQuery: '',
        };
    },
    computed: {
        filteredTransactions() {
            let filtered = this.transactions;

            if (this.transactionFilter !== 'all') {
                filtered = filtered.filter(tx => tx.type === this.transactionFilter);
            }

            if (this.searchQuery) {
                filtered = filtered.filter(tx =>
                    tx.description.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                    tx.token.toLowerCase().includes(this.searchQuery.toLowerCase())
                );
            }

            return filtered;
        },

        groupedTransactions() {
            const grouped = {};
            this.filteredTransactions.forEach(tx => {
                const date = new Date(tx.timestamp);
                const dateKey = date.toDateString();
                if (!grouped[dateKey]) {
                    grouped[dateKey] = [];
                }
                grouped[dateKey].push(tx);
            });
            return grouped;
        }
    },
    methods: {
        getStatusColor(status) {
            const colors = {
                'pending': 'yellow',
                'completed': 'green',
                'ready_to_claim': 'blue',
                'failed': 'red'
            };
            return colors[status] || 'gray';
        },

        getStatusText(status) {
            const texts = {
                'pending': 'Pending Claim',
                'completed': 'Completed',
                'ready_to_claim': 'Ready to Claim',
                'failed': 'Failed'
            };
            return texts[status] || 'Unknown';
        },

        getTypeIcon(type) {
            const icons = {
                'sent': 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
                'claimed': 'M7 10v12l5-3 5 3V10M15 5.5 12 3l-3 2.5v5l3-2.5 3 2.5v-5Z',
                'received': 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5ZM12 5L8 21l4-7 4 7-4-16',
                'vault_created': 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.27 6.96 12 12.01 20.73 6.96M12 22.08V12'
            };
            return icons[type] || icons['sent'];
        },

        formatAmount(amount, token) {
            return `${amount} ${token}`;
        },

        formatDate(timestamp) {
            const date = new Date(timestamp);
            const today = new Date();
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);

            if (date.toDateString() === today.toDateString()) {
                return 'Today';
            } else if (date.toDateString() === yesterday.toDateString()) {
                return 'Yesterday';
            } else {
                return date.toLocaleDateString('en-US', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                });
            }
        }
    }
}
</script>

<style scoped></style>