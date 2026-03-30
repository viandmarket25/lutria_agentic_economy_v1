<template>
    <div class="relative ">



        <Drawer>
            <DialogTrigger as-child>
                <span class=" mr-1  gap-y-1 flex flex-col justify-center items-center ">
                    <button variant="outline"
                        class="  rounded h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold border px-3 py-1 text-[12px] font-medium  transition-all duration-200">
                        <svg class="text-[#db2777] w-4 h-4 inline-flex" xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24" fill="currentColor">
                            <path fill-rule="evenodd"
                                d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                                clip-rule="evenodd" />
                        </svg>
                    </button>
                </span>
            </DialogTrigger>
            <DrawerContent :class="PATTERNS.P4" class=" lg:border lg:rounded-none ">
                <div class="  mx-auto w-full max-w-screen h-[500px] lg:rounded md:rounded-none lg:border-0 ">

                    <div class="p-0 pb-0 ">
                        <main class="  pb-2 flex h-[470px] flex-1 flex-col overflow-hidden">

                            <div class="  flex flex-1 flex-col gap-4 overflow-y-auto p-0.5 pt-0">
                                <div class="  justify-center items-center w-full flex flex-col z-50">

                                    <!-- <Studio class=" lg:p-5 lg:rounded  w-full  p-0 " /> -->
                                    <div
                                        class="  pt-0  overflow-y-scroll mt-2 px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">

                                        <div class="  lg:p-5 lg:rounded  w-full max-w-lg p-3 ">

                                            <form @submit.prevent="createVault"
                                                class="space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                                                <!-- Form Header with Visual Enhancements -->

                                                <!-- Vault Name -->
                                                <div class="space-y-2 group">
                                                    <label
                                                        class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                                        Agent Name *
                                                    </label>
                                                    <input v-model="form.name" type="text"
                                                        placeholder="e.g., High Yield BTC Strategy"
                                                        class=" border bg-columns  w-full h-[34px] px-4 rounded text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
                                                        :class="{ 'border-red-500': errors.name, '': form.name }" />
                                                    <p v-if="errors.name"
                                                        class="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                            viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                stroke-width="2"
                                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
                                                            </path>
                                                        </svg>
                                                        {{ errors.name }}
                                                    </p>
                                                </div>

                                                <!-- Vault Type -->
                                                <div class="space-y-2">
                                                    <label
                                                        class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                        Agent Type *
                                                    </label>
                                                    <div :class="`rounded-${STYLE_CONFIG.rounded}`"
                                                        class=" border rounded -mb-[10px] mx-auto h-[46px]  w-full   bg-columns ">
                                                        <div class="  py-1 lg:px-1 py-0.5 ">
                                                            <div
                                                                class=" border-theme-layout  rounded flex items-center justify-between">
                                                                <div
                                                                    class=" w-full mb-2  rounded-lg border-theme-layout px-0.5 py-0.5 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">

                                                                    <button v-for="type in vaultTypes" :key="type.value"
                                                                        type="button"
                                                                        @click="form.vaultType = type.value" :class="form.vaultType === type.value ?
                                                                            ' border-theme-layout border bg-theme-tertiary  text-purple-400 font-bold' :
                                                                            ' hover:text-theme-primary'"
                                                                        class=" flex justify-center font-semibold w-full px-3 py-1.5 text-[11px] rounded transition-all duration-200">

                                                                        {{ type.name }}
                                                                        <svg v-if="type.value == 'arbitrage'"
                                                                            class=" text-violet-400 w-4 h-4 ml-0.5 inline-flex "
                                                                            viewBox="0 0 40 40" fill="none"
                                                                            xmlns="http://www.w3.org/2000/svg">
                                                                            <path
                                                                                d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                                                                fill="currentColor" />
                                                                        </svg>
                                                                        <svg v-if="type.value == 'perps'"
                                                                            class=" text-red-400 w-4 h-4 ml-0.5 inline-flex "
                                                                            viewBox="0 0 40 40" fill="none"
                                                                            xmlns="http://www.w3.org/2000/svg">
                                                                            <path fill-rule="evenodd"
                                                                                clip-rule="evenodd"
                                                                                d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z"
                                                                                fill="currentColor" />
                                                                        </svg>

                                                                        <svg v-if="type.value == 'grid'"
                                                                            class=" text-orange-500 w-4 h-4 ml-0.5 inline-flex "
                                                                            width="40" height="40" viewBox="0 0 40 40"
                                                                            fill="none"
                                                                            xmlns="http://www.w3.org/2000/svg">
                                                                            <path
                                                                                d="M20.8082 7.01295C20.6031 6.99568 20.3968 6.99568 20.1917 7.01295C19.1744 7.09855 18.4064 7.69122 17.723 8.45798C17.0599 9.20209 16.3417 10.2682 15.4618 11.5744L15.4195 11.6372C14.8904 12.4226 14.7404 12.6243 14.5561 12.767C14.5295 12.7875 14.5024 12.8073 14.4747 12.8262C14.2822 12.9575 14.0445 13.0379 13.1347 13.2989L13.0618 13.3198C11.549 13.7538 10.3141 14.1081 9.40205 14.5095C8.46201 14.9232 7.66191 15.4713 7.26653 16.4125C7.18679 16.6024 7.12312 16.7985 7.07616 16.999C6.84339 17.9928 7.16872 18.9066 7.68614 19.7942C8.1882 20.6554 8.97917 21.6685 9.94833 22.9098L9.99493 22.9695C10.5776 23.7158 10.723 23.921 10.8017 24.1408C10.813 24.1724 10.8234 24.2044 10.8328 24.2367C10.8982 24.4609 10.9011 24.7125 10.8679 25.6591L10.8653 25.7348C10.8101 27.3093 10.7651 28.5942 10.8647 29.5863C10.9672 30.6086 11.2405 31.5394 12.0128 32.2068C12.1686 32.3414 12.3354 32.4627 12.5114 32.5694C13.3846 33.0986 14.3541 33.0711 15.3575 32.8528C16.3311 32.6409 17.5381 32.201 19.0169 31.662L19.0882 31.636C19.9775 31.3119 20.217 31.2371 20.4497 31.2301C20.4832 31.2291 20.5167 31.2291 20.5502 31.2301C20.7829 31.2371 21.0224 31.3119 21.9117 31.636L21.983 31.662C23.4618 32.201 24.6688 32.6409 25.6424 32.8528C26.6458 33.0711 27.6153 33.0986 28.4885 32.5694C28.6645 32.4627 28.8313 32.3414 28.9871 32.2068C29.7594 31.5394 30.0326 30.6086 30.1352 29.5863C30.2348 28.5942 30.1897 27.3093 30.1346 25.7348L30.1319 25.6591C30.0988 24.7125 30.1017 24.4609 30.1671 24.2367C30.1765 24.2044 30.1869 24.1724 30.1982 24.1408C30.2769 23.921 30.4223 23.7158 31.005 22.9695L31.0515 22.9098C32.0207 21.6685 32.8117 20.6554 33.3137 19.7942C33.8312 18.9066 34.1565 17.9928 33.9237 16.999C33.8768 16.7985 33.8131 16.6024 33.7334 16.4125C33.338 15.4713 32.5379 14.9232 31.5978 14.5095C30.6858 14.1081 29.4509 13.7538 27.9381 13.3198L27.8652 13.2989C26.9554 13.0379 26.7176 12.9575 26.5252 12.8262C26.4975 12.8073 26.4704 12.7876 26.4438 12.767C26.2595 12.6243 26.1095 12.4226 25.5804 11.6372L25.5381 11.5744C24.6581 10.2682 23.94 9.2021 23.2769 8.45798C22.5935 7.69122 21.8255 7.09855 20.8082 7.01295Z"
                                                                                fill="currentColor" />
                                                                        </svg>



                                                                        <svg v-if="type.value == 'sniper'"
                                                                            class=" text-green-600 w-4 h-4 ml-0.5 inline-flex "
                                                                            width="40" height="40" viewBox="0 0 40 40"
                                                                            fill="none"
                                                                            xmlns="http://www.w3.org/2000/svg">
                                                                            <path fill-rule="evenodd"
                                                                                clip-rule="evenodd"
                                                                                d="M20.5 7C14.1584 7 9 12.0915 9 18.3936V27.7318C9 30.1161 11.4728 31.6692 13.6321 30.7193C14.5067 30.3345 15.5288 30.4923 16.2396 31.1177L16.6645 31.4915C18.8617 33.4248 22.1431 33.5088 24.4379 31.6915L24.9287 31.3028C25.8595 30.5658 27.1412 30.4306 28.2097 30.9594C29.9376 31.8146 32 30.579 32 28.6276V18.3936C32 12.0915 26.8416 7 20.5 7ZM16.4955 22.1366C16.9723 21.858 17.5848 22.0186 17.8634 22.4955C18.3884 23.3939 19.3709 24 20.5 24C21.6291 24 22.6116 23.3939 23.1366 22.4955C23.4152 22.0186 24.0277 21.858 24.5045 22.1366C24.9814 22.4152 25.142 23.0277 24.8634 23.5045C23.9911 24.9973 22.362 26 20.5 26C18.638 26 17.0089 24.9973 16.1366 23.5045C15.858 23.0277 16.0186 22.4152 16.4955 22.1366ZM16.5 18C17.3284 18 18 17.3284 18 16.5C18 15.6716 17.3284 15 16.5 15C15.6716 15 15 15.6716 15 16.5C15 17.3284 15.6716 18 16.5 18ZM24.5 18C25.3284 18 26 17.3284 26 16.5C26 15.6716 25.3284 15 24.5 15C23.6716 15 23 15.6716 23 16.5C23 17.3284 23.6716 18 24.5 18Z"
                                                                                fill="currentColor" />
                                                                        </svg>



                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <p v-if="errors.vaultType"
                                                        class="text-red-500 text-xs mt-1 flex items-center">
                                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                            viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                stroke-width="2"
                                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
                                                            </path>
                                                        </svg>
                                                        {{ errors.vaultType }}
                                                    </p>
                                                </div>

                                                <!-- Initial Deposit Amount -->
                                                <div class="space-y-2">
                                                    <label
                                                        class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                        Fund my Agent with (USDC)
                                                    </label>

                                                    <span class=" flex flex-col">
                                                        <input v-model="form.initialDeposit" type="number" step="0.01"
                                                            placeholder="e.g., 1000"
                                                            class=" rounded-[0px] rounded-bl-0 rounded-tl rounded-tr border border-b-0 bg-columns  w-full h-[36px] px-3  text-[14px] text-theme-primary  border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                                            :class="{ 'border-red-500': errors.initialDeposit }" />

                                                        <div
                                                            class="  overflow-hidden
                                         rounded-bl-md rounded-br-md border border-theme-layout bg-columns w-full flex ">
                                                            <button
                                                                v-for="(initialDeposit, index) in initialDepositList"
                                                                :key="initialDeposit"
                                                                :class="index == 0 ? '' : 'border-l '"
                                                                @click="setWithdrawPercent(initialDeposit)"
                                                                class="  bg-columns w-full  px-2 py-2 text-[12.4px] font-semibold  text-theme-secondary bg-columns border-theme-layout hover:bg-theme-secondary  transition-colors">
                                                                {{ initialDeposit }}
                                                            </button>
                                                        </div>

                                                    </span>

                                                    <p v-if="errors.initialDeposit"
                                                        class="text-red-500 text-xs mt-1 flex items-center">
                                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                            viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                stroke-width="2"
                                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
                                                            </path>
                                                        </svg>
                                                        {{ errors.initialDeposit }}
                                                    </p>

                                                </div>


                                                <!-- Exchanges -->
                                                <div class="space-y-2">
                                                    <label
                                                        class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                        Exchanges *
                                                    </label>
                                                    <div class="flex flex-wrap gap-2">
                                                        <button v-for="exchange in availableExchanges"
                                                            :key="exchange.id" type="button"
                                                            @click="toggleExchange(exchange.id)" :class="[
                                                                'px-3 py-1.5 text-[12px] rounded  relative overflow-hidden',
                                                                form.exchanges.includes(exchange.id)
                                                                    ? ' font-bold bg-theme-secondary border  border-theme-layout text-white  '
                                                                    : ' bg-theme-tertiary border text-theme-tertiary  border-theme-lux '
                                                            ]">
                                                            <span class="relative z-10 font-medium flex ">
                                                                <span class=" items-center flex ">
                                                                    <svg v-if="exchange.id == 'meteora'"
                                                                        class=" mr-1  rounded-[4px] h-4 w-4 "
                                                                        width="240" height="240" viewBox="0 0 240 240"
                                                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path
                                                                            d="M185.89 66.8866C189.203 63.5733 194.335 63.7681 196.457 67.2763C198.753 71.0443 200.486 75.1156 201.72 79.3817C202.413 81.8069 201.611 84.6433 199.598 86.6571L134.696 151.559C130.777 155.479 125.904 158.185 120.729 159.29L115.336 160.437C110.182 161.563 105.266 164.271 101.368 168.169L51.5392 217.998C49.417 209.812 48.4857 204.29 55.134 197.641L185.89 66.8866ZM199.945 94.8475C202.111 92.6821 205.446 93.9384 205.23 96.7968C203.887 114.294 195.55 132.723 180.695 147.579C169.369 159.988 137.405 178.958 114.559 191.67C109.881 194.268 106.069 188.725 109.903 184.891L199.924 94.87L199.945 94.8475ZM170.081 40.6425C172.138 38.5853 175.17 38.1527 177.249 39.5819C181.58 42.5271 185.63 46.7932 187.709 51.9472C188.489 53.9394 187.817 56.3868 186.107 58.0975L116.202 128.001C112.283 131.92 107.41 134.628 102.235 135.732L96.8429 136.88C91.6891 138.006 86.7731 140.713 82.8752 144.61L39.759 187.726C37.6368 179.541 38.6547 172.07 45.3029 165.422L70.466 140.258L170.081 40.6425ZM140.455 28.2157C144.353 24.3178 149.94 22.8017 154.531 24.5341C157.412 25.6385 160.184 26.9815 162.804 28.5624C166.269 30.6414 166.442 35.7086 163.194 38.9569L99.2668 102.884C95.607 106.543 90.6257 108.493 85.8615 108.146C80.8592 107.778 75.5971 109.836 71.7209 113.712L36.7043 148.728C34.582 140.543 37.3324 131.339 43.9806 124.69L140.455 28.2157ZM130.215 21.9989C133.29 21.9558 134.481 25.6162 132.142 27.955L98.9445 61.1522L71.2258 88.872L64.1877 95.9091L53.4025 106.694C51.1503 108.946 47.8155 106.91 49.0715 104.052L59.5529 80.2313C60.1376 78.7804 60.7875 77.3076 61.5021 75.8134L61.5666 75.662C67.6084 62.8636 77.3323 49.285 86.4709 40.1464C101.132 25.4858 114.298 22.1505 130.215 21.9989Z"
                                                                            fill="url(#paint0_linear_7728_54)" />
                                                                        <defs>
                                                                            <linearGradient id="paint0_linear_7728_54"
                                                                                x1="236.796" y1="22.2322" x2="67.9085"
                                                                                y2="217.509"
                                                                                gradientUnits="userSpaceOnUse">
                                                                                <stop stop-color="#F5BD00" />
                                                                                <stop offset="0.364891"
                                                                                    stop-color="#F54B00" />
                                                                                <stop offset="1" stop-color="#6E45FF" />
                                                                            </linearGradient>
                                                                        </defs>
                                                                    </svg>

                                                                    <svg v-if="exchange.id == 'raydium'"
                                                                        class=" mr-1  rounded-[4px] h-4 w-4 "
                                                                        fill="none" height="33" viewBox="0 0 29 33"
                                                                        width="29" xmlns="http://www.w3.org/2000/svg"
                                                                        xmlns:xlink="http://www.w3.org/1999/xlink">
                                                                        <linearGradient id="a"
                                                                            gradientUnits="userSpaceOnUse" x1="28.3168"
                                                                            x2="-1.73336" y1="8.19162" y2="20.2086">
                                                                            <stop offset="0" stop-color="#c200fb" />
                                                                            <stop offset=".489658"
                                                                                stop-color="#3772ff" />
                                                                            <stop offset=".489758"
                                                                                stop-color="#3773fe" />
                                                                            <stop offset="1" stop-color="#5ac4be" />
                                                                        </linearGradient>
                                                                        <g fill="url(#a)">
                                                                            <path
                                                                                d="m26.8625 12.281v11.4104l-12.6916 7.3261-12.69859-7.3261v-14.65937l12.69859-7.33322 9.7541 5.63441 1.4723-.84941-11.2264-6.48381-14.1709 8.18262v16.35818l14.1709 8.1826 14.171-8.1826v-13.1092z" />
                                                                            <path
                                                                                d="m10.6176 23.6985h-2.12353v-7.1209h7.07843c.6697-.0074 1.3095-.2782 1.7811-.7538.4716-.4755.737-1.1176.7388-1.7874.0038-.3311-.0601-.6596-.1879-.9651-.1279-.3056-.3168-.5817-.5554-.8115-.2308-.2372-.5071-.4253-.8124-.553-.3053-.1278-.6333-.1925-.9642-.1903h-7.07843v-2.16595h7.08543c1.2405.00743 2.4281.50351 3.3053 1.38065.8771.8772 1.3732 2.0648 1.3806 3.3052.0076.9496-.2819 1.8777-.8281 2.6544-.5027.7432-1.2111 1.3237-2.0386 1.6705-.8194.2599-1.6745.3889-2.5341.3823h-4.247z" />
                                                                            <path
                                                                                d="m20.2159 23.5215h-2.4775l-1.9111-3.3339c.7561-.0463 1.5019-.1988 2.2155-.453z" />
                                                                            <path
                                                                                d="m25.3831 9.90975 1.4652.81405 1.4653-.81405v-1.72005l-1.4653-.84941-1.4652.84941z" />
                                                                        </g>
                                                                    </svg>

                                                                </span>
                                                                {{ exchange.name
                                                                }}</span>
                                                            <div v-if="form.exchanges.includes(exchange.id)"
                                                                class="absolute inset-0 bg-white opacity-20 ">
                                                            </div>
                                                        </button>
                                                    </div>
                                                    <p v-if="errors.exchanges"
                                                        class="text-red-500 text-xs mt-1 flex items-center">
                                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                            viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                stroke-width="2"
                                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
                                                            </path>
                                                        </svg>
                                                        {{ errors.exchanges }}
                                                    </p>
                                                </div>




                                                <div class=" space-y-2  border-theme-layout pt-1">
                                                    <!-- Action Buttons -->
                                                    <div class="flex justify-end space-x-3 pt-4">
                                                        <button type="submit" :disabled="isSubmitting"
                                                            class=" text-theme-tertiary flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-theme-tertiary text-[14px] font-semibold rounded hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-xl transform hover:scale-40 relative overflow-hidden group">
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

                    </div>

                </div>
            </DrawerContent>
        </Drawer>


        <div v-if="false" ref="VCR" :class="dropdownStates.createVaultLayout ? ` z-50` : ``"
            class="dropdown relative z-40 mb-0">
            <span tabindex="0" role="button" ref="closeVCR" id="create-vault-dropdown" type="button"
                class="border-theme-lux pr-1 w-full cursor-pointer px-0 inline-flex items-center gap-x-0.5 text-xs font-medium text-gray-800 disabled:opacity-50 disabled:pointer-events-none">
                <button variant="outline"
                    class="  rounded h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold border px-3 py-1 text-[12px] font-medium  transition-all duration-200">
                    <svg class="text-[#db2777] w-4 h-4 inline-flex" xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24" fill="currentColor">
                        <path fill-rule="evenodd"
                            d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                            clip-rule="evenodd" />
                    </svg>
                </button>
            </span>

            <div :class="theme == 'dark' ? 'shadow border-theme-layout' : 'border border-theme-layout'" tabindex="0"
                v-if="dropdownStates.createVaultLayout" class=" select-none fixed lg:top-[0px] top-[1px] left-0 w-screen h-[calc(100vh-0.0rem)]  
                pb-3 z-50 bg-columns flex flex-col p-1 py-1.5 rounded-tl-box rounded-tr-box">

                <div class="  justify-center items-center w-full flex flex-col z-50">
                    <div class="  justify-between px-2 lg:px-3 block  mb-1 border-theme-layout 
    flex-wrap gap-x-1 lg:h-[36px] items-center flex lg:px-3 px-0 w-full mt-0.5">
                        <div class="ml-0.5 lg:mb-0.5 p-1 px-0">
                            <span class="text-[16px] font-bold">Create</span>
                        </div>

                        <div class="flex lg:mb-0.5 px-0">
                            <div
                                class="relative -bottom-[1px] h-[22px] flex items-center mr-2 border-theme-layout px-0 sm:px-0 px-0 lg:px-0">
                                <div class="flex lg:flex lg:justify-between lg:items-center">
                                    <div class="text-right flex items-center space-x-1 text-theme-primary">
                                        <span class="bg-columns mr-1 border rounded-md p-0.5 px-1">
                                            <svg class="w-3 h-3" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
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
                                            </svg>
                                        </span>
                                    </div>
                                    <span
                                        class="flex text-[11px] lg:text-[12px] font-medium text-gray-800 dark:text-neutral-200">
                                        $3,999
                                        <span class="opacity-60 ml-0.5 inline-flex font-medium text-theme-tertiary">
                                            .03
                                        </span>
                                    </span>
                                    <span
                                        class="flex ml-1.5 lg:mt-0 h-[18px] py-1 items-center gap-x-1 px-1.5 text-white/80 rounded-md"
                                        href="#">
                                        <span class="text-[10.6px]">▲</span>
                                        <span class="text-[10px] font-semibold">
                                            3.66%
                                        </span>
                                    </span>
                                    <div class=" bg-theme-tertiary shadow border-theme-layout relative -bottom-[1px] ml-0.5 text-[5px] radial-progress text-red-400"
                                        style="--value:0.3; --size:0.82rem; --thickness: 1.7px;" aria-valuenow="70"
                                        role="progressbar">
                                    </div>
                                </div>
                            </div>
                            <button @click="dropdownStates.createVaultLayout = false"
                                class="text-theme-primary font-semibold px-1.5 text-[12px] font-medium rounded-lg transition-all duration-200">
                                <svg class="text-theme-secondary w-5 h-5 inline-flex" xmlns="http://www.w3.org/2000/svg"
                                    fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- <Studio class=" lg:p-5 lg:rounded  w-full  p-0 " /> -->
                    <div
                        class="  pt-2 h-[calc(100vh-4.0rem)] overflow-y-scroll mt-2 px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">

                        <div class="  lg:p-5 lg:rounded  w-full max-w-lg p-3 ">

                            <form @submit.prevent="createVault"
                                class="space-y-3 rounded-2xl  border-theme-layout transition-all duration-300 ">
                                <!-- Form Header with Visual Enhancements -->

                                <!-- Vault Name -->
                                <div class="space-y-2 group">
                                    <label
                                        class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">
                                        Name *
                                    </label>
                                    <input v-model="form.name" type="text" placeholder="e.g., High Yield BTC Strategy"
                                        class=" bg-theme-tertiary  w-full h-[34px] px-4 rounded-md text-[12px] text-theme-primary  border-theme-layout focus-none outline-none transition-all shadow-sm hover:shadow-md transition-all duration-300 placeholder-theme-tertiary"
                                        :class="{ 'border-red-500': errors.name, '': form.name }" />
                                    <p v-if="errors.name"
                                        class="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        {{ errors.name }}
                                    </p>
                                </div>

                                <!-- Vault Type -->
                                <div class="space-y-2">
                                    <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                        Vault Type *
                                    </label>
                                    <div :class="`rounded-${STYLE_CONFIG.rounded}`"
                                        class="  shadow-xl -mb-[10px] mx-auto h-[46px]  w-full   bg-columns ">
                                        <div class="  py-1 lg:px-1 py-0.5 ">
                                            <div
                                                class=" border-theme-layout  rounded flex items-center justify-between">
                                                <div
                                                    class=" w-full mb-2 border rounded-lg border-theme-layout px-0.5 py-1.5 h-[36px] text-theme-tertiary flex items-center space-x-0.5   ">

                                                    <button v-for="type in vaultTypes" :key="type.value" type="button"
                                                        @click="form.vaultType = type.value" :class="form.vaultType === type.value ?
                                                            ' border-theme-layout border bg-theme-tertiary  text-purple-400 font-bold' :
                                                            ' hover:text-theme-primary'"
                                                        class=" flex justify-center font-semibold w-full px-3 py-1.5 text-[11px] rounded-md transition-all duration-200">

                                                        {{ type.name }}
                                                        <svg v-if="type.value == 'arbitrage'"
                                                            class=" text-violet-400 w-4 h-4 ml-0.5 inline-flex "
                                                            viewBox="0 0 40 40" fill="none"
                                                            xmlns="http://www.w3.org/2000/svg">
                                                            <path
                                                                d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                                                fill="currentColor" />
                                                        </svg>
                                                        <svg v-if="type.value == 'perps'"
                                                            class=" text-red-400 w-4 h-4 ml-0.5 inline-flex "
                                                            viewBox="0 0 40 40" fill="none"
                                                            xmlns="http://www.w3.org/2000/svg">
                                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                                d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z"
                                                                fill="currentColor" />
                                                        </svg>

                                                        <svg v-if="type.value == 'grid'"
                                                            class=" text-orange-500 w-4 h-4 ml-0.5 inline-flex "
                                                            width="40" height="40" viewBox="0 0 40 40" fill="none"
                                                            xmlns="http://www.w3.org/2000/svg">
                                                            <path
                                                                d="M20.8082 7.01295C20.6031 6.99568 20.3968 6.99568 20.1917 7.01295C19.1744 7.09855 18.4064 7.69122 17.723 8.45798C17.0599 9.20209 16.3417 10.2682 15.4618 11.5744L15.4195 11.6372C14.8904 12.4226 14.7404 12.6243 14.5561 12.767C14.5295 12.7875 14.5024 12.8073 14.4747 12.8262C14.2822 12.9575 14.0445 13.0379 13.1347 13.2989L13.0618 13.3198C11.549 13.7538 10.3141 14.1081 9.40205 14.5095C8.46201 14.9232 7.66191 15.4713 7.26653 16.4125C7.18679 16.6024 7.12312 16.7985 7.07616 16.999C6.84339 17.9928 7.16872 18.9066 7.68614 19.7942C8.1882 20.6554 8.97917 21.6685 9.94833 22.9098L9.99493 22.9695C10.5776 23.7158 10.723 23.921 10.8017 24.1408C10.813 24.1724 10.8234 24.2044 10.8328 24.2367C10.8982 24.4609 10.9011 24.7125 10.8679 25.6591L10.8653 25.7348C10.8101 27.3093 10.7651 28.5942 10.8647 29.5863C10.9672 30.6086 11.2405 31.5394 12.0128 32.2068C12.1686 32.3414 12.3354 32.4627 12.5114 32.5694C13.3846 33.0986 14.3541 33.0711 15.3575 32.8528C16.3311 32.6409 17.5381 32.201 19.0169 31.662L19.0882 31.636C19.9775 31.3119 20.217 31.2371 20.4497 31.2301C20.4832 31.2291 20.5167 31.2291 20.5502 31.2301C20.7829 31.2371 21.0224 31.3119 21.9117 31.636L21.983 31.662C23.4618 32.201 24.6688 32.6409 25.6424 32.8528C26.6458 33.0711 27.6153 33.0986 28.4885 32.5694C28.6645 32.4627 28.8313 32.3414 28.9871 32.2068C29.7594 31.5394 30.0326 30.6086 30.1352 29.5863C30.2348 28.5942 30.1897 27.3093 30.1346 25.7348L30.1319 25.6591C30.0988 24.7125 30.1017 24.4609 30.1671 24.2367C30.1765 24.2044 30.1869 24.1724 30.1982 24.1408C30.2769 23.921 30.4223 23.7158 31.005 22.9695L31.0515 22.9098C32.0207 21.6685 32.8117 20.6554 33.3137 19.7942C33.8312 18.9066 34.1565 17.9928 33.9237 16.999C33.8768 16.7985 33.8131 16.6024 33.7334 16.4125C33.338 15.4713 32.5379 14.9232 31.5978 14.5095C30.6858 14.1081 29.4509 13.7538 27.9381 13.3198L27.8652 13.2989C26.9554 13.0379 26.7176 12.9575 26.5252 12.8262C26.4975 12.8073 26.4704 12.7876 26.4438 12.767C26.2595 12.6243 26.1095 12.4226 25.5804 11.6372L25.5381 11.5744C24.6581 10.2682 23.94 9.2021 23.2769 8.45798C22.5935 7.69122 21.8255 7.09855 20.8082 7.01295Z"
                                                                fill="currentColor" />
                                                        </svg>



                                                        <svg v-if="type.value == 'sniper'"
                                                            class=" text-green-600 w-4 h-4 ml-0.5 inline-flex "
                                                            width="40" height="40" viewBox="0 0 40 40" fill="none"
                                                            xmlns="http://www.w3.org/2000/svg">
                                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                                d="M20.5 7C14.1584 7 9 12.0915 9 18.3936V27.7318C9 30.1161 11.4728 31.6692 13.6321 30.7193C14.5067 30.3345 15.5288 30.4923 16.2396 31.1177L16.6645 31.4915C18.8617 33.4248 22.1431 33.5088 24.4379 31.6915L24.9287 31.3028C25.8595 30.5658 27.1412 30.4306 28.2097 30.9594C29.9376 31.8146 32 30.579 32 28.6276V18.3936C32 12.0915 26.8416 7 20.5 7ZM16.4955 22.1366C16.9723 21.858 17.5848 22.0186 17.8634 22.4955C18.3884 23.3939 19.3709 24 20.5 24C21.6291 24 22.6116 23.3939 23.1366 22.4955C23.4152 22.0186 24.0277 21.858 24.5045 22.1366C24.9814 22.4152 25.142 23.0277 24.8634 23.5045C23.9911 24.9973 22.362 26 20.5 26C18.638 26 17.0089 24.9973 16.1366 23.5045C15.858 23.0277 16.0186 22.4152 16.4955 22.1366ZM16.5 18C17.3284 18 18 17.3284 18 16.5C18 15.6716 17.3284 15 16.5 15C15.6716 15 15 15.6716 15 16.5C15 17.3284 15.6716 18 16.5 18ZM24.5 18C25.3284 18 26 17.3284 26 16.5C26 15.6716 25.3284 15 24.5 15C23.6716 15 23 15.6716 23 16.5C23 17.3284 23.6716 18 24.5 18Z"
                                                                fill="currentColor" />
                                                        </svg>



                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p v-if="errors.vaultType" class="text-red-500 text-xs mt-1 flex items-center">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        {{ errors.vaultType }}
                                    </p>
                                </div>

                                <!-- Initial Deposit Amount -->
                                <div class="space-y-2">
                                    <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                        Initial Deposit Amount (USDC)
                                    </label>

                                    <span class=" flex flex-col">
                                        <input v-model="form.initialDeposit" type="number" step="0.01"
                                            placeholder="e.g., 1000"
                                            class=" rounded-[0px] rounded-bl-0 rounded-tl-md rounded-tr-md bg-theme-tertiary  w-full h-[36px] px-3  text-[14px] text-theme-primary  border-theme-layout outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                            :class="{ 'border-red-500': errors.initialDeposit }" />

                                        <div class=" border-t divide-x divide-x-theme-table border-theme-table overflow-hidden
                                         rounded-bl-md rounded-br-md bg-theme-tertiary w-full flex space-x-[0.2px]">
                                            <button v-for="initialDeposit in initialDepositList" :key="initialDeposit"
                                                @click="setWithdrawPercent(initialDeposit)"
                                                class=" bg-theme-tertiary w-full  px-2 py-2 text-[12.4px] font-semibold  text-theme-secondary bg-columns border border-theme-lux hover:bg-theme-secondary  transition-colors">
                                                {{ initialDeposit }}
                                            </button>
                                        </div>

                                    </span>

                                    <p v-if="errors.initialDeposit" class="text-red-500 text-xs mt-1 flex items-center">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        {{ errors.initialDeposit }}
                                    </p>

                                </div>
                                <!-- Deposit Cap -->
                                <div class="space-y-2 ">
                                    <label
                                        class="text-[11px] font-medium text-neutral-500  flex items-center transition-colors duration-300 ">

                                        Deposit Cap (USDC) *
                                    </label>
                                    <input v-model="form.depositCap" type="number" step="0.01"
                                        placeholder="e.g., 1000000"
                                        class="w-full h-[34px] px-4 bg-theme-tertiary  rounded-md text-[14px] text-theme-primary  border-theme-layout  outline-none transition-all shadow-sm hover:shadow-md  transition-all duration-300 placeholder-theme-tertiary"
                                        :class="{ 'border-red-500': errors.depositCap, '': form.depositCap }" />
                                    <p v-if="errors.depositCap"
                                        class="text-red-500 text-xs mt-1 flex items-center animate-pulse">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        {{ errors.depositCap }}
                                    </p>
                                </div>

                                <!-- Strategy Selection -->
                                <div v-if="false" class="space-y-2">
                                    <label class="text-[11px] font-medium text-neutral-500  flex items-center">
                                        Strategy *
                                    </label>
                                    <div class="relative">
                                        <!-- <select v-model="form.strategy"
                                            class="w-full h-[36px] px-3 bg-theme-tertiary  rounded-md text-[14px] text-theme-primary  border-theme-layout outline-none transition-all appearance-none shadow-sm hover:shadow-md  transition-all duration-300"
                                            :class="{ 'border-red-500': errors.strategy }">
                                            <option value="" disabled>Select a strategy</option>
                                            <option v-for="strategy in availableStrategies" :key="strategy.value"
                                                :value="strategy.value">
                                                {{ strategy.name }}
                                            </option>
                                        </select> -->

                                        <Select style=" "
                                            class=" mt-2 focus:none w-full  px-3 bg-theme-tertiary  rounded-md text-[14px] text-theme-primary  border-theme-layout outline-none transition-all appearance-none shadow-sm hover:shadow-md  transition-all duration-300 ">
                                            <SelectTrigger
                                                class="w-[180px] w-full h-[36px] px-3 bg-theme-tertiary  rounded-md text-[14px] text-theme-primary  border-theme-layout outline-none transition-all appearance-none shadow-sm hover:shadow-md  transition-all duration-300">


                                                <SelectValue class=" text-[11px] " placeholder="Select a Strategy" />
                                            </SelectTrigger>
                                            <SelectContent
                                                class=" mt-2 focus:none   bg-theme-tertiary  rounded-md text-[11px] text-theme-primary  border-theme-layout outline-none transition-all appearance-none shadow-sm hover:shadow-md  transition-all duration-300 ">

                                                <SelectGroup>

                                                    <SelectItem class=" text-[11px] "
                                                        v-for="strategy in availableStrategies" :key="strategy.value"
                                                        :value="strategy.value">
                                                        {{ strategy.name }}
                                                    </SelectItem>

                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>

                                        <div
                                            class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-theme-primary">
                                            <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p v-if="errors.strategy" class="text-red-500 text-xs mt-1 flex items-center">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        {{ errors.strategy }}
                                    </p>
                                </div>

                                <!-- Markets Selection -->
                                <div v-if="false" class="space-y-2">
                                    <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                        Markets *
                                    </label>
                                    <!-- Select All Checkbox -->
                                    <div
                                        class="flex items-center mb-3 p-3 bg-theme-tertiary rounded-lg border border-theme-layout transition-all duration-300 hover:shadow-sm">
                                        <input id="select-all-markets" type="checkbox"
                                            :checked="form.markets.length === availableMarkets.length && availableMarkets.length > 0"
                                            @change="toggleAllMarkets"
                                            class="h-5 w-5 rounded border-theme-layout text-purple-500 focus:ring-purple-500 focus:ring-2 focus:ring-offset-1 focus:ring-offset-columns transition-all duration-300 cursor-pointer" />
                                        <label for="select-all-markets"
                                            class="ml-3 text-sm text-theme-primary font-medium cursor-pointer">
                                            Select All Markets
                                        </label>
                                    </div>
                                    <div class="grid grid-cols-3 gap-2">
                                        <div v-for="market in availableMarkets" :key="market.symbol"
                                            class="flex items-center p-3 rounded-md hover:bg-theme-hover transition-all duration-300 border border-transparent hover:border-theme-layout cursor-pointer group">
                                            <input :id="`market-${market.symbol}`" type="checkbox"
                                                :value="market.symbol" v-model="form.markets"
                                                class="h-5 w-5 rounded border-theme-layout text-purple-500 focus:ring-purple-500 focus:ring-2 focus:ring-offset-1 focus:ring-offset-columns transition-all duration-300 cursor-pointer group-hover:scale-110" />
                                            <label :for="`market-${market.symbol}`"
                                                class="ml-3 text-sm text-theme-primary cursor-pointer group-hover:text-purple-400 transition-colors">
                                                {{ market.symbol }}
                                            </label>
                                        </div>
                                    </div>
                                    <p v-if="errors.markets" class="text-red-500 text-xs mt-1 flex items-center">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        {{ errors.markets }}
                                    </p>
                                </div>

                                <!-- Advanced Options -->
                                <div class=" space-y-2 border-t border-theme-layout pt-4">
                                    <button type="button" @click="showAdvanced = !showAdvanced"
                                        class=" bg-theme-tertiary  flex justify-between items-center w-full text-left group p-3 rounded-lg hover:bg-theme-hover transition-all duration-300">
                                        <span class="text-sm font-medium text-theme-primary flex items-center">
                                            <svg :class="{ 'rotate-90': showAdvanced }"
                                                class="h-4 w-4 text-purple-400 mr-2 transition-transform duration-300"
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                            Advanced Options
                                        </span>
                                        <span
                                            class="text-xs text-theme-tertiary group-hover:text-theme-primary transition-colors">
                                            {{ showAdvanced ? 'Collapse' : 'Expand' }}
                                        </span>
                                    </button>

                                    <div v-show="showAdvanced" class="space-y-4 mt-2 animate-fadeIn  p-0 rounded-lg ">
                                        <!-- Lockup Period -->
                                        <div class="space-y-2">
                                            <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                Lockup Period (days) *
                                            </label>
                                            <input v-model="form.lockupPeriod" type="number" placeholder="e.g., 30"
                                                class=" bg-theme-tertiary  w-full h-[36px] px-3 rounded-md text-[14px] text-theme-primary border-theme-layout  outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                                                :class="{ 'border-red-500': errors.lockupPeriod }" />
                                            <p v-if="errors.lockupPeriod"
                                                class="text-red-500 text-xs mt-1 flex items-center">
                                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                {{ errors.lockupPeriod }}
                                            </p>
                                        </div>

                                        <!-- Exchanges -->
                                        <div v-if="false" class="space-y-2">
                                            <label class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                Exchanges *
                                            </label>
                                            <div class="flex flex-wrap gap-2">
                                                <button v-for="exchange in availableExchanges" :key="exchange.id"
                                                    type="button" @click="toggleExchange(exchange.id)" :class="[
                                                        'px-3 py-1.5 text-[12px] rounded-box  relative overflow-hidden',
                                                        form.exchanges.includes(exchange.id)
                                                            ? ' font-bold bg-theme-secondary border  border-theme-layout text-white  '
                                                            : ' bg-theme-tertiary border text-theme-tertiary  border-theme-lux '
                                                    ]">
                                                    <span class="relative z-10 font-medium flex ">
                                                        <span class=" items-center flex ">

                                                            <svg v-if="exchange.id == 'meteora'"
                                                                class=" mr-1  rounded-[4px] h-4 w-4 " width="240"
                                                                height="240" viewBox="0 0 240 240" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M185.89 66.8866C189.203 63.5733 194.335 63.7681 196.457 67.2763C198.753 71.0443 200.486 75.1156 201.72 79.3817C202.413 81.8069 201.611 84.6433 199.598 86.6571L134.696 151.559C130.777 155.479 125.904 158.185 120.729 159.29L115.336 160.437C110.182 161.563 105.266 164.271 101.368 168.169L51.5392 217.998C49.417 209.812 48.4857 204.29 55.134 197.641L185.89 66.8866ZM199.945 94.8475C202.111 92.6821 205.446 93.9384 205.23 96.7968C203.887 114.294 195.55 132.723 180.695 147.579C169.369 159.988 137.405 178.958 114.559 191.67C109.881 194.268 106.069 188.725 109.903 184.891L199.924 94.87L199.945 94.8475ZM170.081 40.6425C172.138 38.5853 175.17 38.1527 177.249 39.5819C181.58 42.5271 185.63 46.7932 187.709 51.9472C188.489 53.9394 187.817 56.3868 186.107 58.0975L116.202 128.001C112.283 131.92 107.41 134.628 102.235 135.732L96.8429 136.88C91.6891 138.006 86.7731 140.713 82.8752 144.61L39.759 187.726C37.6368 179.541 38.6547 172.07 45.3029 165.422L70.466 140.258L170.081 40.6425ZM140.455 28.2157C144.353 24.3178 149.94 22.8017 154.531 24.5341C157.412 25.6385 160.184 26.9815 162.804 28.5624C166.269 30.6414 166.442 35.7086 163.194 38.9569L99.2668 102.884C95.607 106.543 90.6257 108.493 85.8615 108.146C80.8592 107.778 75.5971 109.836 71.7209 113.712L36.7043 148.728C34.582 140.543 37.3324 131.339 43.9806 124.69L140.455 28.2157ZM130.215 21.9989C133.29 21.9558 134.481 25.6162 132.142 27.955L98.9445 61.1522L71.2258 88.872L64.1877 95.9091L53.4025 106.694C51.1503 108.946 47.8155 106.91 49.0715 104.052L59.5529 80.2313C60.1376 78.7804 60.7875 77.3076 61.5021 75.8134L61.5666 75.662C67.6084 62.8636 77.3323 49.285 86.4709 40.1464C101.132 25.4858 114.298 22.1505 130.215 21.9989Z"
                                                                    fill="url(#paint0_linear_7728_54)" />
                                                                <defs>
                                                                    <linearGradient id="paint0_linear_7728_54"
                                                                        x1="236.796" y1="22.2322" x2="67.9085"
                                                                        y2="217.509" gradientUnits="userSpaceOnUse">
                                                                        <stop stop-color="#F5BD00" />
                                                                        <stop offset="0.364891" stop-color="#F54B00" />
                                                                        <stop offset="1" stop-color="#6E45FF" />
                                                                    </linearGradient>
                                                                </defs>
                                                            </svg>

                                                            <svg v-if="exchange.id == 'raydium'"
                                                                class=" mr-1  rounded-[4px] h-4 w-4 " fill="none"
                                                                height="33" viewBox="0 0 29 33" width="29"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                xmlns:xlink="http://www.w3.org/1999/xlink">
                                                                <linearGradient id="a" gradientUnits="userSpaceOnUse"
                                                                    x1="28.3168" x2="-1.73336" y1="8.19162"
                                                                    y2="20.2086">
                                                                    <stop offset="0" stop-color="#c200fb" />
                                                                    <stop offset=".489658" stop-color="#3772ff" />
                                                                    <stop offset=".489758" stop-color="#3773fe" />
                                                                    <stop offset="1" stop-color="#5ac4be" />
                                                                </linearGradient>
                                                                <g fill="url(#a)">
                                                                    <path
                                                                        d="m26.8625 12.281v11.4104l-12.6916 7.3261-12.69859-7.3261v-14.65937l12.69859-7.33322 9.7541 5.63441 1.4723-.84941-11.2264-6.48381-14.1709 8.18262v16.35818l14.1709 8.1826 14.171-8.1826v-13.1092z" />
                                                                    <path
                                                                        d="m10.6176 23.6985h-2.12353v-7.1209h7.07843c.6697-.0074 1.3095-.2782 1.7811-.7538.4716-.4755.737-1.1176.7388-1.7874.0038-.3311-.0601-.6596-.1879-.9651-.1279-.3056-.3168-.5817-.5554-.8115-.2308-.2372-.5071-.4253-.8124-.553-.3053-.1278-.6333-.1925-.9642-.1903h-7.07843v-2.16595h7.08543c1.2405.00743 2.4281.50351 3.3053 1.38065.8771.8772 1.3732 2.0648 1.3806 3.3052.0076.9496-.2819 1.8777-.8281 2.6544-.5027.7432-1.2111 1.3237-2.0386 1.6705-.8194.2599-1.6745.3889-2.5341.3823h-4.247z" />
                                                                    <path
                                                                        d="m20.2159 23.5215h-2.4775l-1.9111-3.3339c.7561-.0463 1.5019-.1988 2.2155-.453z" />
                                                                    <path
                                                                        d="m25.3831 9.90975 1.4652.81405 1.4653-.81405v-1.72005l-1.4653-.84941-1.4652.84941z" />
                                                                </g>
                                                            </svg>

                                                        </span>
                                                        {{ exchange.name
                                                        }}</span>
                                                    <div v-if="form.exchanges.includes(exchange.id)"
                                                        class="absolute inset-0 bg-white opacity-20 ">
                                                    </div>
                                                </button>
                                            </div>
                                            <p v-if="errors.exchanges"
                                                class="text-red-500 text-xs mt-1 flex items-center">
                                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                {{ errors.exchanges }}
                                            </p>
                                        </div>

                                        <!-- Public/Private Toggle -->
                                        <div class="space-y-2">
                                            <label class="text-[11px] font-medium text-neutral-500  flex items-center">
                                                <svg class="w-4 h-4 mr-1 text-cyan-400" fill="none"
                                                    stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z">
                                                    </path>
                                                </svg>
                                                Vault Visibility
                                            </label>
                                            <div :class="`rounded-${STYLE_CONFIG.rounded}`"
                                                class="  shadow-xl -mb-[10px] mx-auto h-[46px]  w-full   bg-columns ">
                                                <div class="  py-1 lg:px-1 py-0.5 ">
                                                    <div
                                                        class=" border-theme-layout  rounded flex items-center justify-between">
                                                        <div
                                                            class=" w-full mb-2 border rounded-lg border-theme-layout px-0.5 py-1.5 h-[36px] text-theme-tertiary flex items-center space-x-0.5   ">
                                                            <button type="button" @click="form.isPublic = true" :class="form.isPublic ?
                                                                ' border-theme-layout border bg-theme-tertiary  text-purple-400 font-bold' :
                                                                ' hover:text-theme-primary'"
                                                                class=" font-semibold w-full px-3 py-1.5 text-[11px] rounded-md transition-all duration-200">
                                                                Anyone
                                                            </button>
                                                            <button type="button" @click="form.isPublic = false" :class="!form.isPublic ?
                                                                ' border-theme-layout border bg-theme-tertiary  text-purple-400 font-bold' :
                                                                ' hover:text-theme-primary'"
                                                                class=" font-semibold w-full px-3 py-1.5 text-[11px] rounded-md transition-all duration-200">
                                                                Only friends
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <p class="text-xs text-theme-tertiary flex items-center">
                                                <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
                                                    </path>
                                                </svg>
                                                {{ `form.isPublic ? "Anyone can join this vault" : "Only invited wallets
                                                can join this vault" `}}
                                            </p>
                                        </div>

                                        <!-- Wallets (Private Vaults Only) -->
                                        <div v-if="!form.isPublic" class="space-y-2">
                                            <div class="flex justify-between items-center">
                                                <label
                                                    class="text-[11px] font-medium text-neutral-500 flex items-center">
                                                    Wallets
                                                </label>

                                            </div>
                                            <div v-for="(wallet, index) in form.wallets" :key="index"
                                                class="  flex gap-0.5 animate-fadeIn group">
                                                <input v-model="form.wallets[index]" type="text"
                                                    placeholder="Wallet address"
                                                    class=" w-full flex-1 h-[36px] px-3 bg-theme-tertiary rounded-md text-[12px] text-theme-primary border-theme-layout focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all shadow-sm hover:shadow-md focus:shadow-lg" />
                                                <button v-if="form.wallets.length > 0" type="button"
                                                    @click="removeWallet(index)"
                                                    class=" ml-1 h-[36px] w-[36px] flex items-center justify-center  text-theme-primary  border-theme-layout rounded-md transition-all duration-300 transform hover:scale-105">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
                                                        </path>
                                                    </svg>
                                                </button>
                                            </div>

                                            <div class="flex justify-between  ">
                                                <button @click="addWallet"
                                                    class=" border text-theme-tertiary flex justify-center w-full h-[36px] px-6 border-theme-layout   text-[11px] rounded-lg 
                                          flex items-center shadow-lg hover:shadow-xl transform hover:scale-105 relative overflow-hidden group">
                                                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                                    </svg>
                                                    Add
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                </div>


                                <div class=" space-y-2  border-theme-layout pt-1">
                                    <!-- Action Buttons -->
                                    <div class="flex justify-end space-x-3 pt-4">
                                        <button type="submit" :disabled="isSubmitting"
                                            class=" text-theme-tertiary flex justify-center w-full h-[36px] px-6 border-theme-layout  bg-theme-tertiary text-[14px] font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-xl transform hover:scale-40 relative overflow-hidden group">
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

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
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
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'

import Studio from "./studio.vue"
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
        Minus, Plus,
        Dialog,
        DialogClose,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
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
            goal: 8,
            g: [
                { goal: 400 },
                { goal: 300 },
                { goal: 200 },
                { goal: 300 },
                { goal: 200 },
                { goal: 278 },
                { goal: 189 },
                { goal: 239 },
                { goal: 300 },
                { goal: 200 },
                { goal: 278 },
                { goal: 189 },
                { goal: 349 },
            ],
            initialDepositList: [
                100, 250, 500, 1000, 2000
            ],
            vaultTradeType: 'Sniper',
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
                vaultType: "sniper",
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
                { value: "sniper", name: "Sniper" },
                { value: "perps", name: "Perps" },
                { value: "arbitrage", name: "Arbitrage" },
                { value: "grid", name: "Grid" }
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
        initialDeposit(deposit) {
            console.log(deposit)
            // this.withdrawShares = ((this.balance.shares * percent) / 100);
            // this.wShares = Math.floor(((this.balance.shares * percent) / 100) * 1000000);
            // this.withdrawAmount = ((this.balance.userUsdc * percent) / 100)


        },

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
                    lockupPeriod: "",
                    initialDeposit: "",
                    exchanges: [],
                    isPublic: true,
                    wallets: [""]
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