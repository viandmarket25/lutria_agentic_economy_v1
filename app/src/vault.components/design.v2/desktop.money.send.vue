<template>
    <div class="">
        <Dialog v-model:open="open">
            <DialogTrigger as-child>
                <span class="  gap-y-1 flex flex-col justify-center items-center ">
                    <button variant="outline"
                        class=" mr-1 h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold border px-2 py-1 text-[12px] font-medium rounded-xl transition-all duration-200">
                        <!-- text-[#db2777] -->
                        <svg class="text-red-400 w-6 h-6 inline-flex" width="40" height="40" viewBox="0 0 40 40"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                fill="currentColor" />
                        </svg>
                    </button>
                    <button v-if="false" variant="outline"
                        class=" border flex border-theme-layout  bg-theme-tertiary text-theme-primary font-semibold  px-1.5 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                        <svg class="  w-4 h-4 text-red-400 " xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                    </button>
                </span>
            </DialogTrigger>
            <DialogContent class=" lg:rounded-0 overflow-hidden p-0 md:max-h-[500px] md:max-w-[500px] lg:max-w-[540px]">

                <main class=" pb-2 flex h-[420px] flex-1 flex-col overflow-hidden">
                    <header
                        class="flex h-10 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                        <div class=" text-[13px] font-semibold flex items-center gap-2 px-4">
                            <BreadcrumbLink href="#">
                                Send
                            </BreadcrumbLink>
                        </div>
                    </header>
                    <div class=" h-[200px]  flex flex-1 flex-col gap-4 overflow-y-auto p-0.5 pt-0">

                    </div>
                </main>
            </DialogContent>
        </Dialog>
    </div>
</template>
<script>


import { ref } from "vue"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"


import AvatarVault from "./avatar.vault.vue";
import { Minus, Plus } from 'lucide-vue-next'

import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer'


import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'

export default {
    name: 'Deposit',
    props: {
        selectedVault: {
            type: Object,
            required: true,
        },
        vaultId: {
            type: String,
            required: true
        },
        _vault: {
            type: Object,
            required: true
        }
    },
    components: {
        AvatarVault,
        Minus, Plus,
        Drawer,
        DrawerClose,
        DrawerContent,
        DrawerDescription,
        DrawerFooter,
        DrawerHeader,
        DrawerTitle,
        DrawerTrigger,
        //   InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupTextarea,
        Dialog,
        DialogClose,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
    },

    data() {
        return {
            errors: {
                depositCap: ''

            },
            form: {
                depositCap: ''


            },
            balance: {
                shares: 0,
                usdc: 0,
                userUsdc: 0,
                walletUsdc: 0,
            },
            activeFundType: 'deposit',
            // ===========
            depositAmount: '',
            recipientAddress: '',
            isAnimating: false,
            vault: {
                name: '',
                fees: {
                    deposit: 0,
                    management: 0,
                    performance: 0
                },
                userBalance: 0
            }
        }
    },
    async mounted() {
        console.log(this.selectedVault)
        this.vault = {
            ...this.selectedVault,
            ...this.vault
        }
        console.log(this.vault)
        //  alert(this.themeStateStore.theme)
        console.log('this.GLOBAL_PROGRAM_INSTANCE====', this.GLOBAL_PROGRAM_INSTANCE);
        await this.getVault();
        this.updateBalance();
    },
    methods: {

        async updateBalance() {
            const b = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.getUserVaultBalance(this.vaultId);
            const ub = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.getSplTokenBalance();
            this.balance.shares = b.shares;
            this.balance.userUsdc = b.userUsdc;
            this.balance.walletUsdc = ub.uiAmount;
            console.log(b, ub)
        },
        async getVault() {
            const vault = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.getVault(this.vaultId);
            console.log(vault)
        },
        async executeSend() {
            console.log(this.GLOBAL_PROGRAM_INSTANCE)

            // Validate amount
            if (!this.depositAmount || parseFloat(this.depositAmount) <= 0) {
                alert('Please enter a valid send amount')
                return
            }

            // Validate recipient address
            if (!this.recipientAddress || this.recipientAddress.trim() === '') {
                alert('Please enter a recipient wallet address')
                return
            }

            // Basic Solana address validation (44 characters)
            if (this.recipientAddress.length !== 44) {
                alert('Please enter a valid Solana wallet address (44 characters)')
                return
            }

            // Here you would integrate with your blockchain transfer logic
            // For now, we'll log the transaction details
            console.log(`Sending ${this.depositAmount} USDC to ${this.recipientAddress}`)

            // Call the transfer method with recipient address
            await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.transfer(
                this.vaultId,
                Number(this.depositAmount),
                this.recipientAddress
            );
        },
        // ========================
        handleKeypadInput(value) {
            // Animation trigger
            this.triggerAnimation();
            // Handle decimal point
            if (value === '.') {
                if (this.depositAmount.includes('.')) {
                    return; // Only one decimal point allowed
                }
                if (this.depositAmount === '') {
                    this.depositAmount = '0.';
                    return;
                }
            }

            // Handle numbers
            if (value !== '.') {
                if (this.depositAmount === '0') {
                    this.depositAmount = value;
                    return;
                }

                // Check if we already have 2 decimal places
                if (this.depositAmount.includes('.')) {
                    const decimalPart = this.depositAmount.split('.')[1];
                    if (decimalPart && decimalPart.length >= 2) {
                        return; // Limit to 2 decimal places
                    }
                }
            }

            this.depositAmount += value;
        },

        handleBackspace() {
            this.triggerAnimation();

            if (this.depositAmount.length > 0) {
                this.depositAmount = this.depositAmount.slice(0, -1);

                // If we deleted the last character, set to empty string
                if (this.depositAmount === '') {
                    this.depositAmount = '';
                }
            }
        },

        triggerAnimation() {
            this.isAnimating = true;
            setTimeout(() => {
                this.isAnimating = false;
            }, 100);
        },

        updateDepositAmountUsd() {
            // Simple conversion assuming 1:1 for USDC
            const numAmount = parseFloat(this.depositAmount) || 0
            this.depositAmountUsd = numAmount.toFixed(2)
        },

        formatDate(dateString) {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            })
        },
        getTransactionTypeColor(type) {
            switch (type) {
                case 'Deposit':
                    return 'text-green-600'
                case 'Withdraw':
                    return 'text-red-600'
                case 'Swap':
                    return 'text-blue-600'
                default:
                    return 'text-gray-600'
            }
        },
    }
}
</script>
