<template>


    <div class="  font-mono flex flex-1 flex-col gap-4 p-0.5 pt-0">
        <div class="  w-full justify-center items-center w-full flex flex-col z-10">
            <!---- tabs ----->


            <div class=" mt-2 timeline-container   h-full  w-full py-5 px-4">

                <!-- 
                <envelopeState :amount="1" :token="'usdc'" :status="'sealed'" />
                <envelopeState :amount="1" :token="'usdc'" :status="'ready'" />
                <envelopeState :amount="1" :token="'usdc'" :status="'opened'" /> 
                
                border-neutral-800
                
                -->

                <div v-for="(msg, index) in messages.splice(0, 1)" :key="msg.timestamp + msg.recipientName">
                    <!-- Heading :class="getStatusBgClass(msg.status)" -->
                    <div class=" py-0 pt-2 ps-2 my-2 first:mt-0">
                        <h3 class="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
                            {{ formatDate(msg.timestamp) }}
                        </h3>
                    </div>
                    <!-- Payment Item -->
                    <div class=" bg-columns  border border-theme-lux flex gap-x-1 relative group rounded-lg">
                        <a class="z-1 absolute inset-0" href="#"></a>
                        <!-- Icon -->
                        <div
                            class="relative last:after:hidden after:absolute after:top-0 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700 dark:group-hover:after:bg-neutral-600">
                            <div class="relative z-10 size-7 flex justify-center items-center">
                                <div class="size-2 rounded-full bg-columns border-2">
                                </div>
                            </div>
                        </div>

                        <!-- Right Content -->
                        <div class=" p-0.5 pb-2   ">
                            <!-- Transaction Context -->
                            <label
                                class=" mt-2 text-[11px] font-medium text-neutral-400 flex flex-col transition-colors duration-300">
                                <br />PAYMENT<br />
                                <template v-if="msg.status === 'sent'">
                                    <span class=" flex flex-col ">

                                        <span class=" flex ">
                                            • {{ msg.amount }}
                                            <template v-if="msg.token.toLowerCase() == 'usdc'"> <span
                                                    class=" relative -top-[2px] ml-1 w-3.5 h-3.5 inline-flex relative "
                                                    v-html="tokens[0].icon"></span><span
                                                    class=" ml-[2px] text-neutral-200">{{
                                                        tokens[0].name }}</span></template>
                                            <template v-if="msg.token.toLowerCase() == 'pyusd'"> <span
                                                    class=" relative -top-[2px] ml-1 w-3.5 h-3.5 inline-flex relative "
                                                    v-html="tokens[1].icon"></span><span
                                                    class=" ml-[2px] text-neutral-200">{{
                                                        tokens[1].name }}</span></template>
                                            <!-- <template v-if="msg.token.toLowerCase() == 'sol'"> <span
                                                    class=" relative -top-[2px] ml-1 w-3 h-3 inline-flex relative "
                                                    v-html="tokens[3].icon"></span><span
                                                    class=" ml-[2px] text-neutral-200">{{
                                                        tokens[3].name }}</span></template> -->
                                        </span>
                                        <span class="  ">
                                            • [Awaiting claim]<br />
                                        </span>
                                    </span>
                                    <span v-if="msg.proof">• Proof key: {{ msg.proof }}</span>
                                    <span v-if="msg.text">• [For] {{ msg.text }}</span><br /><br />
                                </template>

                                <template v-else-if="msg.status === 'received'">
                                    <span class=" flex flex-col ">
                                        <span class="  ">
                                            • [Received] <br />
                                        </span>
                                        <span class=" flex ">
                                            • [Amount] {{ msg.amount }}
                                            <template v-if="msg.token.toLowerCase() == 'usdc'"> <span
                                                    class=" relative -top-[2px] ml-1 w-3.5 h-3.5 inline-flex relative "
                                                    v-html="tokens[0].icon"></span></template>
                                        </span>
                                        <span class="  ">
                                            • [Awaiting claim]<br />
                                        </span>
                                    </span>
                                    <span v-if="msg.proof">• Proof: {{ msg.proof }}</span><br v-if="msg.proof" />

                                </template>

                                <template v-else-if="msg.status === 'claimed'">
                                    <span class=" flex flex-col ">
                                        <span class="  ">
                                            • [Claimed] <br />
                                        </span>
                                        <span class=" flex ">
                                            • [Amount] {{ msg.amount }}
                                            <template v-if="msg.token.toLowerCase() == 'usdc'"> <span
                                                    class=" relative -top-[2px] ml-1 w-3.5 h-3.5 inline-flex relative "
                                                    v-html="tokens[0].icon"></span></template>
                                        </span>

                                    </span>


                                    <span v-if="msg.proof">• Proof: {{ msg.proof }}</span><br v-if="msg.proof" />
                                    <span v-if="msg.text">• [For] {{ msg.text }}</span><br /><br />
                                </template>
                            </label>
                        </div>

                        <div class=" flex shadow-[1px] top-1/2 -right-[1.5px] absolute grow p-0.5 pb-4 ">
                            <button :class="index == 3 ? '' : 'opacity-20'" @click="launchConfetti"
                                class="  border-theme-layout  bg-theme-tertiary  text-theme-primary font-semibold px-1 pl-1.5 py-0.5 text-[11px] font-medium rounded-bl-md rounded-tl-md transition-all duration-200">
                                CLAIM
                                <Spinner v-if="false" class=" lg:text-neutral-400 lg:w-3 lg:h-3 inline-flex" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
        <div v-if="false" class="sticky bottom-0 z-10  border-layer-line pt-2 pb-3 sm:pt-0 sm:pb-2">
            <!-- Textarea -->
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-0">

                <!-- Input -->
                <div
                    class="  rounded-box bg-theme-tertiary border border-theme-layout h-[110px] flex flex-col border relative">
                    <textarea class=" h-[50px] text-[12px] p-3 sm:p-4 pb-0  block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="Hi there !..."></textarea>

                    <!-- Toolbar -->
                    <div
                        class="  border-theme-layout mt-3 absolute bottom-px inset-x-px px-2 pb-1.5 rounded-b-lg bg-layer">
                        <div class="flex flex-wrap justify-between items-center gap-2">
                            <!-- Button Group -->
                            <div class="flex items-center">
                                <!-- Mic Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-muted-foreground-1 hover:bg-muted-hover focus:z-10 focus:outline-hidden focus:bg-muted-focus">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect width="18" height="18" x="3" y="3" rx="2" />
                                        <line x1="9" x2="15" y1="15" y2="9" />
                                    </svg>
                                </button>
                                <!-- End Mic Button -->

                                <!-- Attach Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-muted-foreground-1 hover:bg-muted-hover focus:z-10 focus:outline-hidden focus:bg-muted-focus">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path
                                            d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                                    </svg>
                                </button>
                                <!-- End Attach Button -->
                            </div>
                            <!-- End Button Group -->

                            <!-- Button Group -->
                            <div class="flex items-center gap-x-1">
                                <!-- Mic Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-muted-foreground-1 hover:bg-muted-hover focus:z-10 focus:outline-hidden focus:bg-muted-focus">
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                        <line x1="12" x2="12" y1="19" y2="22" />
                                    </svg>
                                </button>
                                <!-- End Mic Button -->

                                <!-- Send Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-box bg-red-400 border border-primary-line text-theme-secondary hover:bg-primary-hover focus:z-10 focus:outline-hidden focus:bg-primary-focus">
                                    <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="16"
                                        height="16" fill="currentColor" viewBox="0 0 16 16">
                                        <path
                                            d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471-.47 1.178Z" />
                                    </svg>
                                </button>
                                <!-- End Send Button -->
                            </div>
                            <!-- End Button Group -->
                        </div>
                    </div>
                    <!-- End Toolbar -->
                </div>
                <!-- End Input -->
            </div>
            <!-- End Textarea -->
        </div>


    </div>


</template>

<script>

import moneyClaimQuick from "./money.claim.quick.vue";
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import envelopeState from "./envelope-state.vue";
import tokens from "@/data/tokens";
import paymentTimeline from "@/data/payment.timeline";
import dayjs from "dayjs";

export default {
    name: "PaymentTimelineItem",
    props: {
        message: {
            type: Object,
            required: true,
            default: paymentTimeline,
        },
    },
    components: {
        moneyClaimQuick,
        Badge,
        Button, Spinner,
        envelopeState,

    },
    async mounted() {

    },
    data() {
        return {
            tokens: tokens,
            messages: paymentTimeline
        }
    },
    computed: {
        formattedDate() {
            return this.message?.timestamp
                ? dayjs(this.message.timestamp).format("D MMM, YYYY")
                : "";
        },
        recipientName() {
            return this.message?.recipientName || "Unknown";
        },
        recipientAvatar() {
            return this.message?.recipientAvatar || "";
        },
        status() {
            return this.message?.status || "sent";
        },
        statusBgClass() {
            switch (this.status) {
                // case "claimed":
                //     return "bg-green-50 dark:bg-green-900";
                // case "awaiting-claim":
                //     return "bg-yellow-50 dark:bg-yellow-900";
                // case "sent":
                //     return "bg-gray-50 dark:bg-neutral-800";
                default:
                    return "";
            }
        },
        statusBorderClass() {
            switch (this.status) {
                case "claimed":
                    return "border-green-500";
                case "awaiting-claim":
                    return "border-yellow-500";
                case "sent":
                    return "border-gray-300 dark:border-neutral-600";
                default:
                    return "";
            }
        },
    },
    methods: {
        formatDate(timestamp) {
            return timestamp ? dayjs(timestamp).format("D MMM, YYYY") : "";
        },
        getStatusBgClass(status) {
            switch (status) {
                case "claimed":
                    return "bg-green-50 dark:bg-green-900";
                case "received":
                    return "bg-yellow-50 dark:bg-yellow-900";
                case "sent":
                    return "bg-gray-50 dark:bg-neutral-800";
                default:
                    return "";
            }
        },
        getStatusBorderClass(status) {
            switch (status) {
                case "claimed":
                    return "border-green-500";
                case "received":
                    return "border-yellow-500";
                case "sent":
                    return "border-gray-300 dark:border-neutral-600";
                default:
                    return "";
            }
        },

        claimPayment() {
            console.log("Claim payment:", this.message);
            // trigger your off-chain claim flow here
        },
    },
};
</script>

<style scoped>
.timeline-container::-webkit-scrollbar {
    width: 8px;
    /* scrollbar width */
}

.timeline-container::-webkit-scrollbar-track {

    /* track color */
    border-radius: 4px;
    margin-right: 5px;
}

.timeline-container::-webkit-scrollbar-thumb {
    background-color: #a0aec0;
    /* thumb color */
    border-radius: 3px;
    border: 2px solid #121212;
    /* optional padding around thumb */
}

.timeline-container::-webkit-scrollbar-thumb:hover {
    background-color: #718096;
    /* hover color */
}

/* Firefox */
.timeline-container {
    scrollbar-width: thin;
    scrollbar-color: #a0aec0 #f1f1f1;
}

.envelope-card {
    max-width: 420px;
    border-radius: 16px;
    filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.06));
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.envelope-card:hover {
    transform: translateY(-2px);
    filter: drop-shadow(0 14px 30px rgba(0, 0, 0, 0.1));
}
</style>