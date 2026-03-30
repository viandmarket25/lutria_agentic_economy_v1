<template>
    <div v-if="false"
        class="  my-1 flex justify-end mx-auto w-full max-w-screen  lg:rounded md:rounded-none lg:border-0 ">
        <div class=" border  mr-1 bg-theme-tertiary mb-2 mt-1 rounded w-[700px] cursor-pointer pb-4  pt-1 px-0  ">
            <label
                class="  mt-2  px-3  text-[13px]  text-ui-neutral-300  flex items-center transition-colors duration-300 ">
                7 trades executed <span
                    class="   px-1.5 text-[11px] ml-1.5 cursor-pointer relative font-medium text-green-400 ">
                    +4 </span> <span
                    class="   px-1.5 text-[11px] ml-1 cursor-pointer relative font-medium text-red-400 ">
                    -3 </span>
            </label>
            <span v-for="(i, index) in 5" class=" py-0.5 mt-2 font-mono  w-full flex justify-between ">
                <span class=" pb-1 w-full border-b flex  ">
                    <span class="   px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-ui-neutral-300 ">
                        SOL </span> <span
                        class="   px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-green-400 ">
                        LONG </span>
                    <span class="   px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-green-400 ">
                        +{{ (index + 1) * Math.floor((Math.random() * 900).toFixed(3)) }}
                    </span>
                    <span class="  px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-red-400 ">
                        #{{ index + 1 }} </span>
                    <span
                        class=" uppercase  px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-ui-neutral-400 ">
                        low Risk </span>
                </span>
            </span>

            <span class=" mt-4 font-mono  w-full flex justify-between ">
                <span class=" mr-2  flex justify-start  ">
                    <span class=" text-[10px] ml-2 cursor-pointer relative text-neutral-500 ">
                        70%/WR </span> <span class=" text-[10px] ml-3 cursor-pointer relative text-neutral-500 ">
                        +45/ROI </span> <span class=" text-[10px] ml-1 cursor-pointer relative text-neutral-500 ">

                    </span>
                </span>
                <span class=" mr-2  flex justify-start  ">

                    <agentCurveSnapshot />

                </span>

            </span>

        </div>
    </div>

    <!-- lg:border-l lg:border-r lg:border bg-columns lg:border  -->
    <div class=" mb-0.5 mx-auto w-full max-w-screen  lg:rounded md:rounded-none lg:border-0 ">
        <div class=" bg-tokens rounded border  mt-1 p-1 h-[28px] border-b border-theme-lux ">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1">
                    <svg class=" w-3 h-3 text-ui-neutral-400 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                        fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z"
                            clip-rule="evenodd" />
                    </svg>


                    <span class="text-xs font-medium text-theme-secondary ">ATID
                        <!-- <span
                                            class=" text-ui-neutral-400 ">( agent trading
                                            intention definition )</span> -->
                    </span>
                </div>
            </div>
        </div>


    </div>
    <!-- 
                        <textarea class=" rounded  border-2 h-[90px] text-[12px] p-3 sm:p-4 pb-0  block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="Let's go long on, ₿..."></textarea> -->


    <svg class=" relative -top-[1px] inline-flex w-6 h-6 " width="40" height="40" viewBox="0 0 40 40" fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path opacity="0.3" fill-rule="evenodd" clip-rule="evenodd"
            d="M7 14C7 11.2386 9.23858 9 12 9H15.3014C16.7065 9 18.0085 9.7372 18.7314 10.942L19.9836 13.029C20.345 13.6314 20.996 14 21.6986 14H28C30.7614 14 33 16.2386 33 19V22.0221C31.3193 18.4627 27.6973 16 23.5 16C17.701 16 13 20.701 13 26.5C13 28.1104 13.3625 29.6361 14.0104 31H12C9.23858 31 7 28.7614 7 26V14Z"
            fill="#808080" />
        <path
            d="M28 31C30.7614 31 33 28.7614 33 26V22.0221C31.3193 18.4627 27.6973 16 23.5 16C17.701 16 13 20.701 13 26.5C13 28.1104 13.3625 29.6361 14.0104 31H28Z"
            fill="currentColor" />
    </svg>

    <div class=" border-b  lg:p-0 lg:pl-2   w-full  ">
        <label class=" mt-2 text-[11px] font-medium text-neutral-400  flex items-start transition-colors duration-300 ">
            <br />History<br />
        </label>
        <label class=" mt-2 text-[11px] font-medium text-neutral-400  flex items-start transition-colors duration-300 ">
            -
            <br /><br />
        </label>
    </div>


    <div class="h-full flex flex-col justify-between sm:justify-center max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">

        <div class="  mx-auto w-full max-w-screen  lg:rounded md:rounded-none lg:border-0 ">
            <div class=" bg-tokens rounded border  mt-1 p-1 h-[28px] border-b border-theme-lux ">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-1">

                        <svg class=" w-3 h-3 text-red-400 " xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                        </svg>

                        <span class="text-xs font-medium text-theme-secondary ">Thinking...
                            <!-- <span
                                            class=" text-ui-neutral-400 ">( agent trading
                                            intention definition )</span> -->
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-1 flex-col gap-4 px-4 py-10">

            <div class=" mx-auto h-full w-full max-w-3xl rounded-xl">

                <span class=" pb-0 px-2  text-[11.5px] h-[550px] overflow-y-scroll ">
                    <!-- Chat Bubble -->
                    <ul class="space-y-5">
                        <!-- Chat -->
                        <li class="max-w-lg flex gap-x-2 sm:gap-x-4 me-11">
                            <div>
                                <!-- Card -->
                                <div class="  border-layer-line rounded-2xl p-4 space-y-3">
                                    <h2 class="font-medium text-foreground">
                                        How can we help?
                                    </h2>

                                </div>
                                <!-- End Card -->
                            </div>
                        </li>
                        <!-- End Chat -->
                        <!-- Chat -->
                        <li class="ms-auto  flex gap-x-2 sm:gap-x-4">
                            <div class="grow text-end space-y-3">
                                <div class="inline-flex flex-col justify-end">
                                    <!-- Card -->
                                    <div class="inline-block bg-layer rounded p-4 py-3 shadow-2xs">
                                        <p class=" max-w-[400px] text-theme-primary ">
                                            🎯 I Strongly Suspect This:

                                            Your circuit newRoot converted to Uint8Array
                                            is using different endian conversion than your JS tree root.

                                            Because your numbers look completely unrelated — not slightly
                                            off.

                                            That usually means:
                                        </p>
                                    </div>
                                    <!-- End Card -->

                                    <span class="mt-1.5 ms-auto flex items-center gap-x-1 text-xs text-theme-tertiary ">
                                        <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24"
                                            height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M18 6 7 17l-5-5" />
                                            <path d="m22 10-7.5 7.5L13 16" />
                                        </svg>
                                        Sent
                                    </span>
                                </div>
                            </div>
                        </li>
                        <!-- End Chat -->

                        <!-- Chat Bubble -->
                        <li class="max-w-lg flex gap-x-2 sm:gap-x-4 me-11">
                            <div>
                                <!-- Card -->
                                <div class=" border-layer-line rounded-2xl p-4 space-y-3">
                                    <p class=" text-foreground">
                                        Bro, dont forget to go to the pet shop 🤥
                                    </p>

                                </div>
                                <!-- End Card -->
                            </div>
                        </li>
                        <!-- End Chat Bubble -->
                        <moneyDrops />
                    </ul>
                    <!-- End Chat Bubble -->
                </span>
            </div>
        </div>
        <!-- End Body -->

        <div class=" rounded-xl bg-layout  sticky bottom-20 z-10  border-layer-line pt-2 pb-3 sm:pt-0 sm:pb-2">
            <div v-if="dropping"
                class=" z-0 border-t pl-2 rounded-tl-xl rounded-tr-xl w-full  bg-layout h-[40px] -top-[30px] left-0 absolute  bottom-0   border-layer-line pt-3 pb-1 sm:pt-0 sm:pb-2">
                <label
                    class=" pt-1.5  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                    - Dropping <span class="ml-0.5 text-theme-secondary font-bold "> {{ this.form.amount }}
                        {{
                            tokens[selectedToken].coin
                        }}</span> <span class=" -top-[2px] ml-1.5 w-3.5 h-3.5 inline-flex relative "
                        v-html="tokens[selectedToken].icon"></span>
                    <br />
                </label>
            </div>
            <!-- Textarea -->
            <div class=" z-40 max-w-4xl mx-auto px-4 sm:px-6 lg:px-0">
                <!-- Input -->
                <div
                    class=" overflow-hidden rounded-box bg-columns border-1.5 border-theme-layout h-[98px] flex flex-col border relative">
                    <div v-if="dropping" class="  px-1.5  -mt-[1.5px]  divide-x-[0.9px] divide-x-theme-table border-theme-layout overflow-hidden
                                     bg-theme-tertiary w-full flex space-x-[0.2px]">
                        <button v-for="denomimation in denominationList" :key="denomimation"
                            @click="[setPoolDenomination(denomimation)]"
                            class="  bg-theme-tertiary w-full  px-2 py-2 text-[12.4px] font-bold  text-theme-secondary bg-columns  border-theme-lux hover:bg-theme-secondary  transition-colors">
                            {{ denomimation }}
                        </button>
                    </div>
                    <textarea v-if="!dropping" resizeable="false" class=" h-[50px] text-[12px] p-3 sm:p-4 pb-0  block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="Drop hi, ₿..."></textarea>

                    <!-- Toolbar -->
                    <div
                        class="  pt-0.5 bg-columns  border-theme-layout mt-3 absolute bottom-px inset-x-px px-2 pb-1.5 rounded-b-lg bg-layer">
                        <div class="flex flex-wrap justify-between items-center gap-2">
                            <!-- Button Group -->
                            <div class="flex items-center">





                                <button @click="startDrop()" :class="dropping ? 'border' : ''"
                                    class=" mr-1 h-[30px] border-theme-layout  bg-theme-tertiary text-theme-primary font-semibold  px-2 py-1 text-[12px] font-medium rounded-xl transition-all duration-200">
                                    <!-- text-[#db2777] -->
                                    <svg :class="dropping ? ' text-red-400 ' : ' text-theme-tertiary opacity-60 '"
                                        class=" w-6 h-6 inline-flex" width="40" height="40" viewBox="0 0 40 40"
                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                            fill="currentColor" />
                                    </svg>
                                </button>

                                <!-- <dropdownDropFunds /> -->
                                <template v-if="dropping">
                                    <dropdownTokensInlineChat v-if="tokens.length > 0" class="  mr-2 lg:ml-0 z-0 "
                                        :callback="(item, index) => {
                                            selectedToken = index
                                        }" :dropdown="{
                                            title: '',
                                            selected: selectedToken,
                                            useSearch: true,
                                            list: tokens.map((token) => {
                                                return {
                                                    ...token,
                                                    // icon: ``,
                                                    // name: token.name,
                                                    // totalTrades: 4,
                                                }
                                            }),
                                        }" />
                                </template>


                                <button variant="outline"
                                    class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                                    <!-- text-[#db2777] -->
                                    <svg class="shrink-0 w-5 h-5 " xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                </button>
                            </div>
                            <!-- End Button Group -->

                            <!-- Button Group -->
                            <div class="flex items-center gap-x-1">


                                <button variant="outline"
                                    class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                                    <!-- text-[#db2777] -->
                                    <svg class="shrink-0 w-5 h-5 " width="18" height="26" viewBox="0 0 18 26"
                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M1.92075 13.5692C1.70495 13.0609 1.11788 12.8237 0.609505 13.0395C0.10113 13.2553 -0.136043 13.8424 0.0797645 14.3508L1.92075 13.5692ZM17.9208 14.3508C18.1366 13.8424 17.8994 13.2553 17.391 13.0395C16.8826 12.8237 16.2956 13.0609 16.0798 13.5692L17.9208 14.3508ZM8.00026 25C8.00026 25.5523 8.44797 26 9.00026 26C9.55254 26 10.0003 25.5523 10.0003 25H8.00026ZM12.823 5.8V10.6H14.823V5.8H12.823ZM5.17755 10.6V5.8H3.17755V10.6H5.17755ZM9.00026 14.4C6.88458 14.4 5.17755 12.6942 5.17755 10.6H3.17755C3.17755 13.8077 5.78892 16.4 9.00026 16.4V14.4ZM12.823 10.6C12.823 12.6942 11.1159 14.4 9.00026 14.4V16.4C12.2116 16.4 14.823 13.8077 14.823 10.6H12.823ZM9.00026 2C11.1159 2 12.823 3.70576 12.823 5.8H14.823C14.823 2.5923 12.2116 0 9.00026 0V2ZM9.00026 0C5.78892 0 3.17755 2.5923 3.17755 5.8H5.17755C5.17755 3.70576 6.88458 2 9.00026 2V0ZM9.00026 18.24C5.81651 18.24 3.08575 16.3136 1.92075 13.5692L0.0797645 14.3508C1.54896 17.8117 4.99016 20.24 9.00026 20.24V18.24ZM16.0798 13.5692C14.9148 16.3136 12.184 18.24 9.00026 18.24V20.24C13.0104 20.24 16.4516 17.8117 17.9208 14.3508L16.0798 13.5692ZM8.00026 19.24V25H10.0003V19.24H8.00026Z"
                                            fill="currentColor" />
                                    </svg>
                                </button>
                                <!-- End Mic Button -->

                                <!-- Send Button -->
                                <button type="button"
                                    class="inline-flex shrink-0 justify-center items-center size-8 rounded-box bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:z-10 focus:outline-hidden focus:bg-primary-focus">
                                    <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 24 24" stroke-width="3.5" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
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

import moneyDrops from "./money.drops.chat.vue";
import dropdownDropFunds from "../micros/dropdown.drop.funds.vue";
import dropdownTokensInlineChat from "../micros/dropdown.tokens.inline.chat.vue";
import dropdownTokensInline from "../micros/dropdown.tokens.inline.vue";
import heroMoneyFlow from "./hero.money.flow.vue";
import moneyTimeline from "./money.timeline.vue";
import messageMoneyList from "./message.money.list.vue";
import tokens from "@/data/tokens";
console.log(tokens)
import dropdownTokens from "../micros/dropdown.tokens.vue";

import desktopMoneySend from './desktop.money.send.vue';
import copy from '../micros/copy.vue';

import moneyClaimQuick from "./money.claim.quick.vue";
import moneySendQuickFlat from "./money.send.quick.flat.vue";
import moneySendQuick from './money.send.quick.vue';
import Create from './create.vue';
export default {
    name: 'Transfers',

    props: {
        callback: {
            type: Function,
            required: false,
        },
        vaults: {
            type: Array,
            default: () => [
                {
                    id: 1,
                    name: 'Tokyo Growth',
                    strategy: 'High Yield Strategy',
                    apy: 12.3,
                    roi: 12.3,
                    tvl: 500000,
                    depositCap: 1000000,
                    balance: 250.00,
                    status: 'Open',
                    lockedUpTime: 30,
                    lockedUntil: Date.now() + 86400000 * 30,
                    logo: 'https://img.daisyui.com/images/profile/demo/2@94.webp'
                },

            ]
        }
    },
    components: {
        moneyDrops,
        dropdownDropFunds,
        dropdownTokensInlineChat,
        dropdownTokensInline,
        heroMoneyFlow,
        moneyTimeline,
        messageMoneyList,
        moneyClaimQuick,
        moneySendQuickFlat,
        dropdownTokens,
        desktopMoneySend,
        copy,
        moneySendQuick,
        Create
    },
    async mounted() {
        this.vaults ? this.loading = false : this.loading = true;
        setTimeout(() => {
            this.loading = false;
        }, 2400)

        console.log(this.GLOBAL_PROGRAM_INSTANCE)
        this.connection = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection

        //      await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection
        //
        //await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.getUserVaultBalance(this.vaultId);

        // this.accounts = new ACCOUNTS(this.connection, null);
        // this.pools = await this.accounts.getPools();
        // this.commitments = await this.accounts.getCommitments();
        // console.log(this.pools, this.commitments);

        // setTimeout(() => {
        //     for (const v in this.vaults) {
        //         this.vaults.push(v);
        //         this.filteredVaults();
        //     }
        // }, 20000)

    },
    data() {
        return {
            form: {
                recipientAddress: ``,
                amount: 0,
                poolMint: ``,
                proof: ``,
            },
            errors: {},
            dropping: false,
            denominationList: [
                0.15, 0.5, 10, 20, 50, 100, 1000  //
            ],
            selectedToken: 0,
            tokens: tokens,
            gainsPanel: 'all',
            loading: true,
            gridCols: 'grid-cols-[320px_120px_120px_140px_160px_170px_180px]',
            headers: ['Vault', 'Description', 'ROI', 'Lockup / Locked Until', 'TVL / Cap', 'Your Balance', 'Age'],
            currentPage: 1,
            itemsPerPage: 16,
            filters: {
                search: '',
                status: 'all',
                performance: 'all',
                minTvl: '',
                maxTvl: '',
                sortBy: 'createdAt',
                sortDesc: true
            },
        };
    },
    computed: {
        hasActiveFilters() {
            return this.filters.search !== '' ||
                this.filters.status !== 'all' ||
                this.filters.performance !== 'all' ||
                this.filters.minTvl !== '' ||
                this.filters.maxTvl !== ''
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
                    filtered = filtered.filter(vault => vault.roi > 0)
                } else if (this.filters.performance === 'losing') {
                    filtered = filtered.filter(vault => vault.roi < 0)
                }
            }

            // Apply TVL range filter
            if (this.filters.minTvl !== '') {
                const minTvl = parseFloat(this.filters.minTvl)
                if (!isNaN(minTvl)) {
                    filtered = filtered.filter(vault => vault.tvl >= minTvl)
                }
            }
            if (this.filters.maxTvl !== '') {
                const maxTvl = parseFloat(this.filters.maxTvl)
                if (!isNaN(maxTvl)) {
                    filtered = filtered.filter(vault => vault.tvl <= maxTvl)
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
        },
        paginatedVaults() {
            const start = (this.currentPage - 1) * this.itemsPerPage
            const end = start + this.itemsPerPage
            return this.filteredVaults.slice(start, end)
        },
        totalPages() {
            return Math.ceil(this.filteredVaults.length / this.itemsPerPage)
        },
        startIndex() {
            return (this.currentPage - 1) * this.itemsPerPage
        },
        endIndex() {
            return Math.min(this.startIndex + this.itemsPerPage, this.filteredVaults.length)
        },
        visiblePages() {
            const pages = []
            const total = this.totalPages
            const current = this.currentPage

            if (total <= 7) {
                for (let i = 1; i <= total; i++) {
                    pages.push(i)
                }
            } else {
                if (current <= 4) {
                    for (let i = 1; i <= 5; i++) {
                        pages.push(i)
                    }
                    pages.push('...')
                    pages.push(total)
                } else if (current >= total - 3) {
                    pages.push(1)
                    pages.push('...')
                    for (let i = total - 4; i <= total; i++) {
                        pages.push(i)
                    }
                } else {
                    pages.push(1)
                    pages.push('...')
                    for (let i = current - 1; i <= current + 1; i++) {
                        pages.push(i)
                    }
                    pages.push('...')
                    pages.push(total)
                }
            }

            return pages.filter(page => page !== '...' || pages.indexOf(page) === pages.lastIndexOf(page))
        }
    },
    methods: {
        setPoolDenomination(denomimation) {
            this.form.amount = denomimation;
        },
        startDrop() {
            if (this.dropping == true) {
                this.dropping = false
            } else {
                this.dropping = true
            }
            //alert(this.dropping)
            this.$forceUpdate()

        },
        formatNumber(num) {
            if (num >= 1000000) {
                return (num / 1000000).toFixed(1) + 'M';
            } else if (num >= 1000) {
                return (num / 1000).toFixed(0) + 'k';
            }
            return num.toString();
        },
        async refreshVaults() {
            this.loading = true
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                this.$emit('refresh-vaults')
            } catch (error) {
                console.error('Error refreshing vaults:', error)
            } finally {
                this.loading = false
            }
        },
        clearAllFilters() {
            this.filters = {
                search: '',
                status: 'all',
                performance: 'all',
                minTvl: '',
                maxTvl: '',
                sortBy: 'createdAt',
                sortDesc: true
            }
            this.currentPage = 1
        },
        goToPage(page) {
            if (page >= 1 && page <= this.totalPages && page !== '...') {
                this.currentPage = page
            }
        },
        launchConfetti(event) { }
    }
}
</script>

<style scoped>
/* Transfer Drop-in Animation */
.transfer-drop-enter-active {
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    animation: dropIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.transfer-drop-enter-from {
    opacity: 0;
    transform: translateY(-50px) scale(0.8);
}

.transfer-drop-enter-to {
    opacity: 1;
    transform: translateY(0) scale(1);
}

.transfer-drop-move {
    transition: transform 0.5s ease;
}

/* Individual transfer item animation */
.transfer-item {
    animation: slideInFromTop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Keyframes for drop-in effect */
@keyframes dropIn {
    0% {
        opacity: 0;
        transform: translateY(-60px) scale(0.85);
        filter: blur(4px);
    }

    50% {
        opacity: 0.8;
        transform: translateY(10px) scale(0.95);
        filter: blur(2px);
    }

    100% {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

@keyframes slideInFromTop {
    0% {
        opacity: 0;
        transform: translateY(-40px) rotateX(-90deg);
        filter: blur(3px);
    }

    60% {
        opacity: 0.7;
        transform: translateY(5px) rotateX(0deg);
        filter: blur(1px);
    }

    100% {
        opacity: 1;
        transform: translateY(0) rotateX(0deg);
        filter: blur(0);
    }
}

/* Container for staggered animations */
.transfer-items-container {
    position: relative;
}

/* Hover effects for transfer items */
.transfer-item:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Mobile optimization */
@media (max-width: 768px) {
    .transfer-drop-enter-active {
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .transfer-item {
        animation: slideInFromTop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
}
</style>