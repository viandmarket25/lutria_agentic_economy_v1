<template>


    <div class="relative  ">
        <div ref="VCR" :class="dropdownStates.createVaultLayout ? ` z-50` : ``" class="dropdown relative z-40  mb-0 ">
            <span tabindex="0" role="button" ref="closeVCR" id="create-vault-dropdown" type="button"
                class="  border-theme-lux pr-2 w-full cursor-pointer  px-1 inline-flex items-center gap-x-0.5 text-xs font-medium rounded-lg  text-gray-800 disabled:opacity-50 disabled:pointer-events-none">

                <span
                    class="h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-bold border px-3 py-1 text-[12px] rounded-lg transition-all duration-200 hover:bg-theme-hover">
                    <svg class="text-[#db2777] w-4 h-4 inline-flex" xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24" fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                            clip-rule="evenodd" />
                    </svg>
                    Create
                </span>
            </span>

            <div :class="theme == 'dark' ? '  shadow border-theme-layout ' : ' border border-theme-layout'" tabindex="0"
                v-if="dropdownStates.createVaultLayout" class=" border select-none fixed top-2 left-0 w-screen  h-[calc(100vh-0.0rem)]  
                pb-3 z-50 bg-columns flex flex-col p-1 py-1.5 rounded-tl-box  rounded-tr-box ">
                <div class="w-full flex flex-col z-50">

                    <div class=" justify-between px-2 lg:px-3 block lg:hidden  mb-1 border-theme-layout 
    flex-wrap  gap-x-1 lg:h-[36px] items-center flex  lg:px-3 px-0 w-full  mt-0.5">

                        <div class=" ml-0.5 lg:mb-0.5 p-1 px-0">
                            <!-- Search overflow-hidden -->
                            <span class=" text-[16px] font-bold "> Create</span>
                        </div>


                        <div class=" flex lg:mb-0.5  px-0">
                            <div
                                class=" relative -bottom-[1px] h-[22px] flex items-center mr-2 border-theme-layout  px-0 sm:px-0 px-0  lg:px-0  ">
                                <div class=" flex lg:flex lg:justify-between lg:items-center">
                                    <div class="text-right flex items-center space-x-1 text-theme-primary ">

                                        <span class=" bg-columns mr-1 border rounded-md p-0.5  px-1   ">

                                            <svg class=" w-3 h-3 " width="24" height="24" viewBox="0 0 24 24"
                                                fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g clip-path="url(#clip0_112_1380)">
                                                    <path
                                                        d="M3.90043 17.3486C4.04728 17.2019 4.24638 17.1195 4.45394 17.1195H23.6078C23.9567 17.1195 24.1313 17.5414 23.8845 17.788L20.0998 21.5698C19.9529 21.7165 19.7538 21.7989 19.5462 21.7989H0.392443C0.0435215 21.7989 -0.131151 21.377 0.115674 21.1304L3.90043 17.3486Z"
                                                        fill="url(#paint0_linear_112_1380)" />
                                                    <path
                                                        d="M3.90043 3.22915C4.04728 3.08242 4.24638 3 4.45394 3H23.6078C23.9567 3 24.1313 3.42192 23.8845 3.66855L20.0998 7.45031C19.9529 7.59703 19.7538 7.67944 19.5462 7.67944H0.392443C0.0435215 7.67944 -0.131151 7.25751 0.115674 7.01091L3.90043 3.22915Z"
                                                        fill="url(#paint1_linear_112_1380)" />
                                                    <path
                                                        d="M20.0998 10.2717C19.9529 10.125 19.7538 10.0426 19.5462 10.0426H0.392443C0.0435215 10.0426 -0.131151 10.4645 0.115674 10.7112L3.90043 14.4929C4.04728 14.6396 4.24638 14.7221 4.45394 14.7221H23.6078C23.9567 14.7221 24.1313 14.3001 23.8845 14.0535L20.0998 10.2717Z"
                                                        fill="url(#paint2_linear_112_1380)" />
                                                </g>
                                                <defs>
                                                    <linearGradient id="paint0_linear_112_1380" x1="16.2255"
                                                        y1="-2.15662" x2="2.97926" y2="23.2272"
                                                        gradientUnits="userSpaceOnUse">
                                                        <stop stop-color="#00FFA3" />
                                                        <stop offset="1" stop-color="#DC1FFF" />
                                                    </linearGradient>
                                                    <linearGradient id="paint1_linear_112_1380" x1="16.2255"
                                                        y1="-2.15662" x2="2.97926" y2="23.2272"
                                                        gradientUnits="userSpaceOnUse">
                                                        <stop stop-color="#00FFA3" />
                                                        <stop offset="1" stop-color="#DC1FFF" />
                                                    </linearGradient>
                                                    <linearGradient id="paint2_linear_112_1380" x1="16.2255"
                                                        y1="-2.15662" x2="2.97926" y2="23.2272"
                                                        gradientUnits="userSpaceOnUse">
                                                        <stop stop-color="#00FFA3" />
                                                        <stop offset="1" stop-color="#DC1FFF" />
                                                    </linearGradient>
                                                    <clipPath id="clip0_112_1380">
                                                        <rect width="24" height="24" fill="white" />
                                                    </clipPath>
                                                </defs>
                                            </svg> </span>
                                    </div>
                                    <span
                                        class=" flex text-[11px] lg:text-[12px]  font-medium text-gray-800 dark:text-neutral-200">
                                        $3,999
                                        <span class=" opacity-60 ml-0.5 inline-flex   font-medium text-theme-tertiary ">
                                            .03
                                        </span>
                                    </span>
                                    <span
                                        class="  flex  ml-1.5  lg:mt-0 h-[18px] py-1  items-center gap-x-1  px-1.5 text-white/80  rounded-md "
                                        href="#">
                                        <span class=" text-[10.6px] ">▲</span>
                                        <span class=" text-[10px] font-semibold">
                                            3.66%
                                        </span>
                                    </span>
                                    <div class=" relative -bottom-[1px] ml-0.5 text-[5px]  radial-progress text-red-400 "
                                        style="--value:70; --size:0.82rem; --thickness: 1.7px; " aria-valuenow="70"
                                        role="progressbar">
                                    </div>
                                </div>
                            </div>
                            <button @click="dropdownStates.createVaultLayout = false"
                                class=" text-theme-primary font-semibold px-1.5  text-[12px] font-medium rounded-lg transition-all duration-200">
                                <svg class="text-theme-secondary w-5 h-5 inline-flex" xmlns="http://www.w3.org/2000/svg"
                                    fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div
                        class=" pt-4 h-[calc(100vh-8.0rem)] overflow-y-scroll mt-4 px-4 border-theme-lux   w-full  items-center justify-end pl-0.5 ">
                        <div class="w-full max-w-md p-4">


                            <form @submit.prevent="createVault" class=" h-[calc(100vh-1.0rem)] space-y-5">
                                <!-- Vault Name -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Vault Name *</label>
                                    <input v-model="form.name" type="text" placeholder="e.g., High Yield BTC Strategy"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.name }" />
                                    <p v-if="errors.name" class="text-red-500 text-xs mt-1">
                                        {{ errors.name }}
                                    </p>
                                </div>

                                <!-- Deposit Cap -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Deposit Cap (USDC)
                                        *</label>
                                    <input v-model="form.depositCap" type="number" step="0.01"
                                        placeholder="e.g., 1000000"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.depositCap }" />
                                    <p v-if="errors.depositCap" class="text-red-500 text-xs mt-1">
                                        {{ errors.depositCap }}
                                    </p>
                                </div>

                                <!-- Max Depositors -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Max Depositors *</label>
                                    <input v-model="form.maxDepositors" type="number" placeholder="e.g., 100"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.maxDepositors }" />
                                    <p v-if="errors.maxDepositors" class="text-red-500 text-xs mt-1">
                                        {{ errors.maxDepositors }}
                                    </p>
                                </div>

                                <!-- Strategy Selection -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Strategy *</label>
                                    <select v-model="form.strategy"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all appearance-none"
                                        :class="{ 'border-red-500': errors.strategy }">
                                        <option value="" disabled>Select a strategy</option>
                                        <option v-for="strategy in availableStrategies" :key="strategy.value"
                                            :value="strategy.value">
                                            {{ strategy.name }}
                                        </option>
                                    </select>
                                    <p v-if="errors.strategy" class="text-red-500 text-xs mt-1">
                                        {{ errors.strategy }}
                                    </p>
                                </div>

                                <!-- Markets Selection -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Markets *</label>
                                    <!-- Select All Checkbox -->
                                    <div class="flex items-center mb-2">
                                        <input id="select-all-markets" type="checkbox"
                                            :checked="form.markets.length === availableMarkets.length && availableMarkets.length > 0"
                                            @change="toggleAllMarkets"
                                            class="h-4 w-4 rounded border-theme-layout text-theme-primary focus:ring-theme-primary" />
                                        <label for="select-all-markets"
                                            class="ml-2 text-sm text-theme-primary font-medium">
                                            All
                                        </label>
                                    </div>
                                    <div class="grid grid-cols-3 gap-2">
                                        <div v-for="market in availableMarkets" :key="market.symbol"
                                            class="flex items-center">
                                            <input :id="`market-${market.symbol}`" type="checkbox"
                                                :value="market.symbol" v-model="form.markets"
                                                class="h-4 w-4 rounded border-theme-layout text-theme-primary focus:ring-theme-primary" />
                                            <label :for="`market-${market.symbol}`"
                                                class="ml-2 text-sm text-theme-primary">
                                                {{ market.symbol }}
                                            </label>
                                        </div>
                                    </div>
                                    <p v-if="errors.markets" class="text-red-500 text-xs mt-1">
                                        {{ errors.markets }}
                                    </p>
                                </div>

                                <!-- Vault Type -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Vault Type *</label>
                                    <div class="grid grid-cols-3 gap-2">
                                        <button v-for="type in vaultTypes" :key="type.value" type="button"
                                            @click="form.vaultType = type.value" :class="[
                                                'py-2 px-3 rounded-md text-sm font-medium transition-all',
                                                form.vaultType === type.value
                                                    ? 'bg-theme-primary text-theme-tertiary'
                                                    : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover'
                                            ]" :title="getVaultTypeDescription(type.value)">
                                            {{ type.name }}
                                        </button>
                                    </div>
                                    <p v-if="errors.vaultType" class="text-red-500 text-xs mt-1">
                                        {{ errors.vaultType }}
                                    </p>
                                </div>

                                <!-- Initial Deposit Amount -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Initial Deposit Amount
                                        (USDC)</label>
                                    <input v-model="form.initialDeposit" type="number" step="0.01"
                                        placeholder="e.g., 1000"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.initialDeposit }" />
                                    <p v-if="errors.initialDeposit" class="text-red-500 text-xs mt-1">
                                        {{ errors.initialDeposit }}
                                    </p>
                                </div>

                                <!-- Lockup Period -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Lockup Period (days)
                                        *</label>
                                    <input v-model="form.lockupPeriod" type="number" placeholder="e.g., 30"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.lockupPeriod }" />
                                    <p v-if="errors.lockupPeriod" class="text-red-500 text-xs mt-1">
                                        {{ errors.lockupPeriod }}
                                    </p>
                                </div>

                                <!-- Advanced Options -->
                                <div class="space-y-2 border-t border-theme-layout pt-4">
                                    <button type="button" @click="showAdvanced = !showAdvanced"
                                        class="flex justify-between items-center w-full text-left">
                                        <span class="text-sm font-medium text-theme-primary">Advanced Options</span>
                                        <svg :class="{ 'rotate-180': showAdvanced }"
                                            class="h-5 w-5 text-theme-primary transition-transform duration-200"
                                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fill-rule="evenodd"
                                                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </button>

                                    <div v-show="showAdvanced" class="space-y-4 mt-2">
                                        <!-- Exchanges -->
                                        <div class="space-y-2">
                                            <label class="text-sm font-medium text-theme-primary">Exchanges
                                                *</label>
                                            <div class="flex flex-wrap gap-2">
                                                <button v-for="exchange in availableExchanges" :key="exchange.id"
                                                    type="button" @click="toggleExchange(exchange.id)" :class="[
                                                        'px-3 py-1.5 text-sm rounded-md transition-all',
                                                        form.exchanges.includes(exchange.id)
                                                            ? 'bg-theme-primary text-theme-tertiary'
                                                            : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover'
                                                    ]">
                                                    {{ exchange.name }}
                                                </button>
                                            </div>
                                            <p v-if="errors.exchanges" class="text-red-500 text-xs mt-1">
                                                {{ errors.exchanges }}
                                            </p>
                                        </div>

                                        <!-- Public/Private Toggle -->
                                        <div class="space-y-2">
                                            <label class="text-sm font-medium text-theme-primary">Vault
                                                Visibility</label>
                                            <div class="flex rounded-md overflow-hidden border border-theme-layout">
                                                <button type="button" @click="form.isPublic = true" :class="[
                                                    'flex-1 py-2 text-sm font-medium transition-all',
                                                    form.isPublic
                                                        ? 'bg-theme-primary text-theme-tertiary'
                                                        : 'bg-columns text-theme-primary'
                                                ]">
                                                    Public
                                                </button>
                                                <button type="button" @click="form.isPublic = false" :class="[
                                                    'flex-1 py-2 text-sm font-medium transition-all',
                                                    !form.isPublic
                                                        ? 'bg-theme-primary text-theme-tertiary'
                                                        : 'bg-columns text-theme-primary'
                                                ]">
                                                    Private
                                                </button>
                                            </div>
                                            <p class="text-xs text-theme-tertiary">
                                                {{ `form.isPublic ? "Anyone can join this vault" : "Only invited
                                                wallets
                                                can join this vault` }}
                                            </p>
                                        </div>

                                        <!-- Wallets (Private Vaults Only) -->
                                        <div v-if="!form.isPublic" class="space-y-2">
                                            <div class="flex justify-between items-center">
                                                <label class="text-sm font-medium text-theme-primary">Authorized
                                                    Wallets</label>
                                                <button type="button" @click="addWallet"
                                                    class="text-xs text-[#db2777] hover:text-[#be185d] font-medium flex items-center">
                                                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                                    </svg>
                                                    Add Wallet
                                                </button>
                                            </div>
                                            <div v-for="(wallet, index) in form.wallets" :key="index"
                                                class="flex gap-2">
                                                <input v-model="form.wallets[index]" type="text"
                                                    placeholder="Enter wallet address"
                                                    class="flex-1 h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all" />
                                                <button v-if="form.wallets.length > 1" type="button"
                                                    @click="removeWallet(index)"
                                                    class="h-[36px] w-[36px] flex items-center justify-center bg-columns text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover transition-all">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="flex justify-end space-x-3 pt-4">

                                    <button type="submit" :disabled="isSubmitting"
                                        class="h-[36px] px-4 bg-[#db2777] text-white text-sm font-medium rounded-md hover:bg-[#be185d] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center border border-[#db2777] hover:border-[#be185d]">
                                        <svg v-if="isSubmitting" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                                stroke-width="4"></circle>
                                            <path class="opacity-75" fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                                            </path>
                                        </svg>
                                        {{ isSubmitting ? "Creating..." : "Create Vault" }}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div v-if="false" class="w-full flex justify-center">
                        <div class="w-full max-w-md p-4">


                            <form @submit.prevent="createVault" class="space-y-5">
                                <!-- Vault Name -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Vault Name *</label>
                                    <input v-model="form.name" type="text" placeholder="e.g., High Yield BTC Strategy"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.name }" />
                                    <p v-if="errors.name" class="text-red-500 text-xs mt-1">
                                        {{ errors.name }}
                                    </p>
                                </div>

                                <!-- Deposit Cap -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Deposit Cap (USDC)
                                        *</label>
                                    <input v-model="form.depositCap" type="number" step="0.01"
                                        placeholder="e.g., 1000000"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.depositCap }" />
                                    <p v-if="errors.depositCap" class="text-red-500 text-xs mt-1">
                                        {{ errors.depositCap }}
                                    </p>
                                </div>

                                <!-- Max Depositors -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Max Depositors *</label>
                                    <input v-model="form.maxDepositors" type="number" placeholder="e.g., 100"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.maxDepositors }" />
                                    <p v-if="errors.maxDepositors" class="text-red-500 text-xs mt-1">
                                        {{ errors.maxDepositors }}
                                    </p>
                                </div>

                                <!-- Strategy Selection -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Strategy *</label>
                                    <select v-model="form.strategy"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all appearance-none"
                                        :class="{ 'border-red-500': errors.strategy }">
                                        <option value="" disabled>Select a strategy</option>
                                        <option v-for="strategy in availableStrategies" :key="strategy.value"
                                            :value="strategy.value">
                                            {{ strategy.name }}
                                        </option>
                                    </select>
                                    <p v-if="errors.strategy" class="text-red-500 text-xs mt-1">
                                        {{ errors.strategy }}
                                    </p>
                                </div>

                                <!-- Markets Selection -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Markets *</label>
                                    <!-- Select All Checkbox -->
                                    <div class="flex items-center mb-2">
                                        <input id="select-all-markets" type="checkbox"
                                            :checked="form.markets.length === availableMarkets.length && availableMarkets.length > 0"
                                            @change="toggleAllMarkets"
                                            class="h-4 w-4 rounded border-theme-layout text-theme-primary focus:ring-theme-primary" />
                                        <label for="select-all-markets"
                                            class="ml-2 text-sm text-theme-primary font-medium">
                                            All
                                        </label>
                                    </div>
                                    <div class="grid grid-cols-3 gap-2">
                                        <div v-for="market in availableMarkets" :key="market.symbol"
                                            class="flex items-center">
                                            <input :id="`market-${market.symbol}`" type="checkbox"
                                                :value="market.symbol" v-model="form.markets"
                                                class="h-4 w-4 rounded border-theme-layout text-theme-primary focus:ring-theme-primary" />
                                            <label :for="`market-${market.symbol}`"
                                                class="ml-2 text-sm text-theme-primary">
                                                {{ market.symbol }}
                                            </label>
                                        </div>
                                    </div>
                                    <p v-if="errors.markets" class="text-red-500 text-xs mt-1">
                                        {{ errors.markets }}
                                    </p>
                                </div>

                                <!-- Vault Type -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Vault Type *</label>
                                    <div class="grid grid-cols-3 gap-2">
                                        <button v-for="type in vaultTypes" :key="type.value" type="button"
                                            @click="form.vaultType = type.value" :class="[
                                                'py-2 px-3 rounded-md text-sm font-medium transition-all',
                                                form.vaultType === type.value
                                                    ? 'bg-theme-primary text-theme-tertiary'
                                                    : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover'
                                            ]" :title="getVaultTypeDescription(type.value)">
                                            {{ type.name }}
                                        </button>
                                    </div>
                                    <p v-if="errors.vaultType" class="text-red-500 text-xs mt-1">
                                        {{ errors.vaultType }}
                                    </p>
                                </div>

                                <!-- Initial Deposit Amount -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Initial Deposit Amount
                                        (USDC)</label>
                                    <input v-model="form.initialDeposit" type="number" step="0.01"
                                        placeholder="e.g., 1000"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.initialDeposit }" />
                                    <p v-if="errors.initialDeposit" class="text-red-500 text-xs mt-1">
                                        {{ errors.initialDeposit }}
                                    </p>
                                </div>

                                <!-- Lockup Period -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Lockup Period (days)
                                        *</label>
                                    <input v-model="form.lockupPeriod" type="number" placeholder="e.g., 30"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.lockupPeriod }" />
                                    <p v-if="errors.lockupPeriod" class="text-red-500 text-xs mt-1">
                                        {{ errors.lockupPeriod }}
                                    </p>
                                </div>

                                <!-- Advanced Options -->
                                <div class="space-y-2 border-t border-theme-layout pt-4">
                                    <button type="button" @click="showAdvanced = !showAdvanced"
                                        class="flex justify-between items-center w-full text-left">
                                        <span class="text-sm font-medium text-theme-primary">Advanced Options</span>
                                        <svg :class="{ 'rotate-180': showAdvanced }"
                                            class="h-5 w-5 text-theme-primary transition-transform duration-200"
                                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fill-rule="evenodd"
                                                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </button>

                                    <div v-show="showAdvanced" class="space-y-4 mt-2">
                                        <!-- Exchanges -->
                                        <div class="space-y-2">
                                            <label class="text-sm font-medium text-theme-primary">Exchanges
                                                *</label>
                                            <div class="flex flex-wrap gap-2">
                                                <button v-for="exchange in availableExchanges" :key="exchange.id"
                                                    type="button" @click="toggleExchange(exchange.id)" :class="[
                                                        'px-3 py-1.5 text-sm rounded-md transition-all',
                                                        form.exchanges.includes(exchange.id)
                                                            ? 'bg-theme-primary text-theme-tertiary'
                                                            : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover'
                                                    ]">
                                                    {{ exchange.name }}
                                                </button>
                                            </div>
                                            <p v-if="errors.exchanges" class="text-red-500 text-xs mt-1">
                                                {{ errors.exchanges }}
                                            </p>
                                        </div>

                                        <!-- Public/Private Toggle -->
                                        <div class="space-y-2">
                                            <label class="text-sm font-medium text-theme-primary">Vault
                                                Visibility</label>
                                            <div class="flex rounded-md overflow-hidden border border-theme-layout">
                                                <button type="button" @click="form.isPublic = true" :class="[
                                                    'flex-1 py-2 text-sm font-medium transition-all',
                                                    form.isPublic
                                                        ? 'bg-theme-primary text-theme-tertiary'
                                                        : 'bg-columns text-theme-primary'
                                                ]">
                                                    Public
                                                </button>
                                                <button type="button" @click="form.isPublic = false" :class="[
                                                    'flex-1 py-2 text-sm font-medium transition-all',
                                                    !form.isPublic
                                                        ? 'bg-theme-primary text-theme-tertiary'
                                                        : 'bg-columns text-theme-primary'
                                                ]">
                                                    Private
                                                </button>
                                            </div>
                                            <p class="text-xs text-theme-tertiary">
                                                {{ `form.isPublic ? "Anyone can join this vault" : "Only invited
                                                wallets
                                                can join this vault` }}
                                            </p>
                                        </div>

                                        <!-- Wallets (Private Vaults Only) -->
                                        <div v-if="!form.isPublic" class="space-y-2">
                                            <div class="flex justify-between items-center">
                                                <label class="text-sm font-medium text-theme-primary">Authorized
                                                    Wallets</label>
                                                <button type="button" @click="addWallet"
                                                    class="text-xs text-[#db2777] hover:text-[#be185d] font-medium flex items-center">
                                                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                                    </svg>
                                                    Add Wallet
                                                </button>
                                            </div>
                                            <div v-for="(wallet, index) in form.wallets" :key="index"
                                                class="flex gap-2">
                                                <input v-model="form.wallets[index]" type="text"
                                                    placeholder="Enter wallet address"
                                                    class="flex-1 h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all" />
                                                <button v-if="form.wallets.length > 1" type="button"
                                                    @click="removeWallet(index)"
                                                    class="h-[36px] w-[36px] flex items-center justify-center bg-columns text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover transition-all">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="flex justify-end space-x-3 pt-4">
                                    <DrawerClose as-child>
                                        <button type="button"
                                            class="h-[36px] px-4 bg-theme-layout text-theme-primary text-sm font-medium rounded-md hover:bg-theme-hover transition-all border border-theme-layout">
                                            Cancel
                                        </button>
                                    </DrawerClose>
                                    <button type="submit" :disabled="isSubmitting"
                                        class="h-[36px] px-4 bg-[#db2777] text-white text-sm font-medium rounded-md hover:bg-[#be185d] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center border border-[#db2777] hover:border-[#be185d]">
                                        <svg v-if="isSubmitting" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                                stroke-width="4"></circle>
                                            <path class="opacity-75" fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                                            </path>
                                        </svg>
                                        {{ isSubmitting ? "Creating..." : "Create Vault" }}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>

    </div>



    <div v-if="false" class="">




        <Drawer class="p-0">
            <DrawerTrigger as-child>
                <button variant="outline"
                    class="h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-bold border px-3 py-1 text-[12px] rounded-lg transition-all duration-200 hover:bg-theme-hover">
                    <svg class="text-[#db2777] w-4 h-4 inline-flex" xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24" fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                            clip-rule="evenodd" />
                    </svg>
                    Create
                </button>
            </DrawerTrigger>

            <DrawerContent style="padding: 0px !important" class="bg-columns ">
                <div class="h-[calc(100vh-2.3rem)] overflow-y-scroll mx-auto w-full lg:max-w-md">
                    <div class="w-full flex justify-center">
                        <div class="w-full max-w-md p-4">


                            <form @submit.prevent="createVault" class="space-y-5">
                                <!-- Vault Name -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Vault Name *</label>
                                    <input v-model="form.name" type="text" placeholder="e.g., High Yield BTC Strategy"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.name }" />
                                    <p v-if="errors.name" class="text-red-500 text-xs mt-1">
                                        {{ errors.name }}
                                    </p>
                                </div>

                                <!-- Deposit Cap -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Deposit Cap (USDC) *</label>
                                    <input v-model="form.depositCap" type="number" step="0.01"
                                        placeholder="e.g., 1000000"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.depositCap }" />
                                    <p v-if="errors.depositCap" class="text-red-500 text-xs mt-1">
                                        {{ errors.depositCap }}
                                    </p>
                                </div>

                                <!-- Max Depositors -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Max Depositors *</label>
                                    <input v-model="form.maxDepositors" type="number" placeholder="e.g., 100"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.maxDepositors }" />
                                    <p v-if="errors.maxDepositors" class="text-red-500 text-xs mt-1">
                                        {{ errors.maxDepositors }}
                                    </p>
                                </div>

                                <!-- Strategy Selection -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Strategy *</label>
                                    <select v-model="form.strategy"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all appearance-none"
                                        :class="{ 'border-red-500': errors.strategy }">
                                        <option value="" disabled>Select a strategy</option>
                                        <option v-for="strategy in availableStrategies" :key="strategy.value"
                                            :value="strategy.value">
                                            {{ strategy.name }}
                                        </option>
                                    </select>
                                    <p v-if="errors.strategy" class="text-red-500 text-xs mt-1">
                                        {{ errors.strategy }}
                                    </p>
                                </div>

                                <!-- Markets Selection -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Markets *</label>
                                    <!-- Select All Checkbox -->
                                    <div class="flex items-center mb-2">
                                        <input id="select-all-markets" type="checkbox"
                                            :checked="form.markets.length === availableMarkets.length && availableMarkets.length > 0"
                                            @change="toggleAllMarkets"
                                            class="h-4 w-4 rounded border-theme-layout text-theme-primary focus:ring-theme-primary" />
                                        <label for="select-all-markets"
                                            class="ml-2 text-sm text-theme-primary font-medium">
                                            All
                                        </label>
                                    </div>
                                    <div class="grid grid-cols-3 gap-2">
                                        <div v-for="market in availableMarkets" :key="market.symbol"
                                            class="flex items-center">
                                            <input :id="`market-${market.symbol}`" type="checkbox"
                                                :value="market.symbol" v-model="form.markets"
                                                class="h-4 w-4 rounded border-theme-layout text-theme-primary focus:ring-theme-primary" />
                                            <label :for="`market-${market.symbol}`"
                                                class="ml-2 text-sm text-theme-primary">
                                                {{ market.symbol }}
                                            </label>
                                        </div>
                                    </div>
                                    <p v-if="errors.markets" class="text-red-500 text-xs mt-1">
                                        {{ errors.markets }}
                                    </p>
                                </div>

                                <!-- Vault Type -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Vault Type *</label>
                                    <div class="grid grid-cols-3 gap-2">
                                        <button v-for="type in vaultTypes" :key="type.value" type="button"
                                            @click="form.vaultType = type.value" :class="[
                                                'py-2 px-3 rounded-md text-sm font-medium transition-all',
                                                form.vaultType === type.value
                                                    ? 'bg-theme-primary text-theme-tertiary'
                                                    : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover'
                                            ]" :title="getVaultTypeDescription(type.value)">
                                            {{ type.name }}
                                        </button>
                                    </div>
                                    <p v-if="errors.vaultType" class="text-red-500 text-xs mt-1">
                                        {{ errors.vaultType }}
                                    </p>
                                </div>

                                <!-- Initial Deposit Amount -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Initial Deposit Amount
                                        (USDC)</label>
                                    <input v-model="form.initialDeposit" type="number" step="0.01"
                                        placeholder="e.g., 1000"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.initialDeposit }" />
                                    <p v-if="errors.initialDeposit" class="text-red-500 text-xs mt-1">
                                        {{ errors.initialDeposit }}
                                    </p>
                                </div>

                                <!-- Lockup Period -->
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-theme-primary">Lockup Period (days) *</label>
                                    <input v-model="form.lockupPeriod" type="number" placeholder="e.g., 30"
                                        class="w-full h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all"
                                        :class="{ 'border-red-500': errors.lockupPeriod }" />
                                    <p v-if="errors.lockupPeriod" class="text-red-500 text-xs mt-1">
                                        {{ errors.lockupPeriod }}
                                    </p>
                                </div>

                                <!-- Advanced Options -->
                                <div class="space-y-2 border-t border-theme-layout pt-4">
                                    <button type="button" @click="showAdvanced = !showAdvanced"
                                        class="flex justify-between items-center w-full text-left">
                                        <span class="text-sm font-medium text-theme-primary">Advanced Options</span>
                                        <svg :class="{ 'rotate-180': showAdvanced }"
                                            class="h-5 w-5 text-theme-primary transition-transform duration-200"
                                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fill-rule="evenodd"
                                                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </button>

                                    <div v-show="showAdvanced" class="space-y-4 mt-2">
                                        <!-- Exchanges -->
                                        <div class="space-y-2">
                                            <label class="text-sm font-medium text-theme-primary">Exchanges *</label>
                                            <div class="flex flex-wrap gap-2">
                                                <button v-for="exchange in availableExchanges" :key="exchange.id"
                                                    type="button" @click="toggleExchange(exchange.id)" :class="[
                                                        'px-3 py-1.5 text-sm rounded-md transition-all',
                                                        form.exchanges.includes(exchange.id)
                                                            ? 'bg-theme-primary text-theme-tertiary'
                                                            : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover'
                                                    ]">
                                                    {{ exchange.name }}
                                                </button>
                                            </div>
                                            <p v-if="errors.exchanges" class="text-red-500 text-xs mt-1">
                                                {{ errors.exchanges }}
                                            </p>
                                        </div>

                                        <!-- Public/Private Toggle -->
                                        <div class="space-y-2">
                                            <label class="text-sm font-medium text-theme-primary">Vault
                                                Visibility</label>
                                            <div class="flex rounded-md overflow-hidden border border-theme-layout">
                                                <button type="button" @click="form.isPublic = true" :class="[
                                                    'flex-1 py-2 text-sm font-medium transition-all',
                                                    form.isPublic
                                                        ? 'bg-theme-primary text-theme-tertiary'
                                                        : 'bg-columns text-theme-primary'
                                                ]">
                                                    Public
                                                </button>
                                                <button type="button" @click="form.isPublic = false" :class="[
                                                    'flex-1 py-2 text-sm font-medium transition-all',
                                                    !form.isPublic
                                                        ? 'bg-theme-primary text-theme-tertiary'
                                                        : 'bg-columns text-theme-primary'
                                                ]">
                                                    Private
                                                </button>
                                            </div>
                                            <p class="text-xs text-theme-tertiary">
                                                {{ `form.isPublic ? "Anyone can join this vault" : "Only invited wallets
                                                can join this vault` }}
                                            </p>
                                        </div>

                                        <!-- Wallets (Private Vaults Only) -->
                                        <div v-if="!form.isPublic" class="space-y-2">
                                            <div class="flex justify-between items-center">
                                                <label class="text-sm font-medium text-theme-primary">Authorized
                                                    Wallets</label>
                                                <button type="button" @click="addWallet"
                                                    class="text-xs text-[#db2777] hover:text-[#be185d] font-medium flex items-center">
                                                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                                    </svg>
                                                    Add Wallet
                                                </button>
                                            </div>
                                            <div v-for="(wallet, index) in form.wallets" :key="index"
                                                class="flex gap-2">
                                                <input v-model="form.wallets[index]" type="text"
                                                    placeholder="Enter wallet address"
                                                    class="flex-1 h-[36px] px-3 bg-columns rounded-md text-[14px] text-theme-primary border border-theme-layout focus:ring-1 focus:ring-theme-primary focus:border-theme-primary outline-none transition-all" />
                                                <button v-if="form.wallets.length > 1" type="button"
                                                    @click="removeWallet(index)"
                                                    class="h-[36px] w-[36px] flex items-center justify-center bg-columns text-theme-primary border border-theme-layout rounded-md hover:bg-theme-hover transition-all">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="flex justify-end space-x-3 pt-4">
                                    <DrawerClose as-child>
                                        <button type="button"
                                            class="h-[36px] px-4 bg-theme-layout text-theme-primary text-sm font-medium rounded-md hover:bg-theme-hover transition-all border border-theme-layout">
                                            Cancel
                                        </button>
                                    </DrawerClose>
                                    <button type="submit" :disabled="isSubmitting"
                                        class="h-[36px] px-4 bg-[#db2777] text-white text-sm font-medium rounded-md hover:bg-[#be185d] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center border border-[#db2777] hover:border-[#be185d]">
                                        <svg v-if="isSubmitting" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                                stroke-width="4"></circle>
                                            <path class="opacity-75" fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                                            </path>
                                        </svg>
                                        {{ isSubmitting ? "Creating..." : "Create Vault" }}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    </div>
</template>

<script>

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
        Drawer,
        DrawerClose,
        DrawerContent,
        DrawerDescription,
        DrawerFooter,
        DrawerHeader,
        DrawerTitle,
        DrawerTrigger
    },

    mounted() {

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
                name: "",
                depositCap: "",
                maxDepositors: "",
                strategy: "",
                markets: [],
                vaultType: "standard",
                lockupPeriod: "",
                initialDeposit: "",
                exchanges: [],
                isPublic: true,
                wallets: [""]
            },
            errors: {},
            availableStrategies: [
                { value: "ma_crossover", name: "MA Crossover" },
                { value: "rsi_scalper", name: "RSI Scalper" },
                { value: "grid_bot", name: "Grid Bot" },
                { value: "momentum", name: "Momentum" },
                { value: "mean_reversion", name: "Mean Reversion" }
            ],
            availableMarkets: [
                { symbol: "BTCUSD", type: "crypto" },
                { symbol: "ETHUSD", type: "crypto" },
                { symbol: "SOLUSD", type: "crypto" },
                { symbol: "XRPUSD", type: "crypto" },
                { symbol: "EURUSD", type: "forex" },
                { symbol: "GBPUSD", type: "forex" },
                { symbol: "XAUUSD", type: "forex" },
                { symbol: "LTCUSD", type: "crypto" },
                { symbol: "LINKUSD", type: "crypto" },
                { symbol: "ADAUSD", type: "crypto" }
            ],
            availableExchanges: [
                { id: "raydium", name: "Raydium" },
                { id: "meteora", name: "Meteora" },
                { id: "drift", name: "Drift" }
            ],
            vaultTypes: [
                { value: "standard", name: "Standard" },
                { value: "professor", name: "Professor" },
                { value: "tokyo", name: "Tokyo" }
            ]
        };
    },
    computed: {
        duplicateVaultName() {
            if (!this.form.name.trim() || !this.vaults || this.vaults.length === 0) {
                return false;
            }

            const trimmedName = this.form.name.trim().toLowerCase();
            return this.vaults.some(vault =>
                vault.name && vault.name.toLowerCase() === trimmedName
            );
        }
    },

    methods: {
        getVaultTypeDescription(type) {
            const descriptions = {
                standard: "Standard vault with basic features",
                professor: "Advanced vault with professional trading strategies",
                tokyo: "High-frequency trading vault with specialized algorithms"
            };
            return descriptions[type] || "Unknown vault type";
        },

        toggleAllMarkets(event) {
            if (event.target.checked) {
                // Select all markets
                this.form.markets = this.availableMarkets.map(market => market.symbol);
            } else {
                // Deselect all markets
                this.form.markets = [];
            }
        },

        toggleExchange(exchangeId) {
            const index = this.form.exchanges.indexOf(exchangeId);
            if (index === -1) {
                // Add exchange if not already selected
                this.form.exchanges.push(exchangeId);
            } else {
                // Remove exchange if already selected
                this.form.exchanges.splice(index, 1);
            }
        },

        addWallet() {
            this.form.wallets.push("");
        },

        removeWallet(index) {
            if (this.form.wallets.length > 1) {
                this.form.wallets.splice(index, 1);
            }
        },

        validateForm() {
            this.errors = {};

            // Validate vault name
            if (!this.form.name.trim()) {
                this.errors.name = "Vault name is required";
            } else if (this.form.name.length < 3) {
                this.errors.name = "Vault name must be at least 3 characters";
            } else if (this.form.name.length > 50) {
                this.errors.name = "Vault name must be less than 50 characters";
            } else if (this.duplicateVaultName) {
                this.errors.name = "A vault with this name already exists";
            }

            // Validate deposit cap
            const depositCap = parseFloat(this.form.depositCap);
            if (!this.form.depositCap || isNaN(depositCap)) {
                this.errors.depositCap = "Deposit cap is required";
            } else if (depositCap <= 0) {
                this.errors.depositCap = "Deposit cap must be a positive number";
            } else if (depositCap > 1000000000) {
                this.errors.depositCap = "Deposit cap cannot exceed 1,000,000,000";
            }

            // Validate max depositors
            const maxDepositors = parseInt(this.form.maxDepositors);
            if (!this.form.maxDepositors || isNaN(maxDepositors)) {
                this.errors.maxDepositors = "Max depositors is required";
            } else if (maxDepositors <= 0) {
                this.errors.maxDepositors = "Max depositors must be a positive number";
            } else if (maxDepositors > 10000) {
                this.errors.maxDepositors = "Max depositors cannot exceed 10,000";
            }

            // Validate strategy
            if (!this.form.strategy) {
                this.errors.strategy = "Please select a strategy";
            }

            // Validate markets
            if (!this.form.markets || this.form.markets.length === 0) {
                this.errors.markets = "Please select at least one market";
            } else if (this.form.markets.length > 10) {
                this.errors.markets = "You can select up to 10 markets";
            }

            // Validate vault type
            if (!this.form.vaultType) {
                this.errors.vaultType = "Please select a vault type";
            }

            // Validate lockup period
            const lockupPeriod = parseInt(this.form.lockupPeriod);
            if (!this.form.lockupPeriod || isNaN(lockupPeriod)) {
                this.errors.lockupPeriod = "Lockup period is required";
            } else if (lockupPeriod <= 0) {
                this.errors.lockupPeriod = "Lockup period must be a positive number";
            } else if (lockupPeriod > 3650) {
                this.errors.lockupPeriod = "Lockup period cannot exceed 10 years (3650 days)";
            }

            // Validate initial deposit amount (optional field)
            if (this.form.initialDeposit) {
                const initialDeposit = parseFloat(this.form.initialDeposit);
                if (isNaN(initialDeposit)) {
                    this.errors.initialDeposit = "Initial deposit must be a valid number";
                } else if (initialDeposit < 0) {
                    this.errors.initialDeposit = "Initial deposit cannot be negative";
                } else if (initialDeposit > 1000000000) {
                    this.errors.initialDeposit = "Initial deposit cannot exceed 1,000,000,000";
                }
            }

            // Validate exchanges
            if (!this.form.exchanges || this.form.exchanges.length === 0) {
                this.errors.exchanges = "Please select at least one exchange";
            }

            return Object.keys(this.errors).length === 0;
        },

        async createVault() {
            if (!this.validateForm()) {
                return;
            }

            this.isSubmitting = true;

            try {
                // Prepare the vault data with proper formatting
                const vaultData = {
                    id: `v${Date.now()}`, // Generate a unique ID
                    name: this.form.name.trim(),
                    depositCap: parseFloat(this.form.depositCap),
                    maxDepositors: parseInt(this.form.maxDepositors),
                    strategy: this.form.strategy,
                    markets: [...this.form.markets], // Create a copy of the array
                    vaultType: this.form.vaultType,
                    lockupPeriod: parseInt(this.form.lockupPeriod),
                    initialDeposit: this.form.initialDeposit ? parseFloat(this.form.initialDeposit) : 0,
                    exchanges: [...this.form.exchanges],
                    isPublic: this.form.isPublic,
                    // Add default values for other required fields
                    status: "active",
                    createdAt: Date.now(),
                    lastActivity: Date.now(),
                    tvl: 0,
                    balance: 0,
                    roi: 0,
                    totalAssets: 0,
                    dailyPnL: 0,
                    totalPnL: 0,
                    currency: "USDC",
                    network: "devnet",
                    generated: new Date().toISOString()
                };

                // Emit event to parent component to handle vault creation
                this.$emit("create-vault", vaultData);

                // Show success feedback
                this.$emit("show-toast", {
                    type: "success",
                    message: "Vault created successfully!"
                });

                // Reset form
                this.form = {
                    name: "",
                    depositCap: "",
                    maxDepositors: "",
                    strategy: "",
                    markets: [],
                    vaultType: "standard",
                    lockupPeriod: ""
                };

                // Reset errors
                this.errors = {};

                // Close the drawer after a short delay to allow user to see success message
                setTimeout(() => {
                    const closeEvent = new CustomEvent("close-drawer");
                    window.dispatchEvent(closeEvent);
                }, 1000);

            } catch (error) {
                console.error("Error creating vault:", error);
                // Show error feedback
                this.$emit("show-toast", {
                    type: "error",
                    message: "Failed to create vault. Please try again."
                });
            } finally {
                this.isSubmitting = false;
            }
        }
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
</style>