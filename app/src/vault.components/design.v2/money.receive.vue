<template>
    <div class="">
        <Drawer>
            <DrawerTrigger as-child>
                <span class=" gap-y-1 flex flex-col justify-center items-center ">
                    <button variant="outline"
                        class=" border flex border-theme-layout  bg-green-400 text-theme-primary font-semibold  px-4 py-3 text-[12px] font-medium rounded-box transition-all duration-200">
                        <svg class=" ml-1 w-5 h-5 text-gray-700  " xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 24 24" stroke-width="3" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="m19.5 4.5-15 15m0 0h11.25m-11.25 0V8.25" />
                        </svg>
                    </button>
                    <span class=" text-theme-primary font-bold  text-[12px] flex flex-col ">
                        Claim
                    </span>
                </span>
            </DrawerTrigger>
            <DrawerContent class=" bg-columns rounded-tl-box  rounded-tr-box  ">
                <div class=" h-[calc(100vh-6.1rem)]  mx-auto w-full lg:max-w-sm">
                    <div class="   bg-bg text-white flex flex-col">
                        <!-- Header -->
                        <div class=" px-5 pt-6">
                            <AvatarVault v-if="selectedVault" :selectedVault="selectedVault" />
                            <div v-if="false" class="flex items-center justify-between bg-surface rounded-xl px-2 py-3">
                                <div class="flex items-center gap-3">
                                    <div
                                        class="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-sm font-bold">
                                        工
                                    </div>
                                    <div>
                                        <p class="text-sm font-medium">ICBC Debit Card (7027)</p>
                                        <p class="text-xs text-neutral-500 ">
                                            Do not send more than deposit cap 👍🏽
                                        </p>
                                    </div>
                                </div>
                                <span class="text-secondary text-lg">›</span>
                            </div>
                        </div>
                        <!-- Amount Input rounded-tl-md rounded-tr-md -->
                        <div class="  pt-3 bg-theme-tertiary px-5 mt-6">
                            <p class="text-sm text-neutral-500 mb-2">Withdraw amount</p>
                            <div class=" mb-4 bg-surface rounded-xl py-2 px-0 ">
                                <div class="flex items-end gap-2">

                                    <span class="text-[8px] font-bold text-white ">
                                        <svg class=" relative -top-[4px] w-8 h-8 " xmlns="http://www.w3.org/2000/svg"
                                            fill="none" viewBox="0 0 16 16" id="Usdc--Streamline-Cryptocurrency"
                                            height="16" width="16">
                                            <path fill="#3e73c4"
                                                d="M8 16c4.4183 0 8 -3.5817 8 -8 0 -4.41828 -3.5817 -8 -8 -8C3.58172 0 0 3.58172 0 8c0 4.4183 3.58172 8 8 8Z"
                                                stroke-width="0.5"></path>
                                            <path fill="#ffffff"
                                                d="M10.01105 9.062c0 -1.062 -0.64 -1.426 -1.92 -1.578 -0.914 -0.1215 -1.0965 -0.364 -1.0965 -0.789 0 -0.425 0.305 -0.698 0.914 -0.698 0.5485 0 0.8535 0.182 1.0055 0.6375 0.0158 0.04405 0.04475 0.0822 0.08295 0.10925 0.03815 0.0271 0.0837 0.04185 0.13055 0.04225h0.4875c0.02815 0.00075 0.05615 -0.0042 0.08235 -0.0146 0.02615 -0.0104 0.04995 -0.02605 0.0699 -0.0459 0.01995 -0.01985 0.0357 -0.0436 0.0462 -0.0697 0.01055 -0.02615 0.01565 -0.05415 0.01505 -0.0823v-0.03c-0.0596 -0.32955 -0.22635 -0.6302 -0.47435 -0.85525 -0.248 -0.22505 -0.5634 -0.36185 -0.89715 -0.38925V4.571005c0 -0.1215 -0.0915 -0.2125 -0.2435 -0.243h-0.4575c-0.1215 0 -0.213 0.091 -0.2435 0.243V5.269c-0.9145 0.121 -1.493 0.728 -1.493 1.487 0 1.001 0.609 1.3955 1.889 1.5475 0.8535 0.1515 1.1275 0.334 1.1275 0.8195 0 0.485 -0.4265 0.819 -1.0055 0.819 -0.7925 0 -1.0665 -0.3335 -1.158 -0.789 -0.03 -0.121 -0.122 -0.182 -0.2135 -0.182h-0.518c-0.02815 -0.0007 -0.0561 0.00435 -0.0822 0.0148 -0.02615 0.0104 -0.04985 0.02605 -0.0698 0.0459 -0.0199 0.01985 -0.03555 0.04355 -0.04605 0.06965 -0.0105 0.0261 -0.0156 0.05405 -0.01495 0.08215v0.03c0.1215 0.759 0.6095 1.305 1.615 1.457v0.7285c0 0.121 0.0915 0.2125 0.2435 0.2425h0.4575c0.1215 0 0.213 -0.091 0.2435 -0.2425V10.67c0.9145 -0.1515 1.5235 -0.789 1.5235 -1.6085v0.0005Z"
                                                stroke-width="0.5"></path>
                                            <path fill="#ffffff"
                                                d="M6.446 12.2485c-2.37698 -0.85 -3.59598 -3.49 -2.71198 -5.8265 0.457 -1.275 1.46248 -2.2455 2.71198 -2.701 0.122 -0.0605 0.1825 -0.1515 0.1825 -0.3035v-0.425c0 -0.121 -0.0605 -0.212 -0.1825 -0.2425 -0.0305 0 -0.0915 0 -0.122 0.03 -0.68575 0.21416 -1.3224 0.561865 -1.87327 1.023085 -0.550855 0.461225 -1.00503 1.026855 -1.336385 1.664315 -0.331355 0.6375 -0.53334 1.3342 -0.59432 2.05005 -0.06098 0.71585 0.020245 1.4367 0.238995 2.12105 0.548 1.7 1.8585 3.005 3.56498 3.551 0.122 0.0605 0.244 0 0.274 -0.1215 0.0305 -0.03 0.0305 -0.061 0.0305 -0.1215v-0.425c0 -0.091 -0.091 -0.212 -0.1825 -0.273Zm3.23 -9.468c-0.122 -0.061 -0.244 0 -0.274 0.121 -0.0305 0.0305 -0.0305 0.061 -0.0305 0.1215v0.425c0 0.1215 0.091 0.2425 0.1825 0.3035 2.377 0.85 3.596 3.49 2.712 5.8265 -0.457 1.275 -1.4625 2.2455 -2.712 2.701 -0.122 0.0605 -0.1825 0.1515 -0.1825 0.3035v0.425c0 0.121 0.0605 0.212 0.1825 0.2425 0.0305 0 0.0915 0 0.122 -0.03 0.6858 -0.21415 1.32245 -0.56185 1.8733 -1.0231 0.55085 -0.4612 1.00505 -1.02685 1.3364 -1.6643 0.33135 -0.6375 0.53335 -1.3342 0.5943 -2.05005 0.061 -0.71585 -0.02025 -1.4367 -0.239 -2.12105 -0.548 -1.73 -1.889 -3.035 -3.565 -3.581Z"
                                                stroke-width="0.5"></path>
                                        </svg>
                                    </span>
                                    <input v-model="withdrawAmount" @input="updateWithdrawAmountUsd" type="text"
                                        placeholder="0" @keyup="calculateWithdrawShares" readonly
                                        class="flex-1  bg-transparent text-4xl font-semibold outline-none placeholder-gray-400 transition-all duration-200 ease-out"
                                        :class="{ 'translate-y-[-1px] opacity-90': isAnimating }" />
                                </div>

                                <p class=" mt-3 text-[12px] text-theme-secondary ">
                                <div class="text-start border-theme-layout ">
                                    <p class="text-[10px] text-theme-secondary">
                                        Management Fee: {{ vault.fees.management }}% • Performance Fee: {{
                                            vault.fees.performance }}%
                                    </p>
                                </div>
                                </p>
                            </div>
                        </div>
                        <!-- Spacer -->
                        <div class="flex-1"></div>
                        <div class=" bg-theme-tertiary overflow-hidden  border-t border-b border-theme-layout ">
                            <div class="  border-theme-lux   w-full flex  items-center justify-start pl-0.5 ">
                                <div
                                    class=" py-2 px-3 border-t border-theme-lux   w-full flex flex-col  items-start justify-start  ">
                                    <span class=" text-theme-primary text-[12px]  "> Available
                                    </span>
                                    <span class=" text-[10px] text-theme-tertiary   ">
                                        <div class=" border-theme-lux  px-0 sm:px-0 px-0  lg:px-0  ">
                                            <div class=" flex lg:flex lg:justify-between lg:items-center">
                                                <span
                                                    class=" flex text-[13px] lg:text-[13px]  font-semibold text-gray-800 dark:text-neutral-200">
                                                    {{ balance.userUsdc.toFixed(2) }}
                                                    <span
                                                        class=" opacity-60 ml-[1px] inline-flex   font-medium text-theme-tertiary ">
                                                        .03 USDC
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </span>
                                </div>
                                <!---   to be fixed  -->
                                <!-- <button
                                    @click="[depositAmount = balance.walletUsdc, handleKeypadInput(balance.walletUsdc)]"
                                    class=" mr-1 rounded-md text-[14px] font-semibold text-red-500 hover:text-blue-400 border border-theme-lux px-3 py-1  bg-columns ">
                                    Max
                                </button> -->
                                <div class="flex space-x-[0.2px]">
                                    <button v-for="percent in withdrawPercentList" :key="percent"
                                        @click="setWithdrawPercent(percent)"
                                        class="px-2 py-2 text-[12.4px] font-semibold  text-theme-secondary bg-columns border border-theme-lux hover:bg-theme-secondary  transition-colors">
                                        {{ percent }}%
                                    </button>
                                </div>
                            </div>
                        </div>
                        <!-- Numeric Keyboard -->
                        <div class=" overflow-hidden bg-surface border-t border-divider">
                            <div
                                class="  mb-2 border-theme-layout divide-x divide-y grid grid-cols-4 text-center text-xl">
                                <!-- Numbers -->
                                <button @click="handleKeypadInput('1')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">1</button>
                                <button @click="handleKeypadInput('2')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">2</button>
                                <button @click="handleKeypadInput('3')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">3</button>
                                <button @click="executeWithdraw"
                                    :disabled="!withdrawAmount || parseFloat(withdrawAmount) <= 0" class="  font-bold row-span-4  text-red-600 flex items-center justify-center text-lg 
                                   shadow  mr-[0.5px] bg-theme-tertiary disabled:bg-theme-tertiary disabled:text-theme-secondary disabled:cursor-not-allowed
                                    transition-transform duration-100 active:scale-98 active:bg-red-700">
                                    Ok
                                </button>

                                <button @click="handleKeypadInput('4')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">4</button>
                                <button @click="handleKeypadInput('5')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">5</button>
                                <button @click="handleKeypadInput('6')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">6</button>

                                <button @click="handleKeypadInput('7')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">7</button>
                                <button @click="handleKeypadInput('8')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">8</button>
                                <button @click="handleKeypadInput('9')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">9</button>

                                <button @click="handleKeypadInput('0')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">0</button>
                                <button @click="handleKeypadInput('.')"
                                    class=" font-semibold bg-theme-tertiary py-4 transition-transform duration-100 active:scale-98 active:bg-theme-secondary">.</button>
                                <button @click="handleBackspace"
                                    class=" font-semibold bg-theme-tertiary py-4 flex items-center justify-center transition-transform duration-100 active:scale-98 active:bg-theme-secondary">
                                    ⌫
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    </div>
</template>

<script>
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

            withdrawAmount: '',
            withdrawAmountUsd: '0.00',
            withdrawShares: 0, // display
            wShares: 0,
            withdrawPercentList: [
                0.5, 10, 30, 50, 100
            ],
            balance: {
                shares: 0,
                usdc: 0,
                userUsdc: 0,
                walletUsdc: 0,
            },
            activeFundType: 'deposit',
            // ===========
            depositAmount: '',
            isAnimating: false,
            balance: {
                shares: 0,
                usdc: 0,
                userUsdc: 0,
                walletUsdc: 0,
            },
            vault: {
                name: '',
                fees: {
                    deposit: 0,
                    management: 0,
                    performance: 0
                },
                userBalance: 0
            },
            selectedToken: {
                symbol: 'USDC',
                icon: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png'
            },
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
        async executeWithdraw() {
            await this.updateBalance();
            if (!this.withdrawAmount || parseFloat(this.withdrawAmount) <= 0) {
                alert('Please enter a valid withdrawal amount')
                return
            }
            if (parseFloat(this.withdrawAmount) > this.balance.userUsdc) {
                alert('Insufficient vault balance')
                return
            }

            console.log(Number(this.wShares))

            await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.withdraw(this.vaultId, Number(this.wShares));
            // -----------
            this.updateBalance();
            // Here you would integrate with your blockchain transaction logic
            //  console.log(`Withdraw ${this.withdrawAmount} ${this.selectedToken.symbol} from ${this.vaultShort} to ${this.userWalletAddress}`)
            // alert(`Withdrawal transaction initiated for ${this.withdrawAmount} ${this.selectedToken.symbol}`);
            //   this.emitter.emit('alert', {
            //         type: 'alert',
            //         title: `${this.withdrawAmount}$ Harvest successful, `,
            //         description: 'harvest.'
            //     })


        },
        // ========================
        handleKeypadInput(value) {
            // Animation trigger
            this.triggerAnimation();
            // Handle decimal point
            if (value === '.') {
                if (this.withdrawAmount.includes('.')) {
                    return; // Only one decimal point allowed
                }
                if (this.withdrawAmount === '') {
                    this.withdrawAmount = '0.';
                    return;
                }
            }

            // Handle numbers
            if (value !== '.') {
                if (this.withdrawAmount === '0') {
                    this.withdrawAmount = value;
                    return;
                }

                // Check if we already have 2 decimal places
                if (this.withdrawAmount.includes('.')) {
                    const decimalPart = this.withdrawAmount.split('.')[1];
                    if (decimalPart && decimalPart.length >= 2) {
                        return; // Limit to 2 decimal places
                    }
                }
            }

            this.withdrawAmount += value;
            this.calculateWithdrawShares();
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
        updateWithdrawAmountUsd() {
            // Simple conversion assuming 1:1 for USDC
            const numAmount = parseFloat(this.withdrawAmount) || 0
            this.withdrawAmountUsd = numAmount.toFixed(2)
        },
        calculateWithdrawShares() {
            console.log('input update')
            // get share value of input
            if (this.withdrawAmount < this.balance.userUsdc) {
                const pSh = (this.withdrawAmount / this.balance.userUsdc) * 100
                console.log('percent shares==', pSh)
                // shares percent to withdraw from usdc value
                this.wShares = Math.floor(((this.balance.shares * pSh) / 100) * 1000000);
            } else {
                this.withdrawAmount = 0;
                this.emitter.emit('alert-warn', {
                    type: 'alert',
                    title: 'Insufficient funds.',
                    description: 'You do not have enough funds.'
                })
            }
        },
        setWithdrawPercent(percent) {
            console.log(percent)
            this.withdrawShares = ((this.balance.shares * percent) / 100);
            this.wShares = Math.floor(((this.balance.shares * percent) / 100) * 1000000);
            this.withdrawAmount = ((this.balance.userUsdc * percent) / 100)
        },

    }
}
</script>
