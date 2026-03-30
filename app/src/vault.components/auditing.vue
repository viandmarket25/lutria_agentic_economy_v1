<template>


    <!---- vaultSelected ? 'px-1' : 'px-2'
    
      lg:bg-[radial-gradient(circle_at_bottom_left,#ffffff04_5%,transparent_26%),radial-gradient(circle_at_top_right,#ffffff04_15%,transparent_46%)]
    bg-size-[2.95em_2.95em]


    -->


    <div class="
  
    select-none h-screen overflow-scroll lg:px-0 ">

        <!---
        <div v-if="vaultSelected" class=" w-[300px]  left-0 top-20 fixed flex flex-1 flex-col gap-4 p-4">
            <div class="mx-auto h-[100vh] w-full max-w-3xl rounded-xl bg-columns ">
                <UserTransactions />
            </div>
        </div>

        <div v-if="vaultSelected" class=" w-[300px] right-0 top-20 fixed flex flex-1 flex-col gap-4 p-4">

            <div class="mx-auto h-[100vh] w-full max-w-3xl rounded-xl bg-columns " />
        </div>
  
        v-if="currentView=='detail'" 
        bg-[#f4f4f4]
        bg-theme-secondary
        divide-x-theme-table  border-theme-table
             <div class="flex flex-1 flex-col gap-4 p-4">
            <div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50">      
            </div>
            <div class="mx-auto h-[100vh] w-full max-w-3xl rounded-xl bg-muted/50" />
        </div>
        -->





        <span v-if="false && vaultSelected" class="  lg:px-2 lg:px-4 border-theme-layout flex lg:flex-col flex-col ">
            <div class="  gap-x-3 flex justify-start items-start ">
                <span class=" w-full flex flex-col">
                    <div v-if="vaultSelected" class=" flex flex-1 flex-col gap-4 gap-y-3 p-0 ">
                        <div :class="` ${maxw} rounded-${STYLE_CONFIG.rounded}`"
                            class=" lg:border-b-0   py-0 mt-0  mb-0  mx-auto  w-full   ">
                            <queryAuditing :vaults="vaults" :callback="(vault, index) => {
                                loadingDetails = true
                                selectedVault = vault
                                loadingDetails = false
                                vaultSelected = true
                            }" />
                        </div>
                        <span v-if="false" :class="maxw" class="  gap-x-2 flex mx-auto  w-full   ">
                            <GrowthChart class=" w-full  " />
                        </span>
                    </div>
                </span>
            </div>
        </span>
    </div>
</template>

<script>

import queryAuditing from './design.v2/query.auditing.vue';
import { Calendar, Home, Inbox, Search, Settings } from 'lucide-vue-next'



import {



    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
} from '@/components/ui/sidebar'


import transfers from "./design.v2/transfers.vue";
import desktopMoneySend from "./design.v2/desktop.money.send.vue";
import moneySend from "./design.v2/money.send.vue";
import moneyReceive from "./design.v2/money.receive.vue";
import Topup from "./design.v2/topup.vue";
import Create from "./design.v2/create.vue";
import Withdraw from "./design.v2/withdraw.vue";
import Deposit from "./design.v2/deposit.vue"
import Talk from "./design.v2/talk.vue";
import PnlCalendar from "./design.v2/pnl.calendar.vue";
import UserTransactions from "./design.v2/transactions.vue"
import AvatarVault from "./design.v2/avatar.vault.vue";
import GrowthChart from "./design.v2/growth.chart.vue"
import { vaultStore } from "@/stores/vaults.js";
import Copy from "./micros/copy.vue"
import VaultTable from "./table.vue"
import TVL from "./micros/tvl.vue";

export default {
    name: "Vaults",
    components: {

        queryAuditing,
        Sidebar,
        SidebarContent,
        SidebarFooter,
        SidebarGroup,
        SidebarGroupContent,
        SidebarGroupLabel,
        SidebarHeader,
        SidebarInset,
        SidebarMenu,
        SidebarMenuButton,
        SidebarMenuItem,
        SidebarProvider,
        SidebarRail,
        SidebarTrigger,
        transfers,
        desktopMoneySend,
        moneySend,
        moneyReceive,

        Topup,

        Create,
        Withdraw,
        Deposit,
        Talk,
        PnlCalendar,
        UserTransactions,
        AvatarVault,

        GrowthChart,

        Copy,

        VaultTable,
        TVL,

    },
    data() {
        return {
            items: [
                {
                    title: 'Home',
                    url: '#',
                    icon: Home,
                },
                {
                    title: 'Inbox',
                    url: '#',
                    icon: Inbox,
                },
                {
                    title: 'Calendar',
                    url: '#',
                    icon: Calendar,
                },
                {
                    title: 'Search',
                    url: '#',
                    icon: Search,
                },
                {
                    title: 'Settings',
                    url: '#',
                    icon: Settings,
                },
            ],

            maxw: 'max-w-full',

            primaryPanel: 'performance',
            loadingDetails: false,
            vaultStateStore: vaultStore(),
            walletConnected: true,
            selectedVault: null,
            vaultSelected: false,
            currentView: 'detail', // list, detail
            loading: false,
            dropdownOpen: null,
            showCreateVault: false,
            showTransferModal: false,
            showDepositModal: false,
            showWithdrawModal: false,
            showConfirmDialog: false,
            selectedVault: null,
            confirmDialog: {
                title: '',
                message: '',
                confirmText: '',
                action: null
            },
            filters: {
                search: '',
                status: 'all',
                performance: 'all',
                sortBy: 'createdAt',
                sortDesc: true
            },
            newVault: {
                name: '',
                strategy: '',
                symbol: '',
                initialDeposit: '',
                maxDrawdown: 20,
                positionSize: 2,
                autoRebalance: true
            },
            availableStrategies: [
                {
                    value: 'MA Crossover',
                    name: 'MA Crossover',
                    description: 'Moving average signals',
                    risk: 'Medium',
                    gradient: 'bg-gradient-to-br from-orange-500 to-yellow-600'
                },
                {
                    value: 'RSI Scalper',
                    name: 'RSI Scalper',
                    description: 'High-frequency scalping',
                    risk: 'High',
                    gradient: 'bg-gradient-to-br from-blue-500 to-purple-600'
                },
                {
                    value: 'Grid Bot',
                    name: 'Grid Bot',
                    description: 'Range-bound trading',
                    risk: 'Low',
                    gradient: 'bg-gradient-to-br from-emerald-500 to-teal-600'
                },
                {
                    value: 'Momentum',
                    name: 'Momentum',
                    description: 'Trend following',
                    risk: 'High',
                    gradient: 'bg-gradient-to-br from-purple-500 to-pink-600'
                },
                {
                    value: 'Mean Reversion',
                    name: 'Mean Reversion',
                    description: 'Counter-trend strategy',
                    risk: 'Medium',
                    gradient: 'bg-gradient-to-br from-cyan-500 to-blue-600'
                },
                {
                    value: 'Arbitrage',
                    name: 'Arbitrage',
                    description: 'Cross-exchange profits',
                    risk: 'Low',
                    gradient: 'bg-gradient-to-br from-green-500 to-emerald-600'
                }
            ],
            availableSymbols: [
                { value: 'BTCUSD', name: 'BTC', price: '$67,234' },
                { value: 'ETHUSD', name: 'ETH', price: '$3,456' },
                { value: 'SOLUSD', name: 'SOL', price: '$178' },
                { value: 'XRPUSD', name: 'XRP', price: '$0.52' },
                { value: 'ADAUSD', name: 'ADA', price: '$0.45' },
                { value: 'DOTUSD', name: 'DOT', price: '$6.78' },
                { value: 'LINKUSD', name: 'LINK', price: '$14.23' },
                { value: 'AVAXUSD', name: 'AVAX', price: '$28.45' }
            ],
            transfer: {
                fromVault: '',
                toVault: '',
                amount: ''
            },
            deposit: {
                amount: '',
                source: ''
            },
            depositSources: [
                {
                    value: 'wallet',
                    name: 'Main Wallet',
                    description: 'Available: $12,450.67',
                    icon: 'WalletIcon'
                },
                {
                    value: 'bank',
                    name: 'Bank Account',
                    description: 'Chase ****1234',
                    icon: 'BankIcon'
                },
                {
                    value: 'card',
                    name: 'Credit Card',
                    description: 'Visa ****5678',
                    icon: 'CreditCardIcon'
                }
            ],
            withdraw: {
                amount: '',
                destination: ''
            },
            withdrawDestinations: [
                {
                    value: 'wallet',
                    name: 'Main Wallet',
                    description: 'Instant transfer'
                },
                {
                    value: 'bank',
                    name: 'Bank Account',
                    description: 'Chase ****1234 • 1-2 business days'
                }
            ],
            vaults: [

            ]
        };
    },

    computed: {
        activeVaults() {
            return this.vaults.filter(vault => vault.status === 'active')
        },
        selectedFromVault() {
            return this.vaults.find(vault => vault.id === this.transfer.fromVault)
        },
        selectedToVault() {
            return this.vaults.find(vault => vault.id === this.transfer.toVault)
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
                    filtered = filtered.filter(vault => vault.totalPnL > 0)
                } else if (this.filters.performance === 'losing') {
                    filtered = filtered.filter(vault => vault.totalPnL < 0)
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
        }
    },

    methods: {
        toggleDropdown(index) {
            this.dropdownOpen = this.dropdownOpen === index ? null : index
        },

        async refreshVaults() {
            this.loading = true
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                // Simulate refreshing data
                this.vaults.forEach(vault => {
                    if (vault.status === 'active') {
                        vault.lastActivity = Date.now()
                    }
                })
            } catch (error) {
                console.error('Error refreshing vaults:', error)
            } finally {
                this.loading = false
            }
        },

        exportVaults() {
            const csv = this.convertToCSV(this.filteredVaults)
            const blob = new Blob([csv], { type: 'text/csv' })
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = 'vaults.csv'
            a.click()
            window.URL.revokeObjectURL(url)
        },

        convertToCSV(data) {
            const headers = ['Vault Name', 'Strategy', 'Symbol', 'Balance', 'Daily P&L', 'Total P&L', 'ROI', 'Status', 'Created']
            const rows = data.map(vault => [
                vault.name,
                vault.strategy,
                vault.symbol,
                vault.balance,
                vault.dailyPnL,
                vault.totalPnL,
                `${vault.roi}%`,
                vault.status,
                this.formatDate(vault.createdAt)
            ])
            return [headers, ...rows].map(row => row.join(',')).join('\n')
        },

        createVault() {
            const vault = {
                id: `vault-${Date.now()}`,
                name: this.newVault.name,
                strategy: this.newVault.strategy,
                symbol: this.newVault.symbol,
                balance: parseFloat(this.newVault.initialDeposit),
                dailyPnL: 0,
                totalPnL: 0,
                roi: 0,
                currency: 'USDT',
                status: 'active',
                createdAt: Date.now(),
                lastActivity: Date.now()
            }

            this.vaults.unshift(vault)
            this.showCreateVault = false
            this.newVault = { name: '', strategy: '', symbol: '', initialDeposit: '' }
        },

        transferFunds() {
            const fromVault = this.vaults.find(v => v.id === this.transfer.fromVault)
            const toVault = this.vaults.find(v => v.id === this.transfer.toVault)
            const amount = parseFloat(this.transfer.amount)

            if (fromVault && toVault && amount > 0 && fromVault.balance >= amount) {
                fromVault.balance -= amount
                toVault.balance += amount

                this.showTransferModal = false
                this.transfer = { fromVault: '', toVault: '', amount: '' }
            }
        },

        openDepositModal(vault) {
            this.selectedVault = vault
            this.showDepositModal = true
            this.dropdownOpen = null
        },

        depositFunds() {
            const amount = parseFloat(this.deposit.amount)
            if (this.selectedVault && amount > 0) {
                this.selectedVault.balance += amount
                this.selectedVault.lastActivity = Date.now()

                this.showDepositModal = false
                this.deposit = { amount: '', source: '' }
                this.selectedVault = null
            }
        },

        openWithdrawModal(vault) {
            this.selectedVault = vault
            this.showWithdrawModal = true
            this.dropdownOpen = null
        },

        withdrawFunds() {
            const amount = parseFloat(this.withdraw.amount)
            if (this.selectedVault && amount > 0 && this.selectedVault.balance >= amount) {
                this.selectedVault.balance -= amount
                this.selectedVault.lastActivity = Date.now()

                this.showWithdrawModal = false
                this.withdraw = { amount: '', destination: '' }
                this.selectedVault = null
            }
        },

        viewVaultDetails(vault) {
            // Emit event or navigate to vault details
            this.$emit('view-vault-details', vault)
            this.dropdownOpen = null
        },

        pauseVault(vault) {
            vault.status = vault.status === 'active' ? 'paused' : 'active'
            vault.lastActivity = Date.now()
            this.dropdownOpen = null
        },

        editVault(vault) {
            // Open edit modal or navigate to edit page
            console.log('Edit vault:', vault)
            this.dropdownOpen = null
        },

        confirmCloseVault(vault) {
            this.confirmDialog = {
                title: 'Close Vault',
                message: `Are you sure you want to close "${vault.name}"? This will withdraw all funds and permanently close the vault.`,
                confirmText: 'Close Vault',
                action: () => {
                    this.closeVault(vault)
                    this.showConfirmDialog = false
                }
            }
            this.showConfirmDialog = true
            this.dropdownOpen = null
        },

        closeVault(vault) {
            vault.status = 'closed'
            vault.balance = 0
            vault.lastActivity = Date.now()
        },

        formatCurrency(amount) {
            const sign = amount >= 0 ? '+' : ''
            return `${sign}$${Math.abs(amount).toFixed(2)}`
        },

        formatNumber(num) {
            return new Intl.NumberFormat('en-US', {
                notation: 'compact',
                maximumFractionDigits: 2
            }).format(num)
        },

        formatDate(timestamp) {
            return new Date(timestamp).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            })
        }
    },

    mounted() {
        // Auto-refresh every 30 seconds
        this.refreshInterval = setInterval(() => {
            if (!this.loading) {
                this.refreshVaults()
            }
        }, 30000)

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.relative')) {
                this.dropdownOpen = null
            }
        })

        // -----
        this.vaults = this.vaultStateStore.vaults;

        for (let i = 0; i < 20; i++) {
            //this.vaults.push([...this.vaults])
            //  for (const v of this.vaults) { this.vaults.push(v) }

        }

        this.selectedVault = this.vaults[0];
        this.vaultSelected = true;

    },

    beforeUnmount() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval)
        }
    }
};
</script>

<style>
/* Remove arrows in number input - Chrome, Safari, Edge, Opera */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

/* Firefox */
input[type='number'] {
    -moz-appearance: textfield;
}

/* Custom animations for status indicators */
@keyframes pulse {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.5;
    }
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
