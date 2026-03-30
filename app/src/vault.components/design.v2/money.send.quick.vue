<template>
    <div class="">
        <Dialog v-model:open="open">
            <DialogTrigger as-child>
                <span class="  gap-y-1 flex flex-col justify-center items-center ">
                    <button variant="outline"
                        class=" mr-1 h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold border px-2 py-1 text-[12px] font-medium rounded-xl transition-all duration-200">
                        <!-- text-[#db2777] -->
                        <svg class="text-green-300 w-6 h-6 inline-flex" width="40" height="40" viewBox="0 0 40 40"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                fill="currentColor" />
                        </svg>
                    </button>
                </span>
            </DialogTrigger>
            <DialogContent
                class=" font-mono bg-columns lg:mt-0 mt-[6rem] border-0 lg:border rounded-tl-box rounded-tr-box  lg:rounded-box overflow-hidden p-0 md:max-h-[500px] md:max-w-[500px] lg:max-w-[540px]">
                <main class=" lg:top-0  h-[calc(100vh-10.0rem)]  pb-2 flex h-[420px] flex-1 flex-col overflow-hidden">
                    <header
                        class="flex h-10 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                        <div class=" text-[13px] font-semibold flex items-center gap-2 px-4">
                            <BreadcrumbLink class="flex" href="#">
                                {{ intent == 'send' ? 'Send' : 'Claim' }} <span
                                    class="  left-[3.1px] relative flex items-center ">
                                    <button
                                        class=" flex border-theme-layout bg-theme-tertiary  text-theme-primary font-semibold px-1 py-0.5 text-[11px] font-medium rounded-lg transition-all duration-200">
                                        <svg class=" text-green-500 w-4 h-4" width="40" height="40" viewBox="0 0 40 40"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M28 17.4139L21.6657 15.3866C21.3438 15.2836 21.0168 15.5303 21.0168 15.8761V32.7936C21.0168 32.9414 21.1609 33.043 21.2899 32.9769L21.6818 32.7757C24.5797 31.2884 26.9335 28.8653 28.3916 25.8719C29.4492 23.7007 30 21.3018 30 18.8692V18.7155C30 18.2415 29.6833 17.8294 29.234 17.7185L28 17.4139Z"
                                                fill="currentColor" />
                                            <path
                                                d="M21.0168 12.2679C21.0168 12.7166 21.3012 13.1132 21.7188 13.2469L28 15.2571L29.3597 15.6647C29.6798 15.7606 30 15.5144 30 15.1725V12.1608C30 10.8289 29.1796 9.63826 27.9513 9.21273L21.6768 7.03898C21.3526 6.92669 21.0168 7.1739 21.0168 7.52475V12.2679Z"
                                                fill="currentColor" />
                                            <path
                                                d="M12 15.2635L18.3142 13.2462C18.7321 13.1127 19.0168 12.716 19.0168 12.2672V7.51314C19.0168 7.16229 18.6809 6.91508 18.3567 7.02737L12.0487 9.21273C10.8204 9.63826 10 10.8289 10 12.1608V15.1745C10 15.5159 10.3191 15.7619 10.6389 15.6671L12 15.2635Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.0168 15.875C19.0168 15.5293 18.6899 15.2826 18.368 15.3855L12 17.4199L10.7687 17.7201C10.3181 17.83 10 18.2428 10 18.7178V18.8692C10 21.3018 10.5508 23.7007 11.6084 25.8719C13.0665 28.8653 15.4203 31.2884 18.3182 32.7757L18.7101 32.9769C18.8553 33.0514 19.0168 32.9362 19.0168 32.7697V15.875Z"
                                                fill="currentColor" />
                                        </svg>
                                    </button>
                                </span>
                            </BreadcrumbLink>
                        </div>
                    </header>
                    <div class="  h-[470px]  flex flex-1 flex-col gap-4 overflow-y-auto p-0.5 pt-0">
                        <div class="  justify-center items-center w-full flex flex-col z-50">
                            <!---- tabs ----->
                            <div
                                class=" fixed top-0 mt-5 border-theme-layout    rounded flex items-center justify-start ">
                                <div
                                    class=" shadow-lg border bg-theme-secondary rounded-xl border-theme-layout px-1 py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                                    <button @click="intent = 'send'"
                                        :class="intent === 'send' ? ' text-red-400 border-theme-layout  bg-theme-tertiary   font-bold' : ' hover:text-theme-primary'"
                                        class="px-3 py-1 text-[12px]  rounded-lg transition-all duration-200">
                                        Send
                                    </button>
                                    <button @click="intent = 'claim'"
                                        :class="intent === 'claim' ? ' text-red-400 border-theme-layout  bg-theme-tertiary  font-bold' : ' hover:text-theme-primary'"
                                        class="px-3 py-1 text-[12px]  rounded-lg transition-all duration-200">
                                        Claim
                                    </button>
                                </div>
                            </div>
                            <!-- <Studio class=" lg:p-5 lg:rounded  w-full  p-0 " /> -->
                            <div v-if="intent == 'send'"
                                class=" 
                             pt-2 h-[400px] lg:h-[400px] overflow-y-scroll mt-2 px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
                                <div class="  lg:p-5 lg:rounded  w-full max-w-lg p-3 ">
                                    <form @submit.prevent="createVault"
                                        class="space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                                        <!-- Form Header with Visual Enhancements -->
                                        <dropdownTokens v-if="tokens.length > 0" class=" ml-0 z-0 " :callback="(item, index) => {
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
                                        <!-- Recipient (for send intent) -->
                                        <div v-if="intent === 'send'" class="space-y-2 group">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Recipient Address *
                                            </label>
                                            <div class="relative">
                                                <input v-model="form.recipientAddress" type="text"
                                                    placeholder="e.g.,    PrIIBIjANBg..." readonly
                                                    class=" bg-theme-tertiary  w-full h-[34px] px-4 pr-10 rounded-md text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
                                                    :class="{ 'border-red-500': errors.recipientAddress, '': form.recipientAddress }" />
                                                <button type="button" @click="pasteFromClipboard('recipientAddress')"
                                                    class="absolute right-2 top-1/2 transform -translate-y-1/2 text-theme-primary hover:text-blue-400 transition-colors duration-200"
                                                    title="Paste from clipboard">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>
                                            <p v-if="errors.recipientAddress"
                                                class="text-red-400 text-xs mt-1 flex items-center animate-pulse">
                                                <svg class="w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 24 24" fill="currentColor">
                                                    <path fill-rule="evenodd"
                                                        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                                                        clip-rule="evenodd" />
                                                </svg>
                                                {{ errors.recipientAddress }}
                                            </p>
                                        </div>
                                        <!-- Transfer Amount -->
                                        <div class="space-y-2">
                                            <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                Amount (USDC)
                                            </label>
                                            <span class=" flex flex-col">
                                                <input v-model="form.amount" type="number" step="0.01" readonly
                                                    placeholder="Pool., 1000"
                                                    class="font-mono  font-semibold rounded-[0px] rounded-bl-0 rounded-tl-md rounded-tr-md bg-theme-tertiary  w-full h-[36px] px-3  text-[18px] text-theme-primary  border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                                    :class="{ 'border-red-500': errors.amount }" />
                                                <div class=" -mt-[1.5px] border-t divide-x-[0.9px] divide-x-theme-table border-theme-table overflow-hidden
                                         rounded-bl-md rounded-br-md bg-theme-tertiary w-full flex space-x-[0.2px]">
                                                    <button v-for="denomimation in denominationList" :key="denomimation"
                                                        @click="[setPoolDenomination(denomimation)]"
                                                        class=" bg-theme-tertiary w-full  px-2 py-2 text-[12.4px] font-bold  text-theme-secondary bg-columns border border-theme-lux hover:bg-theme-secondary  transition-colors">
                                                        {{ denomimation }}
                                                    </button>
                                                </div>
                                            </span>
                                            <p v-if="errors.amount" class="text-red-500 text-xs mt-1 flex items-center">
                                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                {{ errors.amount }}
                                            </p>
                                        </div>
                                        <!-- Proof -->
                                        <div class="space-y-2 group">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Proof *
                                            </label>
                                            <div class="relative">
                                                <input v-model="form.proof" type="text" placeholder="e.g.,    xxxxx"
                                                    readonly
                                                    class=" bg-theme-tertiary  w-full h-[34px] px-4 pr-10 rounded-md text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
                                                    :class="{ 'border-red-500': errors.proof, '': form.proof }" />
                                                <button type="button" @click="pasteFromClipboard('proof')"
                                                    class="absolute right-2 top-1/2 transform -translate-y-1/2 text-theme-primary hover:text-blue-400 transition-colors duration-200"
                                                    title="Paste from clipboard">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>
                                            <p v-if="errors.proof"
                                                class="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                {{ errors.proof }}
                                            </p>
                                        </div>
                                        <div class=" space-y-2  border-theme-layout pt-1">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Funds can only be claimed by recipient & unrecoverable
                                            </label>

                                            <!-- Step 1: Basic Information (Always visible) -->
                                            <div class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Step 1: Enter Transaction Details
                                                </label>
                                                <p class="text-xs text-neutral-500">
                                                    Fill in recipient and amount to proceed
                                                </p>
                                            </div>

                                            <!-- Step 2: Proof Download Section (Only after basic info) -->
                                            <div v-if="hasBasicInfo && !proofSaved" class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Step 2: Download Proof File
                                                </label>
                                                <button @click="downloadProof" type="button"
                                                    class="w-full h-[36px] px-4 bg-blue-600 text-white text-[14px] font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl">
                                                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M12 10v6m0 0l-3-3m3 3l3-3M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z">
                                                        </path>
                                                    </svg>
                                                    Download Proof File
                                                </button>
                                                <p class="text-xs text-neutral-500">
                                                    Save this file securely. It's required to claim funds.
                                                </p>
                                            </div>

                                            <!-- Step 3: Proof Confirmation Section (Only after download) -->
                                            <div v-if="proofSaved" class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Step 3: Confirm Last 4 Values
                                                </label>
                                                <div class="flex space-x-2">
                                                    <input v-for="(char, index) in last4Values" :key="index"
                                                        v-model="confirmedValues[index]" :placeholder="`${index + 1}`"
                                                        maxlength="1"
                                                        class="w-10 h-10 text-center bg-theme-tertiary border border-theme-layout rounded-md text-[14px] font-semibold focus:outline-none focus:border-blue-500"
                                                        @input="onValueInput(index, $event)">
                                                </div>
                                                <p v-if="confirmationError" class="text-red-500 text-xs mt-1">
                                                    {{ confirmationError }}
                                                </p>
                                            </div>

                                            <!-- Step 4: Final Send Button (Only after all steps) -->
                                            <div v-if="canSend" class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Step 4: Confirm Transaction
                                                </label>
                                                <div class="flex justify-end space-x-3 pt-2 ">
                                                    <button @click="[send()]" :disabled="isSubmitting"
                                                        class=" text-theme-tertiary flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-green-600 text-[14px] font-semibold rounded-lg hover:bg-green-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-xl transform hover:scale-40 relative overflow-hidden group">
                                                        <div v-if="isSubmitting"
                                                            class="absolute inset-0 bg-white opacity-20 animate-pulse">
                                                        </div>
                                                        <svg v-if="isSubmitting"
                                                            class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                                            xmlns="http://www.w3.org/2000/svg" fill="none"
                                                            viewBox="0 0 24 24">
                                                            <circle class="opacity-25" cx="12" cy="12" r="10"
                                                                stroke="currentColor" stroke-width="4"></circle>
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
                                    </form>
                                </div>
                            </div>
                            <div v-if="intent == 'claim'"
                                class="   pt-10 h-[400px] lg:h-[400px] overflow-y-scroll mt-2 px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
                                <div class="  lg:p-5 lg:rounded  w-full max-w-lg p-3 ">
                                    <form @submit.prevent="createVault"
                                        class="space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                                        <!-- Form Header with Visual Enhancements -->
                                        <dropdownTokens v-if="tokens.length > 0" class=" ml-0 z-0 " :callback="(item, index) => {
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

                                        <!-- Transfer Amount -->
                                        <div class="space-y-2">
                                            <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                Amount (USDC)
                                            </label>
                                            <span class=" flex flex-col">
                                                <input v-model="form.amount" type="number" step="0.01" readonly
                                                    placeholder="Pool., 1000"
                                                    class=" font-semibold rounded-[0px] rounded-bl-0 rounded-tl-md rounded-tr-md bg-theme-tertiary  w-full h-[36px] px-3  text-[14px] text-theme-primary  border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                                    :class="{ 'border-red-500': errors.amount }" />
                                                <div class=" -mt-[1.5px] border-t divide-x-[0.9px] divide-x-theme-table border-theme-table overflow-hidden
                                         rounded-bl-md rounded-br-md bg-theme-tertiary w-full flex space-x-[0.2px]">
                                                    <button v-for="denomimation in denominationList" :key="denomimation"
                                                        @click="[setPoolDenomination(denomimation)]"
                                                        class=" bg-theme-tertiary w-full  px-2 py-2 text-[12.4px] font-bold  text-theme-secondary bg-columns border border-theme-lux hover:bg-theme-secondary  transition-colors">
                                                        {{ denomimation }}
                                                    </button>
                                                </div>
                                            </span>
                                            <p v-if="errors.amount" class="text-red-500 text-xs mt-1 flex items-center">
                                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                {{ errors.amount }}
                                            </p>
                                        </div>
                                        <!-- Proof -->
                                        <div class="space-y-2 group">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Proof *
                                            </label>
                                            <div class="relative">
                                                <input v-model="form.proof" type="text" placeholder="e.g.,    xxxxx"
                                                    readonly
                                                    class=" bg-theme-tertiary  w-full h-[34px] px-4 pr-10 rounded-md text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
                                                    :class="{ 'border-red-500': errors.proof, '': form.proof }" />
                                                <button type="button" @click="pasteFromClipboard('proof')"
                                                    class="absolute right-2 top-1/2 transform -translate-y-1/2 text-theme-primary hover:text-blue-400 transition-colors duration-200"
                                                    title="Paste from clipboard">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>
                                            <p v-if="errors.proof"
                                                class="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                {{ errors.proof }}
                                            </p>
                                        </div>

                                        <div class=" space-y-2  border-theme-layout pt-1">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Funds can only be claimed by recipient & unrecoverable
                                            </label>
                                            <!-- Action Buttons -->
                                            <div class="flex justify-end space-x-3 pt-2 ">
                                                <button @click="[claim()]" :disabled="isSubmitting"
                                                    class=" text-theme-tertiary flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-theme-tertiary text-[14px] font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-xl transform hover:scale-40 relative overflow-hidden group">
                                                    <div v-if="isSubmitting"
                                                        class="absolute inset-0 bg-white opacity-20 animate-pulse">
                                                    </div>
                                                    <svg v-if="isSubmitting"
                                                        class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                                        xmlns="http://www.w3.org/2000/svg" fill="none"
                                                        viewBox="0 0 24 24">
                                                        <circle class="opacity-25" cx="12" cy="12" r="10"
                                                            stroke="currentColor" stroke-width="4"></circle>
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

                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </DialogContent>
        </Dialog>

    </div>
</template>

<script>
import dropdownTokens from "../micros/dropdown.tokens.vue";

import tokens from "@/data/tokens";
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
                0.5, 10, 100, 1000  //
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
=== PRIVATE PAYMENT PROOF FILE ===

IMPORTANT: Keep this file secure! It is required to claim your funds.

TRANSACTION DETAILS:
Amount: ${this.form.amount} USDC
Recipient: ${this.form.recipientAddress || 'Not specified'}
Date: ${new Date().toLocaleString()}

PROOF KEY (Required for claiming):
${this.generatedProof}

LAST 4 CHARACTERS (For confirmation):
${this.generatedProof.slice(-4)}

INSTRUCTIONS:
1. Save this file in a secure location
2. Share the proof key ONLY with the intended recipient
3. Use the proof key to claim funds when ready
4. Do not lose this file - funds cannot be recovered without it

SECURITY NOTES:
- This proof is unique to this transaction
- Anyone with this proof can claim the funds
- Store it securely like a password
- Keep backups in multiple safe locations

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

<style scoped>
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