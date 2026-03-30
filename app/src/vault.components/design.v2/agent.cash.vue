<template>
    <div class=" px-0 lg:pr-2 ">
        <div v-if="intent == 'send'" class="  mt-2 
    lg:py-2  lg:-mt-[1px] px-0 border-theme-layout w-full flex items-start justify-center pl-0.5">
            <div class="  border-neutral-900 lg:p-0.5 lg:rounded  w-full max-w-lg p-3 ">
                <form @submit.prevent="createVault"
                    class="  pb-4 space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                    <!-- Form Header with Visual Enhancements -->
                    <template v-if="true">
                        <!-- Transfer Amount -->
                        <div class=" mt-6 space-y-2">
                            <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                Amount (USDC)
                            </label>
                            <span class="  flex flex-col">
                                <span class=" border border-theme-layout items-center flex rounded-tl rounded-tr  ">
                                    <!-- readonly -->
                                    <input v-model="form.amount" type="number" step="0.01" placeholder="0.00"
                                        class="  font-mono  font-semibold   bg-transparent  w-full h-[36px] px-3  text-[22px] text-theme-primary 
                                             border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                        :class="{ 'border-red-500': errors.amount }" />

                                    <div
                                        class="  z-0   
                        min-w-[30px]                                                                                                              
                       relative 
                        rounded-[10px] border-theme-table px-0 lg:py-1.5 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                                        <button variant="outline"
                                            class=" flex my-1 text-red-400 border-theme-layout    font-bold px-1 py-1 text-[11px]  rounded-lg transition-all duration-200">


                                            <svg class=" mr-2 inline-flex relative w-5 h-5 "
                                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"
                                                id="Usdc--Streamline-Cryptocurrency" height="16" width="16">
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

                                        </button>
                                        <button class=" z-0 " variant="outline">
                                            <ChevronDownIcon />
                                        </button>
                                    </div>
                                </span>

                                <div class=" border border-theme-layout rounded-bl rounded-br -mt-[1.5px] border-t divide-x-[0.9px]  overflow-hidden
                                         bg-theme-tertiary w-full flex space-x-[0.2px]">
                                    <button v-for="(denomimation, index) in denominationList" :key="denomimation"
                                        @click="[setPoolDenomination(denomimation)]"
                                        :class="index == 0 ? '' : 'border-l '"
                                        class=" w-full  px-2 py-2 text-[12.4px] font-bold  text-theme-secondary bg-columns  border-theme-layout hover:bg-theme-secondary  transition-colors">
                                        {{ denomimation }}
                                    </button>
                                </div>
                            </span>
                            <p v-if="errors.amount" class="text-red-500 text-xs mt-1 flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                {{ errors.amount }}
                            </p>
                        </div>


                        <div class=" space-y-2  border-theme-layout pt-1">


                            <!-- Step 1: Basic Information (Always visible) -->
                            <!-- <div class="space-y-2">
                                        <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                            Step 1: Enter Transaction Details
                                        </label>
                                        <p class="text-xs text-neutral-500">
                                            Fill in recipient and amount to proceed
                                        </p>
                                    </div> -->



                            <!-- Step 4: Final Send Button (Only after all steps) -->
                            <div v-if="canSend" class="space-y-2">
                                <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                    Confirm Transaction
                                </label>
                                <div class="flex justify-end space-x-3 pt-2 ">
                                    <button @click="[send()]" :disabled="isSubmitting"
                                        class=" rounded text-red-400 flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-theme-tertiary text-[14px] font-semibold  transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center  hover:shadow-md transform hover:scale-4 relative overflow-hidden group">
                                        <div v-if="isSubmitting"
                                            class="absolute inset-0 bg-white opacity-20 animate-pulse">
                                        </div>
                                        <svg v-if="isSubmitting" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                                stroke-width="4"></circle>
                                            <path class="opacity-75" fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                                            </path>
                                        </svg>
                                        <span class="relative z-10">
                                            {{ isSubmitting ? "Creating..." : "Confirm" }}
                                        </span>
                                        <div
                                            class="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                                        </div>
                                    </button>
                                </div>
                            </div>



                        </div>
                    </template>
                </form>

            </div>
        </div>
    </div>
</template>


<script>


import dropdownTokensInlineSquare from "../micros/dropdown.tokens.inline.square.vue";
import fundsAdd from "./funds.add.vue";
import moneyClaimQuick from "./money.claim.quick.vue";
import moneyDrops from "./money.drops.vue";
import moneyTimeline from "./money.timeline.vue";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs'
import dropdownTokens from "../micros/dropdown.tokens.vue";
import dropdownTokensInline from "../micros/dropdown.tokens.inline.vue";
import tokens from "@/data/tokens.colored";
//import crypto from 'crypto';
// import UTILS from "../../libs/lutria_agent_sdk_v1/utils/utils"
import { sha256 } from "@noble/hashes/sha2";
import { bytesToHex } from '@noble/hashes/utils'

//const hash = bytesToHex(sha256(new TextEncoder().encode("hello")))

//import secretMessage from "../../libs/lutria_agent_sdk_v1/scripts/secret.msg"
import Studio from "./studio.vue"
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
import { ref } from "vue"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { themeStore } from "@/stores/theme.js";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger
} from "@/components/ui/drawer";

export default {
    name: "CreateVault",
    props: {
        vaults: {
            type: Array,
            default: () => []
        }
    },
    watch: {
        'form.name'(newName) {
            // Clear duplicate name error when user starts typing
            if (this.errors.name && this.errors.name.includes('already exists')) {
                delete this.errors.name;
            }
        },
        open(newVal) {
            // Reset proof flow when dialog closes
            if (!newVal) {
                this.resetProofFlow();
            }
        },
        theme: {
            // handler(newTheme) {
            //     // Update color classes
            //     document.documentElement.classList.toggle('dark', newTheme === 'dark')
            //     this.chartStore.setTheme(newTheme)
            //     this.themeStateStore.setTheme(newTheme);
            // },
            // immediate: true
        }
    },
    components: {
        dropdownTokensInlineSquare,
        dropdownTokensInline,
        fundsAdd,
        moneyClaimQuick,
        moneyDrops,
        moneyTimeline,
        Button, Input, Label,
        Tabs,
        TabsContent,
        TabsList,
        TabsTrigger,
        dropdownTokens,
        Studio,
        Select,
        SelectContent,
        SelectGroup,
        SelectItem,
        SelectLabel,
        SelectTrigger,
        SelectValue,
        Drawer,
        DrawerClose,
        DrawerContent,
        DrawerDescription,
        DrawerFooter,
        DrawerHeader,
        DrawerTitle,
        DrawerTrigger,
        Dialog,
        DialogClose,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
    },
    async mounted() {

        console.log(this.GLOBAL_PROGRAM_INSTANCE)
        this.connection = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection

        // await this.GLOBAL_PROGRAM_INSTANCE.useProgram()
        //console.log(this.GLOBAL_PROGRAM_INSTANCE)
        const pools = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.ctx._accounts.getFormattedPools();
        console.log(pools)

        // ======================== change pools layout
        const tokenLayout = [];
        for (const t of this.tokens) {
            // =============== select related pools for token
            // =============== check mint
            if (t.mint) {
                for (let i = 0; i < Object.keys(pools).length; i++) { // each mint
                    const mintPools = pools[Object.keys(pools)[i]].list;
                    for (let j = 0; j < mintPools.length; j++) {
                        const pool = mintPools[j];
                        console.log('pool', pool, pool.mint.toBase58())
                        if (t.mint == pool.mint.toBase58()) {
                            // we got our target
                            // add to token denominations
                            if (typeof t.denomimations == 'undefined') {
                                t['denominations'] = [];
                            };
                            // =======================================
                            t['denominations'].push(Number(pool.denomimation));
                        }
                    }
                }
            }
        }
        console.log('updated layout: ', this.tokens)

        /*
        const inboxRoute = await UTILS.createInbox(
            crypto,
            this.WalletConnector.WalletProvider.signMessage,
            this.WalletConnector.WalletProvider.publicKey
        );
        if (inboxRoute) {
            const msg = JSON.stringify({ amount: 10 });
            const encMessage = await UTILS.encryptForInbox(inboxRoute.publicKey, msg);
            const decrypted = await UTILS.decryptMessage(this.WalletConnector.WalletProvider.signMessage, inboxRoute.inboxId, encMessage);
            console.log('decrypted >>', decrypted);
        }
        */
        console.log('<< ==== >> this.WalletConnector', this.WalletConnector)
        // =========== trying to derive network message key
        // this.deriveInboxKey(this.WalletConnector.WalletProvider.signMessage);
        // ===========

        this.GlobalDropdownHandler(
            this.$refs.VCR,
            this.$refs.closeVCR,
            this.dropdownStates,
            "createVaultLayout",
            {
                outside: false,
                trigger: true,
            }
        );
    },
    data() {
        return {

            proofSaved: false,
            selectedToken: 0,
            tokens: tokens,
            intent: 'send',
            open: false,
            denominationList: [
                5, 10, 50, 100, 1000  //
            ],
            vaultTradeType: 'Sniper',
            generatedProof: '',
            last4Values: ['', '', '', ''],
            confirmedValues: ['', '', '', ''],
            confirmationError: '',
            theme: 'dark',
            themeStateStore: themeStore(),
            dropdownStates: {
                createVaultLayout: false,
                shareProfile: false,
            },
            parentObject: {
                dropdownComponent: false
            },
            isSubmitting: false,
            showAdvanced: false,
            form: {
                recipientAddress: ``,
                amount: 0,
                poolMint: ``,
                proof: ``,
            },
            errors: {},
        };
    },
    computed: {
        hasBasicInfo() {
            // Show download step only after recipient and amount are entered
            return this.form.recipientAddress && this.form.amount > 0;
        },
        canSend() {
            // Only allow sending if proof is saved and last 4 values are correctly confirmed
            const canSend = this.proofSaved &&
                this.confirmedValues.every((val, index) => val.toUpperCase() === this.last4Values[index].toUpperCase()) &&
                this.confirmedValues.join('').length === 4;

            // Debug logging
            console.log('canSend check:', {
                proofSaved: this.proofSaved,
                confirmedValues: this.confirmedValues,
                last4Values: this.last4Values,
                comparison: this.confirmedValues.map((val, index) => val.toUpperCase() === this.last4Values[index].toUpperCase()),
                result: canSend
            });

            return canSend;
        }
    },

    methods: {
        generateRandomProof() {
            // // Generate a 32-byte random proof
            // const array = new Uint8Array(32);
            // crypto.getRandomValues(array);
            // return Array.from(array, byte =>
            //     byte.toString(16).padStart(2, '0')
            // ).join('');
            return UTILS.proofHex(UTILS.createRandomProof(crypto));
        },

        downloadProof() {
            // Generate random proof
            this.generatedProof = this.generateRandomProof();
            this.form.proof = this.generatedProof;

            // Extract last 4 characters for confirmation
            this.last4Values = this.generatedProof.slice(-4).split('');

            // Create and download proof file in TXT format with clear labels
            const proofContent = `
=== SEND0 PROOF ===

IMPORTANT: Keep this proof secure! It is required to claim funds.

TRANSACTION DETAILS:
Amount: ${this.form.amount} USDC
Recipient: ${this.form.recipientAddress || 'Not specified'}
Date: ${new Date().toLocaleString()}

PROOF KEY (Required for claiming):
${this.generatedProof}

LAST 4 CHARACTERS (For confirmation):
${this.generatedProof.slice(-4)}

=== END OF PROOF FILE ===
            `.trim();

            const blob = new Blob([proofContent], {
                type: 'text/plain'
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `payment_proof_${this.form.amount}usdc_${Date.now()}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            // Mark proof as saved
            this.proofSaved = true;
            this.confirmationError = '';

            // Show success message
            this.$emit("show-toast", {
                type: "success",
                message: "Proof file downloaded successfully. Please confirm the last 4 values."
            });
        },

        onValueInput(index, event) {
            const value = event.target.value; //.toUpperCase();
            this.confirmedValues[index] = value;

            // Auto-focus next input
            if (value && index < 3) {
                const nextInput = event.target.nextElementSibling;
                if (nextInput) nextInput.focus();
            }

            // Clear error when user starts typing
            this.confirmationError = '';

            // Force Vue to re-compute canSend by triggering reactivity
            this.$forceUpdate();
        },

        validateConfirmation() {
            const confirmed = this.confirmedValues.join('');
            const expected = this.last4Values.join('');

            if (confirmed !== expected) {
                this.confirmationError = "Last 4 values do not match. Please check your proof file.";
                return false;
            }

            this.confirmationError = '';
            return true;
        },

        async send() {
            // Validate confirmation first
            if (!this.validateConfirmation()) {
                return;
            }

            // ================== validate form
            // this.validateForm();
            this.isSubmitting = true;

            try {
                await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.send(
                    Number(this.form.amount),
                    this.form.recipientAddress || this.WalletConnector.publicKey,
                    null
                );

                // Reset form after successful send
                this.resetProofFlow();

                this.$emit("show-toast", {
                    type: "success",
                    message: "Transaction sent successfully!"
                });
            } catch (error) {
                console.error("Send error:", error);
                this.$emit("show-toast", {
                    type: "error",
                    message: "Failed to send transaction. Please try again."
                });
            } finally {
                this.isSubmitting = false;
            }
        },

        resetProofFlow() {
            this.proofSaved = false;
            this.generatedProof = '';
            this.last4Values = ['', '', '', ''];
            this.confirmedValues = ['', '', '', ''];
            this.confirmationError = '';
            this.form.proof = '';
        },

        onDialogClose() {
            this.resetProofFlow();
        },

        async claim() {
            await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.claim(
                this.form.proof,
                Number(this.form.amount),
                null
            );
        },
        async pasteFromClipboard(field) {
            try {
                const clipboardText = await navigator.clipboard.readText();
                if (clipboardText && clipboardText.trim()) {
                    this.form[field] = clipboardText.trim();
                    // Clear any existing error for this field
                    if (this.errors[field]) {
                        delete this.errors[field];
                    }
                    // Show success feedback
                    this.$emit("show-toast", {
                        type: "success",
                        message: `Pasted ${field} from clipboard`
                    });
                }
            } catch (error) {
                console.error("Failed to read from clipboard:", error);
                // Show error feedback
                this.$emit("show-toast", {
                    type: "error",
                    message: "Failed to read from clipboard. Please ensure clipboard access is allowed."
                });
            }
        },

        setPoolDenomination(denomimation) {
            this.form.amount = denomimation;
        },
        validateForm() {
            this.errors = {};

            // Validate vault name
            if (!this.form.recipientAddress.trim()) {
                this.errors.recipientAddress = "Recipient address is required";
            } else if (this.form.recipientAddress.length < 3) {
                this.errors.recipientAddress = "Recipient address must be at least 3 characters";
            } else if (this.form.recipientAddress.length > 50) {
                this.errors.recipientAddress = "Recipient address must be less than 50 characters";
            } else {
                //this.errors.recipientAddress = "A vault with this name already exists";
            }





            return Object.keys(this.errors).length === 0;
        },

    }
};
</script>

<style>
/* Custom scrollbar for the form */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    background: #555;
    border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
    background: #777;
}

/* Fade in animation */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Blob animation */
@keyframes blob {
    0% {
        transform: translate(0px, 0px) scale(1);
    }

    33% {
        transform: translate(30px, -50px) scale(1.1);
    }

    66% {
        transform: translate(-20px, 20px) scale(0.9);
    }

    100% {
        transform: translate(0px, 0px) scale(1);
    }
}

.animate-blob {
    animation: blob 7s infinite;
}

.animation-delay-2000 {
    animation-delay: 2s;
}

.animation-delay-4000 {
    animation-delay: 4s;
}

.animate-fadeIn {
    animation: fadeIn 0.3s ease-out forwards;
}
</style>