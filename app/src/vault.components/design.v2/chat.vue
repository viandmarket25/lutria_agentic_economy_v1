<template>
    <!-- lg:border-l lg:border-r lg:border bg-columns lg:border  -->
    <div class="  mt-4  z-0 pt-0 lg:pt-0 border-theme-lux  rounded-lg lg:rounded-box lg:px-0 px-0 w-full  mt-0.5">


        <body class=" bg-background">
            <!-- ========== MAIN SIDEBAR ========== -->
            <!-- Sidebar -->
            <div id="hs-pro-sidebar" class="hs-overlay [--auto-close:md]
  hs-overlay-open:translate-x-0
  -translate-x-full transition-all duration-300 transform
  w-65 hs-overlay-minified:w-13 overflow-hidden
  hidden
  fixed inset-y-0 z-60 start-0
  bg-columns 
  md:block md:translate-x-0 md:end-auto md:bottom-0" role="dialog" tabindex="-1" aria-label="Sidebar">
                <div class="relative flex flex-col h-full max-h-full">
                    <!-- Header -->
                    <header class="py-2.5 px-4 flex justify-between items-center gap-x-2">
                        <div class="-ms-2 flex items-center gap-x-1">
                            <div class="md:hs-overlay-minified:hidden">
                                <span
                                    class=" ml-0.5 font-mono  flex text-theme-primary text-[34px] relative  top-[2px] ">
                                    S<span class=" text-neutral-500  ">0</span>
                                </span>

                            </div>

                            <!-- Sidebar Toggle -->
                            <button type="button"
                                class="hidden md:hs-overlay-minified:flex justify-center items-center flex-none gap-x-3 size-9 text-sm text-muted-foreground-1 rounded-lg hover:bg-muted-hover disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-muted-focus"
                                aria-haspopup="dialog" aria-expanded="true" aria-controls="hs-pro-sidebar"
                                aria-label="Minify navigation" data-hs-overlay-minifier="#hs-pro-sidebar">

                                <svg class=" h-6 w-6 " width="40" height="40" viewBox="0 0 40 40" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M25 10.0175C24.2609 10 23.4057 10 22.4 10H17.6C14.2397 10 12.5595 10 11.2761 10.654C10.1471 11.2292 9.2292 12.1471 8.65396 13.2761C8 14.5595 8 16.2397 8 19.6V20.4C8 23.7603 8 25.4405 8.65396 26.7239C9.2292 27.8529 10.1471 28.7708 11.2761 29.346C12.5595 30 14.2397 30 17.6 30H22.4C23.4057 30 24.2609 30 25 29.9825M25 10.0175C26.7305 10.0586 27.8246 10.1957 28.7239 10.654C29.8529 11.2292 30.7708 12.1471 31.346 13.2761C32 14.5595 32 16.2397 32 19.6V20.4C32 23.7603 32 25.4405 31.346 26.7239C30.7708 27.8529 29.8529 28.7708 28.7239 29.346C27.8246 29.8043 26.7305 29.9414 25 29.9825M25 10.0175V29.9825"
                                        stroke="black" stroke-width="2" />
                                </svg>

                                <span class="sr-only">Sidebar Toggle</span>
                            </button>
                            <!-- End Sidebar Toggle -->

                        </div>

                        <!-- Sidebar Toggle -->
                        <button type="button"
                            class="hidden md:hs-overlay-minified:hidden md:flex justify-center items-center flex-none gap-x-3 size-9 text-sm text-muted-foreground-1 rounded-lg hover:bg-muted-hover disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-muted-focus"
                            aria-haspopup="dialog" aria-expanded="true" aria-controls="hs-pro-sidebar"
                            aria-label="Minify navigation" data-hs-overlay-minifier="#hs-pro-sidebar">
                            <svg class=" h-6 w-6 " width="40" height="40" viewBox="0 0 40 40" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M25 10.0175C24.2609 10 23.4057 10 22.4 10H17.6C14.2397 10 12.5595 10 11.2761 10.654C10.1471 11.2292 9.2292 12.1471 8.65396 13.2761C8 14.5595 8 16.2397 8 19.6V20.4C8 23.7603 8 25.4405 8.65396 26.7239C9.2292 27.8529 10.1471 28.7708 11.2761 29.346C12.5595 30 14.2397 30 17.6 30H22.4C23.4057 30 24.2609 30 25 29.9825M25 10.0175C26.7305 10.0586 27.8246 10.1957 28.7239 10.654C29.8529 11.2292 30.7708 12.1471 31.346 13.2761C32 14.5595 32 16.2397 32 19.6V20.4C32 23.7603 32 25.4405 31.346 26.7239C30.7708 27.8529 29.8529 28.7708 28.7239 29.346C27.8246 29.8043 26.7305 29.9414 25 29.9825M25 10.0175V29.9825"
                                    stroke="black" stroke-width="2" />
                            </svg>
                            <span class="sr-only">Sidebar Toggle</span>
                        </button>
                        <!-- End Sidebar Toggle -->

                        <!-- Sidebar Toggle -->
                        <button type="button"
                            class="flex md:hidden justify-center items-center gap-x-3 size-6 bg-layer border border-layer-line text-sm text-muted-foreground-1 rounded-full hover:bg-muted-hover disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-muted-focus"
                            data-hs-overlay="#hs-pro-sidebar" aria-expanded="true">
                            <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                            <span class="sr-only">Close</span>
                        </button>
                        <!-- End Sidebar Toggle -->
                    </header>
                    <!-- End Header -->


                    <div class="mb-5 px-2 flex flex-col gap-y-5">

                        <!-- List 
                         before:absolute before:inset-y-0 before:-start-2 before:rounded-e-full before:w-1 before:h-full 
                         -->
                        <ul class=" text-[12px] font-semibold flex flex-col gap-y-0.5">
                            <div class=" w-full lg:mb-0.5 p-1 px-0">
                                <!-- Search overflow-hidden -->
                                <div
                                    class=" mb-0.5 overflow-hidden  h-[30px]  border-theme-layout  rounded-lg   border  relative flex items-center min-w-[130px]  lg:max-w-md">
                                    <input v-model="filters.search" type="text" placeholder="Search drops..." class="  font-normal w-full  h-full pl-9 pr-4 bg-columns rounded-md 
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                                    <svg class="absolute left-1.5 w-4 h-4  lg:w-4 lg:h-4 text-theme-muted"
                                        xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                        stroke-linejoin="round">
                                        <path d="m21 21-4.34-4.34" />
                                        <circle cx="11" cy="11" r="8" />
                                    </svg>
                                </div>
                            </div>
                            <li>
                                <a class="group relative w-full flex items-center gap-1 py-1 px-2.5 relative  rounded-lg  bg-theme-tertiary before:bg-primary
                                 text-primary hover:bg-sidebar-nav-active/70 focus:bg-sidebar-nav-active/70 " href="#">
                                    <span class="-ms-[5px] flex shrink-0 justify-center items-center size-6">

                                        <svg class="text-theme-secondary w-6 h-6 inline-flex" width="40" height="40"
                                            viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                                fill="currentColor" />
                                        </svg>
                                    </span>
                                    <span
                                        class="truncate hs-overlay-minified:opacity-0 transition-opacity duration-300">New
                                        drop</span>
                                </a>
                            </li>

                            <li>
                                <a class="group relative w-full flex items-center gap-1 py-1 px-2.5 relative  rounded-lg  before:bg-primary
                                 text-primary hover:bg-sidebar-nav-active/70 focus:bg-sidebar-nav-active/70 " href="#">
                                    <span class="-ms-[5px] flex shrink-0 justify-center items-center size-6">
                                        <svg class="text-theme-secondary w-6 h-6 inline-flex" width="40" height="40"
                                            viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M7 20C7 12.8203 12.8203 7 20 7C27.1797 7 33 12.8203 33 20C33 27.1797 27.1797 33 20 33C12.8203 33 7 27.1797 7 20ZM24.7071 15.2929C24.9626 15.5484 25.0604 15.9217 24.963 16.2696L23.213 22.5196C23.1188 22.856 22.856 23.1188 22.5196 23.213L16.2696 24.963C15.9217 25.0604 15.5484 24.9626 15.2929 24.7071C15.0374 24.4516 14.9396 24.0783 15.037 23.7304L16.787 17.4804C16.8812 17.144 17.144 16.8812 17.4804 16.787L23.7304 15.037C24.0783 14.9396 24.4516 15.0374 24.7071 15.2929Z"
                                                fill="currentColor" />
                                        </svg>
                                    </span>
                                    <span
                                        class="truncate hs-overlay-minified:opacity-0 transition-opacity duration-300">Discover</span>
                                </a>
                            </li>
                            <li>
                                <a class="group relative w-full flex items-center gap-1 py-1 px-2.5 relative  rounded-lg  before:bg-primary
                                 text-primary hover:bg-sidebar-nav-active/70 focus:bg-sidebar-nav-active/70 " href="#">
                                    <span class="-ms-[5px] flex shrink-0 justify-center items-center size-6">
                                        <svg class="text-theme-secondary w-6 h-6 inline-flex" width="40" height="40"
                                            viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M24 9.01477V12C24 13.1046 24.8954 14 26 14H28.9852C28.9313 13.559 28.7316 13.1459 28.4142 12.8284L25.1716 9.58579C24.8541 9.26836 24.441 9.06866 24 9.01477ZM9 14C9 10.134 12.134 7 16 7H23.7574C24.8182 7 25.8356 7.42143 26.5858 8.17157L29.8284 11.4142C30.5786 12.1644 31 13.1818 31 14.2426V26C31 29.866 27.866 33 24 33H16C12.134 33 9 29.866 9 26V14ZM14 21C13.4477 21 13 21.4477 13 22C13 22.5523 13.4477 23 14 23H25.5C26.0523 23 26.5 22.5523 26.5 22C26.5 21.4477 26.0523 21 25.5 21H14ZM13 18C13 17.4477 13.4477 17 14 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H14C13.4477 19 13 18.5523 13 18Z"
                                                fill="currentColor" />
                                        </svg>
                                    </span>
                                    <span
                                        class="truncate hs-overlay-minified:opacity-0 transition-opacity duration-300">Auditing</span>
                                </a>
                            </li>



                            <li>
                                <a class="group relative w-full flex items-center gap-1 py-1 px-2.5 relative  rounded-lg  before:bg-primary
                                 text-primary hover:bg-sidebar-nav-active/70 focus:bg-sidebar-nav-active/70 " href="#">
                                    <span class="-ms-[5px] flex shrink-0 justify-center items-center size-6">
                                        <svg class="text-theme-secondary w-6 h-6 inline-flex" width="40" height="40"
                                            viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M20.8082 7.01295C20.6031 6.99568 20.3968 6.99568 20.1917 7.01295C19.1744 7.09855 18.4064 7.69122 17.723 8.45798C17.0599 9.20209 16.3417 10.2682 15.4618 11.5744L15.4195 11.6372C14.8904 12.4226 14.7404 12.6243 14.5561 12.767C14.5295 12.7875 14.5024 12.8073 14.4747 12.8262C14.2822 12.9575 14.0445 13.0379 13.1347 13.2989L13.0618 13.3198C11.549 13.7538 10.3141 14.1081 9.40205 14.5095C8.46201 14.9232 7.66191 15.4713 7.26653 16.4125C7.18679 16.6024 7.12312 16.7985 7.07616 16.999C6.84339 17.9928 7.16872 18.9066 7.68614 19.7942C8.1882 20.6554 8.97917 21.6685 9.94833 22.9098L9.99493 22.9695C10.5776 23.7158 10.723 23.921 10.8017 24.1408C10.813 24.1724 10.8234 24.2044 10.8328 24.2367C10.8982 24.4609 10.9011 24.7125 10.8679 25.6591L10.8653 25.7348C10.8101 27.3093 10.7651 28.5942 10.8647 29.5863C10.9672 30.6086 11.2405 31.5394 12.0128 32.2068C12.1686 32.3414 12.3354 32.4627 12.5114 32.5694C13.3846 33.0986 14.3541 33.0711 15.3575 32.8528C16.3311 32.6409 17.5381 32.201 19.0169 31.662L19.0882 31.636C19.9775 31.3119 20.217 31.2371 20.4497 31.2301C20.4832 31.2291 20.5167 31.2291 20.5502 31.2301C20.7829 31.2371 21.0224 31.3119 21.9117 31.636L21.983 31.662C23.4618 32.201 24.6688 32.6409 25.6424 32.8528C26.6458 33.0711 27.6153 33.0986 28.4885 32.5694C28.6645 32.4627 28.8313 32.3414 28.9871 32.2068C29.7594 31.5394 30.0326 30.6086 30.1352 29.5863C30.2348 28.5942 30.1897 27.3093 30.1346 25.7348L30.1319 25.6591C30.0988 24.7125 30.1017 24.4609 30.1671 24.2367C30.1765 24.2044 30.1869 24.1724 30.1982 24.1408C30.2769 23.921 30.4223 23.7158 31.005 22.9695L31.0515 22.9098C32.0207 21.6685 32.8117 20.6554 33.3137 19.7942C33.8312 18.9066 34.1565 17.9928 33.9237 16.999C33.8768 16.7985 33.8131 16.6024 33.7334 16.4125C33.338 15.4713 32.5379 14.9232 31.5978 14.5095C30.6858 14.1081 29.4509 13.7538 27.9381 13.3198L27.8652 13.2989C26.9554 13.0379 26.7176 12.9575 26.5252 12.8262C26.4975 12.8073 26.4704 12.7876 26.4438 12.767C26.2595 12.6243 26.1095 12.4226 25.5804 11.6372L25.5381 11.5744C24.6581 10.2682 23.94 9.2021 23.2769 8.45798C22.5935 7.69122 21.8255 7.09855 20.8082 7.01295Z"
                                                fill="currentColor" />
                                        </svg>
                                    </span>
                                    <span
                                        class="truncate hs-overlay-minified:opacity-0 transition-opacity duration-300">
                                        Pinned </span>
                                </a>
                            </li>
                        </ul>
                        <!-- End List -->
                    </div>

                    <!-- Body -->
                    <div
                        class="hs-overlay-minified:opacity-0 transition-opacity duration-300 pb-4 px-2 size-full flex flex-col gap-y-5 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">
                        <div class="flex flex-col">
                            <span class="block ps-2.5 mb-2 text-sm text-neutral-400 ">
                                Drops
                            </span>

                            <!-- List -->
                            <ul class="flex flex-col gap-y-0.5">
                                <li>
                                    <div class="relative group">
                                        <a class="w-full flex items-center gap-x-2 py-1.5 ps-2.5 pe-8 text-[11.5px] text-sidebar-nav-foreground truncate rounded-lg hover:bg-sidebar-nav-active/70 focus:outline-hidden focus:bg-sidebar-nav-focus/70"
                                            href="chat-details.html">
                                            <span class="truncate">Hi Annie</span>
                                        </a>

                                        <div
                                            class="absolute top-1/2 end-0 z-1 -translate-y-1/2 group-hover:opacity-100 opacity-0 transition-opacity duration-300">

                                        </div>
                                    </div>
                                </li>

                            </ul>
                            <!-- End List -->
                        </div>
                    </div>
                    <!-- End Body -->
                </div>
            </div>
            <!-- End Sidebar -->
            <!-- ========== END MAIN SIDEBAR ========== -->

            <!-- ========== MAIN CONTENT ========== -->
            <main class="md:ps-65 md:hs-overlay-minified:ps-13 transition-all duration-300 pb-4 h-screen flex flex-col">

                <div
                    class="h-full flex flex-col justify-between sm:justify-center max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">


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
                                                <div class="inline-block bg-layer rounded-box p-4 py-3 shadow-2xs">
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

                                                <span
                                                    class="mt-1.5 ms-auto flex items-center gap-x-1 text-xs text-theme-tertiary ">
                                                    <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg"
                                                        width="24" height="24" viewBox="0 0 24 24" fill="none"
                                                        stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                                        stroke-linejoin="round">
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



                    <div
                        class=" rounded-xl bg-layout  sticky bottom-20 z-10  border-layer-line pt-2 pb-3 sm:pt-0 sm:pb-2">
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
                                                    class=" w-6 h-6 inline-flex" width="40" height="40"
                                                    viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                                        fill="currentColor" />
                                                </svg>
                                            </button>

                                            <!-- <dropdownDropFunds /> -->
                                            <template v-if="dropping">
                                                <dropdownTokensInlineChat v-if="tokens.length > 0"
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
                                            </template>


                                            <button variant="outline"
                                                class=" mr-1 h-[30px] border-theme-layout hover:shadow  text-theme-primary font-semibold px-1 py-1 text-[12px] font-medium rounded-lg transition-all duration-200">
                                                <!-- text-[#db2777] -->
                                                <svg class="shrink-0 w-5 h-5 " xmlns="http://www.w3.org/2000/svg"
                                                    fill="none" viewBox="0 0 24 24" stroke-width="2"
                                                    stroke="currentColor">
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
                                                <svg class="shrink-0 w-5 h-5 " width="18" height="26"
                                                    viewBox="0 0 18 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M1.92075 13.5692C1.70495 13.0609 1.11788 12.8237 0.609505 13.0395C0.10113 13.2553 -0.136043 13.8424 0.0797645 14.3508L1.92075 13.5692ZM17.9208 14.3508C18.1366 13.8424 17.8994 13.2553 17.391 13.0395C16.8826 12.8237 16.2956 13.0609 16.0798 13.5692L17.9208 14.3508ZM8.00026 25C8.00026 25.5523 8.44797 26 9.00026 26C9.55254 26 10.0003 25.5523 10.0003 25H8.00026ZM12.823 5.8V10.6H14.823V5.8H12.823ZM5.17755 10.6V5.8H3.17755V10.6H5.17755ZM9.00026 14.4C6.88458 14.4 5.17755 12.6942 5.17755 10.6H3.17755C3.17755 13.8077 5.78892 16.4 9.00026 16.4V14.4ZM12.823 10.6C12.823 12.6942 11.1159 14.4 9.00026 14.4V16.4C12.2116 16.4 14.823 13.8077 14.823 10.6H12.823ZM9.00026 2C11.1159 2 12.823 3.70576 12.823 5.8H14.823C14.823 2.5923 12.2116 0 9.00026 0V2ZM9.00026 0C5.78892 0 3.17755 2.5923 3.17755 5.8H5.17755C5.17755 3.70576 6.88458 2 9.00026 2V0ZM9.00026 18.24C5.81651 18.24 3.08575 16.3136 1.92075 13.5692L0.0797645 14.3508C1.54896 17.8117 4.99016 20.24 9.00026 20.24V18.24ZM16.0798 13.5692C14.9148 16.3136 12.184 18.24 9.00026 18.24V20.24C13.0104 20.24 16.4516 17.8117 17.9208 14.3508L16.0798 13.5692ZM8.00026 19.24V25H10.0003V19.24H8.00026Z"
                                                        fill="currentColor" />
                                                </svg>
                                            </button>
                                            <!-- End Mic Button -->

                                            <!-- Send Button -->
                                            <button type="button"
                                                class="inline-flex shrink-0 justify-center items-center size-8 rounded-box bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:z-10 focus:outline-hidden focus:bg-primary-focus">
                                                <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg"
                                                    fill="none" viewBox="0 0 24 24" stroke-width="3.5"
                                                    stroke="currentColor">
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
            </main>

        </body>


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