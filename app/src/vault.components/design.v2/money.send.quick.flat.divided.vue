<template>
    <div class="  px-2 lg:px-0 ">
        <!--  h-[470px] max-w-4xl  px-2 lg:px-20  -->
        <div class="  items-center font-mono flex flex-1 flex-col gap-4 overflow-y-auto p-0.5 pt-0">
            <div class="   justify-center items-center w-full max-w-full flex flex-col z-10">
                <span class=" py-1 border flex w-full ">
                    <span class=" flex w-1/2 ">
                        <div
                            class=" pb-6   rounded-md  pt-0  h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-14.3rem)]  overflow-hidden -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">



                            <div class="  lg:p-5 lg:rounded  w-full  p-3  ">

                                <div
                                    class=" uppercase relative z-10 max-w-full mx-auto  lg:py-6 py-10 flex flex-row justify-between lg:flex-row items-center">
                                    <!-- Left text -->
                                    <div class=" text-neutral-300 justify-start  w-full lg:w-1/2 text-left">
                                        <h1
                                            class=" w-[300px] font-mono text-xl md:text-xl font-extrabold leading-tight tracking-tight ">
                                            The<br /> Solana-native
                                            <span class="font-mono"></span><br />
                                            ANONYMOUS <span class="  "> </span><br />PAYMENT PROTOCOL.
                                        </h1>
                                        <p class=" w-[400px] font-mono  mt-6 text-xs lg:text-lg text-white/70 max-w-md">
                                            Payments hidden from the eyes that watch.
                                        </p>
                                        <p
                                            class=" w-[400px] font-mono  mt-2 text-[12px] lg:text-md text-white/70 max-w-md">
                                            Fast. Non-custodial. Encryted.
                                        </p>
                                    </div>

                                </div>
                                <label
                                    class=" mt-8 text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                                    <br />INSTRUCTIONS:<br />
                                    1. Save proof file in a secure location<br />
                                    2. Share the proof key ONLY with the intended recipient<br />
                                    3. The recipient will use the proof key to claim funds when ready<br />
                                    4. Do not lose this file - funds cannot be recovered without
                                    it<br /><br />
                                    SECURITY NOTES:<br />
                                    - This proof is unique to this transaction<br />
                                    - Store it securely like a password<br />
                                    - Keep backups in multiple safe locations
                                </label>

                            </div>
                        </div>

                    </span>
                    <span class=" border flex w-3/4 ">
                        <div
                            class=" pb-6   rounded-md  pt-0  h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-12.3rem)]  overflow-hidden -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
                            <div class="  lg:p-2 lg:rounded  w-full  p-3 ">
                                <moneyDrops class=" " />
                            </div>
                        </div>
                    </span>
                    <span class="  px-8 flex  flex-col w-3/5 ">
                        <div v-if="false" class="  
       lg:block  z-20 lg:py-0   mt-1 px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
                            <div class=" border-b justify-between flex lg:px-2   w-full  p-0 ">


                                <form @submit.prevent="createVault"
                                    class="  flex rounded-2xl  border-theme-layout transition-all duration-300 ">
                                    <!-- Form Header with Visual Enhancements -->
                                    <div
                                        class="  w-full  top-0 mt-0 border-theme-layout  rounded flex items-center justify-start ">
                                        <span class="  w-full flex justify-between">

                                            <span class=" ml-0 lg:ml-0 lg:mr-1 ">
                                                <!-- rounded-xl  bg-columns 
                                         
                                        
                                         rounded-tl-xl rounded-tr-xl
                                        -->
                                                <div
                                                    class="  rounded-tl-xl rounded-tr-xl   border-red-300 px-0 py-1 h-[40px] text-theme-tertiary flex items-center lg:-space-x-0.5  -space-x-1  ">
                                                    <div :class="intent === 'send' ? ' z-40 bg-columns ' : ''"
                                                        class="  w-[86px] border-l border-r border-t   border-theme-layout px-1 py-0.5 h-[32px] text-theme-tertiary flex items-center  ">
                                                        <button @click="intent = 'send'"
                                                            :class="intent === 'send' ? ' text-theme-primary border-theme-layout   font-medium' : ' hover:text-theme-primary'"
                                                            class=" w-full px-3 py-1.5 text-[12px]  rounded-lg transition-all duration-200">
                                                            SEND <svg v-if="intent === 'send'"
                                                                class=" relative -top-[1.5px] w-3 h-3 inline-flex "
                                                                xmlns="http://www.w3.org/2000/svg" fill="none"
                                                                viewBox="0 0 24 24" stroke-width="1.5"
                                                                stroke="currentColor">
                                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                                    d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                                            </svg>
                                                        </button>
                                                    </div>

                                                    <div :class="intent === 'claim' ? ' border-l z-40 bg-columns ' : ''"
                                                        class=" w-[96px] z-10 -ml-[1px]  border-r border-t  border-theme-layout px-0.5 py-1 h-[32px] text-theme-tertiary flex items-center space-x-0.5   ">
                                                        <button @click="intent = 'claim'"
                                                            :class="intent === 'claim' ? ' text-theme-primary border-theme-layout   font-medium' : ' hover:text-theme-primary'"
                                                            class=" w-full px-3 py-1.5 text-[12px]  rounded-lg transition-all duration-200">
                                                            CLAIM
                                                            <svg v-if="intent === 'claim'"
                                                                class=" relative -top-[1.5px] w-3 h-3 inline-flex "
                                                                xmlns="http://www.w3.org/2000/svg" fill="none"
                                                                viewBox="0 0 24 24" stroke-width="1.5"
                                                                stroke="currentColor">
                                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                                    d="m4.5 4.5 15 15m0 0V8.25m0 11.25H8.25" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                    <div v-if="false"
                                                        :class="intent === 'request' ? ' border-l z-40 bg-columns ' : ''"
                                                        class=" w-[106px] z-1 -ml-[1px]  border-r border-t   border-theme-layout px-1 py-0.5 h-[32px] text-theme-tertiary flex items-center space-x-0.5   ">
                                                        <button @click="intent = 'request'"
                                                            :class="intent === 'request' ? ' text-theme-primary border-theme-layout   font-medium' : ' hover:text-theme-primary'"
                                                            class=" w-full px-3 py-1.5 text-[12px]  rounded-lg transition-all duration-200">
                                                            REQUEST
                                                            <svg v-if="intent === 'request'"
                                                                xmlns="http://www.w3.org/2000/svg" fill="none"
                                                                viewBox="0 0 24 24" stroke-width="1.5"
                                                                stroke="currentColor"
                                                                class=" relative -top-[1.5px] w-3 h-3 inline-flex ">
                                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                                    d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
                                                            </svg>
                                                        </button>
                                                    </div>

                                                </div>
                                            </span>
                                        </span>
                                    </div>
                                </form>
                                <div
                                    class=" hidden lg:block lg:w-[150px] ml-2 mt-1.5 flex  justify-end items-center    border-red-500 py-1 h-[30px] text-theme-tertiary items-center space-x-0.5   ">
                                    <span
                                        class=" justify-end  w-full hover:text-neutral-300  cursor-pointer mb-1    text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                                        <div class="  flex lg:mb-0.5 px-0">
                                            <div
                                                class="relative -bottom-[1px] h-[22px] flex items-center mr-1 border-theme-layout px-0 sm:px-0 px-0 lg:px-0">
                                                <div class="flex lg:flex lg:justify-between lg:items-center">
                                                    <div
                                                        class="text-right flex items-center space-x-1 text-theme-primary">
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
                                                                2,830
                                                                <span
                                                                    class="opacity-60 ml-0.5 inline-flex font-medium text-theme-tertiary">
                                                                    .03
                                                                </span>
                                                            </span>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <button variant="outline"
                                            class=" flex items-center mr-2 h-[22.4px] border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold  px-1 py-1 text-[12px] font-medium rounded-md transition-all duration-200">
                                            <!-- text-[#db2777] -->
                                            <svg class="text-neutral-300 w-4 h-4 inline-flex"
                                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                stroke-width="1.5" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M12 4.5v15m7.5-7.5h-15" />
                                            </svg>
                                        </button>

                                    </span>
                                </div>
                            </div>
                        </div>
                        <div v-if="intent == 'send'"
                            class="  mt-2 
    lg:py-4  h-[calc(100vh-10.0rem)]   lg:h-full overflow-y-scroll lg:-mt-[1px] px-0 border-theme-layout w-full flex items-start justify-center pl-0.5">
                            <div class="  border-neutral-900 lg:p-0.5 lg:rounded  w-full max-w-lg p-3 ">
                                <form @submit.prevent="createVault"
                                    class="  pb-4 space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                                    <!-- Form Header with Visual Enhancements -->
                                    <label v-if="false"
                                        class="  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">
                                        - Your payment is private<br />
                                    </label>

                                    <!-- <dropdownTokens v-if="tokens.length > 0" class=" ml-0 z-0 " :callback="(item, index) => {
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
                            }" /> -->

                                    <template v-if="true">
                                        <!-- Transfer Amount -->
                                        <div class=" mt-6 space-y-2">
                                            <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                Amount (USDC)
                                            </label>
                                            <span class="  flex flex-col">
                                                <span class=" border items-center flex rounded-bl-0    ">
                                                    <!-- readonly -->
                                                    <input v-model="form.amount" type="number" step="0.01"
                                                        placeholder="0.00"
                                                        class="font-mono  font-semibold rounded-[0px] rounded-bl-0 rounded-tl-md rounded-tr-md bg-transparent  w-full h-[36px] px-3  text-[24px] text-theme-primary 
                                             border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                                        :class="{ 'border-red-500': errors.amount }" />

                                                    <dropdownTokensInlineSquare v-if="tokens.length > 0"
                                                        class="  mr-2 lg:ml-0 z-0 " :callback="(item, index) => {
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
                                                </span>

                                                <div class="  -mt-[1.5px] border-t divide-x-[0.9px] divide-x-theme-table border-theme-table overflow-hidden
                                         bg-theme-tertiary w-full flex space-x-[0.2px]">
                                                    <button v-for="denomimation in denominationList" :key="denomimation"
                                                        @click="[setPoolDenomination(denomimation)]"
                                                        class=" border w-full  px-2 py-2 text-[12.4px] font-bold  text-theme-secondary bg-columns  border-theme-layout hover:bg-theme-secondary  transition-colors">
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
                                        <!-- Recipient (for send intent) -->
                                        <div v-if="intent === 'send'" class=" mt-3 space-y-2 group">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                I'm sending to *
                                            </label>
                                            <div class="relative">
                                                <input v-model="form.recipientAddress" type="text"
                                                    placeholder="e.g.,    PrIIBIjANBg..." readonly
                                                    class=" border bg-transparent  w-full h-[34px] px-4 pr-10 text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
                                                    :class="{ 'border-red-500': errors.recipientAddress, '': form.recipientAddress }" />
                                                <button type="button" @click="pasteFromClipboard('recipientAddress')"
                                                    class="absolute right-2 top-1/2 transform -translate-y-1/2 text-theme-primary hover:text-blue-400 transition-colors duration-200"
                                                    title="Paste from clipboard">
                                                    <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                                        height="24" viewBox="0 0 24 24" fill="none"
                                                        stroke="currentColor" stroke-width="1.2" stroke-linecap="round"
                                                        stroke-linejoin="round">
                                                        <path d="M11 14h10" />
                                                        <path d="M16 4h2a2 2 0 0 1 2 2v1.344" />
                                                        <path d="m17 18 4-4-4-4" />
                                                        <path
                                                            d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113" />
                                                        <rect x="8" y="2" width="8" height="4" rx="1" />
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
                                        <!-- Proof -->
                                        <div v-if="false" class="space-y-2 group">
                                            <label
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Proof *
                                            </label>
                                            <div class="relative">
                                                <input v-model="form.proof" type="text" placeholder="e.g.,    xxxxx"
                                                    readonly
                                                    class=" bg-theme-tertiary  w-full h-[34px] px-4 pr-10  text-[12px] text-neutral-300   border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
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


                                            <!-- Step 1: Basic Information (Always visible) -->
                                            <!-- <div class="space-y-2">
                                        <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                            Step 1: Enter Transaction Details
                                        </label>
                                        <p class="text-xs text-neutral-500">
                                            Fill in recipient and amount to proceed
                                        </p>
                                    </div> -->

                                            <!-- Step 2: Proof Download Section (Only after basic info) -->
                                            <div v-if="hasBasicInfo && !proofSaved" class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Download Proof File
                                                </label>
                                                <button @click="downloadProof" type="button"
                                                    class=" hover:opacity-70 font-mono w-full h-[36px] px-4 bg-theme-tertiary text-red-400 text-[14px] font-semibold  transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl">
                                                    <svg class="w-5 h-5 mr-2" width="40" height="40" viewBox="0 0 40 40"
                                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M21 9C21 8.44772 20.5523 8 20 8C19.4477 8 19 8.44772 19 9V16C19 16.5523 19.4477 17 20 17C20.5523 17 21 16.5523 21 16V9Z"
                                                            fill="currentColor" />
                                                        <path
                                                            d="M32.9149 25.4222C33 24.3809 33 23.087 33 21.4444C33 21.0317 33 20.8253 32.9797 20.6517C32.8183 19.2708 31.7292 18.1817 30.3483 18.0203C30.1747 18 29.9683 18 29.5556 18H21V22.5858L23.2929 20.2929C23.6834 19.9024 24.3166 19.9024 24.7071 20.2929C25.0976 20.6834 25.0976 21.3166 24.7071 21.7071L20.7071 25.7071C20.3166 26.0976 19.6834 26.0976 19.2929 25.7071L15.2929 21.7071C14.9024 21.3166 14.9024 20.6834 15.2929 20.2929C15.6834 19.9024 16.3166 19.9024 16.7071 20.2929L19 22.5858V18H10.4444C10.0317 18 9.82528 18 9.65175 18.0203C8.27079 18.1817 7.18168 19.2708 7.02028 20.6517C7 20.8253 7 21.0317 7 21.4444C6.99999 23.087 6.99999 24.3809 7.08507 25.4222C7.17186 26.4846 7.35217 27.3717 7.76295 28.1779C8.43407 29.4951 9.50493 30.5659 10.8221 31.237C11.6283 31.6478 12.5154 31.8281 13.5778 31.9149C14.6191 32 15.913 32 17.5556 32H22.4444C24.087 32 25.3809 32 26.4222 31.9149C27.4846 31.8281 28.3717 31.6478 29.1779 31.237C30.4951 30.5659 31.5659 29.4951 32.237 28.1779C32.6478 27.3717 32.8281 26.4846 32.9149 25.4222Z"
                                                            fill="currentColor" />
                                                    </svg>
                                                    Download Proof
                                                </button>
                                                <p class="text-xs text-neutral-500">
                                                    Save this file securely. It's required to claim funds.
                                                </p>
                                            </div>

                                            <!-- Step 3: Proof Confirmation Section (Only after download) -->
                                            <div v-if="proofSaved" class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Confirm Last 4 Values
                                                    <svg class=" ml-1 text-green-400 w-4 h-3 "
                                                        xmlns="http://www.w3.org/2000/svg" fill="none"
                                                        viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            d="m4.5 12.75 6 6 9-13.5" />
                                                    </svg>
                                                </label>
                                                <div class="  flex space-x-2">
                                                    <div
                                                        class=" border overflow-hidden   border  border-theme-layout px-[0.4px] py-[0.0px]  text-theme-tertiary flex items-center gap-x-[0.8px]   ">
                                                        <input v-for="(char, index) in last4Values" :key="index"
                                                            v-model="confirmedValues[index]" :placeholder="`0`"
                                                            maxlength="1"
                                                            :class="[index == 0 ? ' ' : '', index == 3 ? ' ' : '',]"
                                                            class="w-10 py-1.5 text-[12.4px] text-center bg-transparent  border-theme-layout  text-[14px] font-semibold focus:outline-none focus:border-0"
                                                            @input="onValueInput(index, $event)">
                                                    </div>
                                                </div>
                                                <p v-if="confirmationError" class="text-red-500 text-xs mt-1">
                                                    {{ confirmationError }}
                                                </p>
                                            </div>

                                            <label v-if="false"
                                                class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                Funds can only be claimed by recipient & unrecoverable
                                            </label>
                                            <!-- Step 4: Final Send Button (Only after all steps) -->
                                            <div v-if="canSend" class="space-y-2">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Confirm Transaction
                                                </label>
                                                <div class="flex justify-end space-x-3 pt-2 ">
                                                    <button @click="[send()]" :disabled="isSubmitting"
                                                        class=" text-red-400 flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-theme-tertiary text-[14px] font-semibold  transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-md transform hover:scale-4 relative overflow-hidden group">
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
                                                            {{ isSubmitting ? "Creating..." : "Sign to Confirm" }}
                                                        </span>
                                                        <div
                                                            class="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                                                        </div>
                                                    </button>
                                                </div>
                                            </div>


                                            <label
                                                class="  text-[11px] font-medium text-neutral-400  flex items-center transition-colors duration-300 ">

                                                <!-- <p><br /><svg class=" text-red-400 inline-flex w-4 h-4 "
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                            <br /><br /> NOTE:
                                        </p><br /> -->
                                                <br /><br />NOTE: <br />
                                                - Your payment is private<br />
                                                - Illicit funds will not be mixed with yours.<br />

                                            </label>
                                        </div>
                                    </template>
                                </form>

                            </div>
                        </div>
                        <div v-if="intent == 'claim'"
                            class="    rounded-md  pt-10 h-[400px] lg:h-[400px] overflow-y-scroll -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
                            <div class="  lg:p-0.5 lg:rounded  w-full max-w-lg p-3 ">
                                <form @submit.prevent="createVault"
                                    class="space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                                    <!-- Transfer Amount -->
                                    <div class="space-y-2">
                                        <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                            Amount (USDC)
                                        </label>

                                        <span class=" flex flex-col">


                                            <span class=" items-center flex rounded-bl-0  border  ">
                                                <input v-model="form.amount" type="number" step="0.01" readonly
                                                    placeholder="Pool., 1000"
                                                    class="font-mono  font-semibold rounded-[0px] rounded-bl-0 rounded-tl-md rounded-tr-md bg-transparent w-full h-[36px] px-3  text-[24px] text-theme-primary 
                                             border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                                    :class="{ 'border-red-500': errors.amount }" />

                                                <dropdownTokensInlineSquare v-if="tokens.length > 0"
                                                    class="  mr-2 lg:ml-0 z-0 " :callback="(item, index) => {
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
                                            </span>

                                            <div class=" -mt-[1.5px] border-t divide-x-[0.9px] divide-x-theme-table border-theme-table overflow-hidden
                                      bg-theme-tertiary  w-full flex space-x-[0.2px]">
                                                <button v-for="denomimation in denominationList" :key="denomimation"
                                                    @click="[setPoolDenomination(denomimation)]"
                                                    class=" border w-full  px-2 py-2 text-[12.4px] font-bold  text-theme-secondary bg-columns  border-theme-layout hover:bg-theme-secondary  transition-colors">
                                                    {{ denomimation }}
                                                </button>
                                            </div>

                                        </span>
                                        <p v-if="errors.amount" class="text-red-500 text-xs mt-1 flex items-center">
                                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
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
                                                class=" border bg-transparent  w-full h-[34px] px-4 pr-10  text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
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
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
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
                                                class=" text-theme-tertiary flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-theme-tertiary text-[14px] font-semibold  hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-xl transform hover:scale-40 relative overflow-hidden group">
                                                <div v-if="isSubmitting"
                                                    class="absolute inset-0 bg-white opacity-20 animate-pulse">
                                                </div>
                                                <svg v-if="isSubmitting"
                                                    class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle class="opacity-25" cx="12" cy="12" r="10"
                                                        stroke="currentColor" stroke-width="4">
                                                    </circle>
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
                    </span>

                </span>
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
                0.15, 0.5, 10, 20, 50, 100, 1000  //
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