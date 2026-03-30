<template>


    <div class=" font-mono flex flex-1 flex-col gap-4 p-0.5 pt-0">
        <div class="  w-full justify-center items-center w-full flex flex-col z-10">
            <!---- tabs ----->
            <div
                class=" shadow-lg border  pb-3 border-b px-4 w-full  pt-8 space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                <div
                    class="  flex justify-between items-center w-full   border-theme-layout py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                    <span
                        class="   text-[14px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                        MY DROPS
                    </span>
                    <span v-if="false"
                        class="   font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                        <moneyClaimQuick />
                    </span>
                </div>
            </div>
            <div
                class=" border-b mt-3 flex justify-end items-center w-full   border-theme-lux py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">

                <span
                    class=" hover:text-neutral-300  cursor-pointer mb-1 py-1 mr-3  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                    <div class="flex lg:mb-0.5 px-0">

                        <div
                            class="relative -bottom-[1px] h-[22px] flex items-center mr-2 border-theme-layout px-0 sm:px-0 px-0 lg:px-0">
                            <div class="flex lg:flex lg:justify-between lg:items-center">
                                <div class="text-right flex items-center space-x-1 text-theme-primary">
                                    <span class=" flex bg-columns mr-1 border rounded-md  px-1">
                                        <svg class=" relative -bottom-[0.8px] mr-1 w-4 h-4 text-theme-tertiary "
                                            width="40" height="40" viewBox="0 0 40 40" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M26 17H33.9965C33.9999 17.4812 34 18.0115 34 18.6V21.4C34 21.4028 34 21.4055 34 21.4083C34 21.608 34.0004 21.8011 34.0008 21.9878C34.0015 22.348 34.0022 22.6845 34 23H26C24.3431 23 23 21.6569 23 20C23 18.3431 24.3431 17 26 17ZM27 19H26C25.4477 19 25 19.4477 25 20C25 20.5523 25.4477 21 26 21H27C27.5523 21 28 20.5523 28 20C28 19.4477 27.5523 19 27 19Z"
                                                fill="currentColor" />
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M27.4222 8.08507C28.4846 8.17186 29.3717 8.35217 30.1779 8.76295C31.4951 9.43407 32.5659 10.5049 33.237 11.8221C33.6478 12.6283 33.8281 13.5154 33.9149 14.5778C33.9261 14.7141 33.9358 14.8548 33.9442 15H31.9965H26C23.2386 15 21 17.2386 21 20C21 22.7614 23.2386 25 26 25H31H32H33.9442C33.9358 25.1452 33.9261 25.2859 33.9149 25.4222C33.8281 26.4846 33.6478 27.3717 33.237 28.1779C32.5659 29.4951 31.4951 30.5659 30.1779 31.237C29.3717 31.6478 28.4846 31.8281 27.4222 31.9149C26.3809 32 25.087 32 23.4444 32H17.5731C15.914 32 14.3772 32 13.094 31.9161C11.8387 31.8341 10.6633 31.6657 9.82207 31.237C8.50493 30.5659 7.43407 29.4951 6.76295 28.1779C6.35217 27.3717 6.17186 26.4846 6.08507 25.4222C5.99999 24.3809 5.99999 23.087 6 21.4444V18.5556C5.99999 16.913 5.99999 15.6191 6.08507 14.5778C6.17186 13.5154 6.35217 12.6283 6.76295 11.8221C7.43407 10.5049 8.50493 9.43407 9.82207 8.76295C10.6633 8.33432 11.8387 8.16593 13.094 8.08388C14.3771 8 15.914 8 17.5731 8L23.4444 8C25.087 7.99999 26.3809 7.99999 27.4222 8.08507ZM12 13H18C18.5523 13 19 13.4477 19 14C19 14.5523 18.5523 15 18 15H12C11.4477 15 11 14.5523 11 14C11 13.4477 11.4477 13 12 13Z"
                                                fill="currentColor" />
                                        </svg>
                                        <span
                                            class="flex text-[12px] lg:text-[12px] font-bold text-gray-800 dark:text-neutral-200">
                                            0
                                            <span class="opacity-60 ml-0.5 inline-flex font-medium text-theme-tertiary">
                                                .03
                                            </span>
                                        </span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div> [CLAIM ALL]
                </span>
            </div>

            <div class=" mt-2 timeline-container overflow-y-scroll   h-[500px]  w-full py-5 px-4">

                <!-- 
                <envelopeState :amount="1" :token="'usdc'" :status="'sealed'" />
                <envelopeState :amount="1" :token="'usdc'" :status="'ready'" />
                <envelopeState :amount="1" :token="'usdc'" :status="'opened'" /> -->

                <div v-for="(msg, index) in messages" :key="msg.timestamp + msg.recipientName">
                    <!-- Heading :class="getStatusBgClass(msg.status)" -->
                    <div class=" py-0 pt-2 ps-2 my-2 first:mt-0">
                        <h3 class="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
                            {{ formatDate(msg.timestamp) }}
                        </h3>
                    </div>
                    <!-- Payment Item -->
                    <div class="   border border-neutral-800 flex gap-x-1 relative group rounded-lg">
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
                                <br />TRANSACTION:<br />
                                <template v-if="msg.status === 'sent'">
                                    <span class=" flex flex-col ">
                                        <span class="  ">
                                            • [Sent] <br />
                                        </span>
                                        <span class=" flex ">
                                            • [Amount] {{ msg.amount }}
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
                                            <template v-if="msg.token.toLowerCase() == 'sol'"> <span
                                                    class=" relative -top-[2px] ml-1 w-3 h-3 inline-flex relative "
                                                    v-html="tokens[3].icon"></span><span
                                                    class=" ml-[2px] text-neutral-200">{{
                                                        tokens[3].name }}</span></template>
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
                                    <span v-if="msg.text">• [For] {{ msg.text }}</span><br /><br />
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