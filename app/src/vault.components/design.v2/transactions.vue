<template>
    <div class="min-h-screen text-white px-4 pt-3 pb-10">
        <!-- Header -->
        <h1 class="text-[14px] font-semibold mb-4">Activity</h1>

        <!-- Search + Filter -->
        <div class="flex gap-3 mb-6">
            <div class="flex-1 relative">
                <input type="text" placeholder="Search"
                    class="w-full bg-zinc-800 text-sm text-white placeholder-zinc-400 rounded-xl py-3 pl-10 pr-4 focus:outline-none" />
                <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none"
                    stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
            </div>

            <button class="flex items-center gap-2 bg-zinc-800 px-4 rounded-xl text-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M10 6h10M4 6h2m2 6h10M4 12h2m2 6h10M4 18h2" />
                </svg>
                Filter
            </button>
        </div>

        <!-- Transactions -->
        <div v-for="group in groupedTransactions" :key="group.date" class="mb-6">
            <p class="text-sm text-zinc-400 mb-3">{{ group.date }}</p>

            <div class="space-y-4">
                <div v-for="tx in group.items" :key="tx.id" class="flex items-center justify-between">
                    <!-- Left -->
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
                            :class="tx.avatarBg">
                            {{ tx.avatar }}
                        </div>

                        <div>
                            <p class="text-sm font-medium">{{ tx.name }}</p>
                            <p class="text-xs text-zinc-400">
                                {{ tx.type }} • {{ tx.time }}
                                <span v-if="tx.note"> • {{ tx.note }}</span>
                            </p>
                        </div>
                    </div>

                    <!-- Right -->
                    <div class="text-right">
                        <p class="text-sm font-semibold" :class="tx.amount > 0 ? 'text-green-400' : 'text-white'">
                            {{ formatAmount(tx.amount) }}
                        </p>
                        <p class="text-xs text-zinc-500">
                            {{ formatBalance(tx.balance) }}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <!-- View All -->
        <button class="text-purple-400 text-sm font-medium">
            View all transactions →
        </button>
    </div>
</template>

<script>
export default {
    name: "Transactions",
    data() {
        return {
            transactions: [
                {
                    id: 1,
                    date: "24 October, 2024",
                    name: "Costa Quinn",
                    type: "Sent",
                    time: "07:41 PM",
                    amount: -100,
                    balance: 45128,
                    avatar: "C",
                    avatarBg: "bg-zinc-700"
                },
                {
                    id: 2,
                    date: "22 October, 2024",
                    name: "Notion Pro",
                    type: "Sent",
                    time: "12:05 PM",
                    amount: -48,
                    balance: 44645,
                    avatar: "N",
                    avatarBg: "bg-zinc-700"
                },
                {
                    id: 3,
                    date: "4 October, 2024",
                    name: "James O'brien",
                    type: "Received",
                    time: "09:27 PM",
                    note: "Breakfast bill pay back",
                    amount: 50,
                    balance: 44595,
                    avatar: "J",
                    avatarBg: "bg-zinc-700"
                },
                {
                    id: 4,
                    date: "4 October, 2024",
                    name: "Spotify Premium",
                    type: "Sent",
                    time: "01:20 PM",
                    amount: -60,
                    balance: 42095,
                    avatar: "S",
                    avatarBg: "bg-green-600"
                },
                {
                    id: 5,
                    date: "4 October, 2024",
                    name: "Anna Richard",
                    type: "Received",
                    time: "11:11 PM",
                    note: "September salary 2nd half",
                    amount: 2500,
                    balance: 42095,
                    avatar: "A",
                    avatarBg: "bg-zinc-700"
                }
            ]
        };
    },
    computed: {
        groupedTransactions() {
            const groups = {};
            this.transactions.forEach(tx => {
                if (!groups[tx.date]) {
                    groups[tx.date] = [];
                }
                groups[tx.date].push(tx);
            });

            return Object.keys(groups).map(date => ({
                date,
                items: groups[date]
            }));
        }
    },
    methods: {
        formatAmount(value) {
            return `${value > 0 ? "+" : ""}${value.toLocaleString()} USD`;
        },
        formatBalance(value) {
            return `${value.toLocaleString()} USD`;
        }
    }
};
</script>