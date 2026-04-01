<template>
    <div class="  relative ">
        <div class="   items-center  flex flex-1 flex-col gap-4 overflow-y-auto p-0 pt-0">
            <div class=" justify-center items-center w-full max-w-full flex flex-col z-10">
                <span class="  lg:gap-x-0 py-0 lg:flex-row flex-col  flex w-full lg:overflow-y-hidden lg:h-screen ">
                    <span
                        class="  bg-theme-tertiary border-theme-layout left-10 hidden lg:block px-1.5 h-full lg:self-stretch lg:w-[300px] min-h-0 grid grid-rows-[auto_1fr_auto] ">
                        <!-- <agentGrowthChart /> -->
                        <!-- border     bg-tokens  -->
                        <div class=" mt-2 flex flex-col text-ui-neutral-300  my-2  lg:p-0   w-full  ">
                            <button @click="createLocalAgent" class=" flex justify-start items-center gap-x-1 w-full   h-[30px] border-theme-layout
                           font-semibold  
                                  px-2 py-1 text-[12px] font-medium rounded transition-all duration-200">
                                <svg class=" text-ui-neutral-400 w-6 h-6 inline-flex" width="40" height="40"
                                    viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M17.7816 19.27L16.7817 19.2837V19.2837L17.7816 19.27ZM17.8015 20.7243L18.8014 20.7106V20.7106L17.8015 20.7243ZM19.2757 22.1985L19.2894 21.1986H19.2894L19.2757 22.1985ZM20.73 22.2184L20.7163 23.2183H20.7163L20.73 22.2184ZM26.2773 9.4948L26.9844 10.2019L26.9844 10.2019L26.2773 9.4948ZM25.9916 9.78045L25.2845 9.07333L25.2845 9.07335L25.9916 9.78045ZM18.657 17.1151L19.3641 17.8222V17.8222L18.657 17.1151ZM22.8849 21.343L22.1778 20.6359V20.6359L22.8849 21.343ZM30.5052 13.7227L31.2123 14.4298L31.2123 14.4298L30.5052 13.7227ZM30.5052 9.4948L29.7981 10.2019L30.5052 9.4948ZM21.9441 22.1173L22.3205 23.0437L22.3205 23.0437L21.9441 22.1173ZM18.0303 21.9697L17.3232 22.6768V22.6768L18.0303 21.9697ZM13.9294 31.7274L13.6706 32.6933V32.6933L13.9294 31.7274ZM8.27259 26.0706L9.23852 25.8117V25.8117L8.27259 26.0706ZM30.3333 21.3333C30.3333 20.781 29.8856 20.3333 29.3333 20.3333C28.781 20.3333 28.3333 20.781 28.3333 21.3333H30.3333ZM29.0607 26.0706L30.0267 26.3294V26.3294L29.0607 26.0706ZM23.4039 31.7274L23.6627 32.6933H23.6627L23.4039 31.7274ZM18.6667 11.6667C19.219 11.6667 19.6667 11.219 19.6667 10.6667C19.6667 10.1144 19.219 9.66667 18.6667 9.66667V11.6667ZM13.9294 10.9393L14.1883 11.9052L13.9294 10.9393ZM8.27259 16.5961L9.23852 16.8549L8.27259 16.5961ZM16.7817 19.2837L16.8016 20.738L18.8014 20.7106L18.7815 19.2563L16.7817 19.2837ZM19.262 23.1984L20.7163 23.2183L20.7437 21.2185L19.2894 21.1986L19.262 23.1984ZM25.5702 8.78768L25.2845 9.07333L26.6987 10.4876L26.9844 10.2019L25.5702 8.78768ZM25.2845 9.07335L17.9498 16.408L19.3641 17.8222L26.6987 10.4876L25.2845 9.07335ZM23.592 22.0501L30.9266 14.7155L29.5124 13.3013L22.1778 20.6359L23.592 22.0501ZM30.9266 14.7155L31.2123 14.4298L29.7981 13.0156L29.5124 13.3013L30.9266 14.7155ZM25.2845 10.4876L29.5124 14.7155L30.9266 13.3013L26.6987 9.07335L25.2845 10.4876ZM29.7981 10.2019C30.3164 10.7202 30.6324 11.0392 30.8313 11.2999C31.0125 11.5374 31 11.6057 31 11.6088H33C33 10.9926 32.7383 10.5022 32.4213 10.0867C32.1219 9.6943 31.6906 9.26597 31.2123 8.78769L29.7981 10.2019ZM31.2123 14.4298C31.6906 13.9516 32.1219 13.5232 32.4213 13.1308C32.7383 12.7153 33 12.2249 33 11.6088H31C31 11.6118 31.0125 11.6801 30.8313 11.9176C30.6324 12.1783 30.3164 12.4974 29.7981 13.0156L31.2123 14.4298ZM20.7163 23.2183C21.2555 23.2257 21.8088 23.2516 22.3205 23.0437L21.5678 21.1908C21.5186 21.2108 21.4494 21.2282 20.7437 21.2185L20.7163 23.2183ZM22.1778 20.6359C21.6786 21.1351 21.617 21.1708 21.5678 21.1908L22.3205 23.0437C22.8321 22.8359 23.2107 22.4315 23.592 22.0501L22.1778 20.6359ZM16.8016 20.738C16.8059 21.0537 16.8085 21.3899 16.8496 21.6695C16.8949 21.9779 17.0038 22.3574 17.3232 22.6768L18.7374 21.2626C18.8421 21.3673 18.8414 21.4677 18.8283 21.3788C18.8213 21.3309 18.8149 21.2575 18.8103 21.1399C18.8058 21.0228 18.8038 20.8861 18.8014 20.7106L16.8016 20.738ZM19.2894 21.1986C19.1139 21.1962 18.9772 21.1942 18.8601 21.1897C18.7425 21.1851 18.6691 21.1787 18.6212 21.1717C18.5323 21.1586 18.6327 21.1579 18.7374 21.2626L17.3232 22.6768C17.6426 22.9962 18.0221 23.1051 18.3305 23.1504C18.6102 23.1915 18.9463 23.194 19.262 23.1984L19.2894 21.1986ZM18.7815 19.2563C18.7718 18.5505 18.7892 18.4814 18.8092 18.4322L16.9562 17.6795C16.7484 18.1912 16.7743 18.7446 16.7817 19.2837L18.7815 19.2563ZM17.9498 16.408C17.5685 16.7894 17.1641 17.1679 16.9562 17.6795L18.8092 18.4322C18.8292 18.3831 18.865 18.3213 19.3641 17.8222L17.9498 16.408ZM31.2123 8.78769C30.734 8.30941 30.3057 7.87807 29.9133 7.57868C29.4978 7.26168 29.0074 7 28.3912 7V9C28.3943 9 28.4626 8.98746 28.7001 9.16872C28.9608 9.36759 29.2798 9.68365 29.7981 10.2019L31.2123 8.78769ZM26.9844 10.2019C27.5026 9.68365 27.8217 9.36759 28.0824 9.16872C28.3199 8.98746 28.3882 9 28.3912 9V7C27.7751 7 27.2847 7.26168 26.8692 7.57868C26.4768 7.87807 26.0485 8.30941 25.5702 8.78769L26.9844 10.2019ZM18.6667 31C16.1224 31 15.0464 30.9914 14.1883 30.7615L13.6706 32.6933C14.8472 33.0086 16.2511 33 18.6667 33V31ZM7 21.3333C7 23.7489 6.99141 25.1528 7.30667 26.3294L9.23852 25.8117C9.00859 24.9536 9 23.8776 9 21.3333H7ZM14.1883 30.7615C11.7726 30.1142 9.88579 28.2274 9.23852 25.8117L7.30667 26.3294C8.13887 29.4352 10.5648 31.8611 13.6706 32.6933L14.1883 30.7615ZM28.3333 21.3333C28.3333 23.8776 28.3247 24.9536 28.0948 25.8117L30.0267 26.3294C30.3419 25.1528 30.3333 23.7489 30.3333 21.3333H28.3333ZM18.6667 33C21.0822 33 22.4861 33.0086 23.6627 32.6933L23.1451 30.7615C22.287 30.9914 21.211 31 18.6667 31V33ZM28.0948 25.8117C27.4475 28.2274 25.5607 30.1142 23.1451 30.7615L23.6627 32.6933C26.7685 31.8611 29.1945 29.4352 30.0267 26.3294L28.0948 25.8117ZM18.6667 9.66667C16.2511 9.66667 14.8472 9.65808 13.6706 9.97333L14.1883 11.9052C15.0464 11.6753 16.1224 11.6667 18.6667 11.6667V9.66667ZM9 21.3333C9 18.789 9.00859 17.713 9.23852 16.8549L7.30667 16.3373C6.99141 17.5138 7 18.9178 7 21.3333H9ZM13.6706 9.97333C10.5648 10.8055 8.13887 13.2315 7.30667 16.3373L9.23852 16.8549C9.88579 14.4393 11.7726 12.5525 14.1883 11.9052L13.6706 9.97333Z"
                                        fill="currentColor" />
                                </svg>
                                <span class=" font-normal text-[11px] ">New Agent</span>
                            </button>
                            <button v-if="expandedAgent" @click="createConversation"
                                class=" mt-1 flex justify-start items-center gap-x-1 w-full h-[30px] border-theme-layout font-semibold px-2 py-1 text-[12px] font-medium rounded transition-all duration-200">
                                <svg class=" text-ui-neutral-400 w-5 h-5 inline-flex" viewBox="0 0 24 24"
                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8"
                                        stroke-linecap="round" />
                                </svg>
                                <span class=" font-normal text-[11px] ">New Conversation</span>
                            </button>
                            <!-- <button @click="" class=" flex justify-start items-center gap-x-1 w-full   h-[30px] border-theme-layout
                                  bg-tokens  font-semibold  
                                  px-1 py-1 text-[12px] font-medium rounded transition-all duration-200">
                                <svg class=" w-4 h-4 inline-flex" xmlns="http://www.w3.org/2000/svg" fill="none"
                                    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                </svg>
                                <span class=" font-normal text-[11px] ">Agents</span>
                            </button> -->
                        </div>
                        <div class="min-h-0 overflow-y-auto">
                            <AgentFileTree class=" flex-1" :files="agentFileNodes"
                                :active-conversation-id="expandedConversationId"
                                @toggle="handleAgentToggle" @select="handleConversationSelect"
                                @create-conversation="handleCreateConversation"
                                @child-action="handleConversationAction" />
                        </div>
                        <div class="px-1.5 mt-2 pt-2 border-theme-layout flex items-center justify-between">
                            <div class="text-[10px] text-ui-neutral-400 font-mono">USER</div>
                            <DropdownMenu>
                                <DropdownMenuTrigger as-child>
                                    <button
                                        class="h-[26px] px-2 inline-flex items-center gap-1 rounded-md border border-theme-layout bg-theme-secondary text-ui-neutral-300 hover:bg-theme-hover cursor-pointer text-[10px]">
                                        Profile
                                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.6"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end"
                                    class="bg-theme-secondary w-[180px] py-2 lg:rounded-box">
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                            Profile management
                                        </DropdownMenuItem>
                                        <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                            Account settings
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                            Logout
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                           
                        <!-- <div class=" mt-2 flex flex-col text-ui-neutral-300  my-2  lg:p-0   w-full  ">
                            <agentCurveSnapshotDynamic />
                        </div> -->

                    </span>
                    <span class="   min-h-full flex lg:w-6/6 w-full ">
                        <!-- <agentCreateWorkfow /> -->
                        <!---- agent creation workflow -->
                        <div
                            class=" flex-col  pb-6    pt-0   overflow-hidden -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0 ">
                            <!-- animated-gradient-path  overflow-y-scroll h-[860px] -->
                            <div
                                class="  lg:border-l overflow-hidden h-screen lg:p-0   w-full  lg:pr-1 lg:pl-0  pb-10 ">
                                <agentCreateWorkfow v-if="expandedAgent"
                                    :messages="expandedConversationMessages"
                                    :agent-id="expandedAgentId"
                                    @send="handleConversationSend"
                                    @edit="handleConversationEdit"
                                    @open-mobile-nav="isMobileNavOpen = true" />
                                <agentCreateWorkfow v-else @open-mobile-nav="isMobileNavOpen = true" />
                            </div>
                        </div>
                    </span>

                </span>
            </div>

        </div>

        <div class="lg:hidden">
            <div class="fixed inset-0 z-40" :class="isMobileNavOpen ? 'pointer-events-auto' : 'pointer-events-none'">
                <div class="absolute inset-0 bg-black/40 transition-opacity duration-200"
                    :class="isMobileNavOpen ? 'opacity-100' : 'opacity-0'" @click="closeMobileNav"></div>
                <div class=" py-3 absolute left-0 top-0 h-full w-[360px] bg-theme-secondary border-r border-theme-lux transition-transform duration-200"
                    :class="isMobileNavOpen ? 'translate-x-0' : '-translate-x-full'">
                    <!-- <div class="flex items-center justify-between px-3 py-2">
                        <span class="text-[11px] text-ui-neutral-400">Navigation</span>
                        <button @click="closeMobileNav"
                            class="text-[11px] text-ui-neutral-400 hover:text-ui-neutral-200">Close</button>
                    </div> -->
                    <div class="px-2 pb-2">
                        <div class="mt-1 flex flex-col text-ui-neutral-300 my-2 w-full">
                            <button @click="createLocalAgent"
                                class="flex justify-start items-center gap-x-1 w-full h-[34px] border-theme-layout border bg-tokens bg-tokens font-semibold px-2 py-1.5 text-[12px] font-medium rounded-lg transition-all duration-200">
                                <svg class="text-ui-neutral-400 w-6 h-6 inline-flex" width="40" height="40"
                                    viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M17.7816 19.27L16.7817 19.2837V19.2837L17.7816 19.27ZM17.8015 20.7243L18.8014 20.7106V20.7106L17.8015 20.7243ZM19.2757 22.1985L19.2894 21.1986H19.2894L19.2757 22.1985ZM20.73 22.2184L20.7163 23.2183H20.7163L20.73 22.2184ZM26.2773 9.4948L26.9844 10.2019L26.9844 10.2019L26.2773 9.4948ZM25.9916 9.78045L25.2845 9.07333L25.2845 9.07335L25.9916 9.78045ZM18.657 17.1151L19.3641 17.8222V17.8222L18.657 17.1151ZM22.8849 21.343L22.1778 20.6359V20.6359L22.8849 21.343ZM30.5052 13.7227L31.2123 14.4298L31.2123 14.4298L30.5052 13.7227ZM30.5052 9.4948L29.7981 10.2019L30.5052 9.4948ZM21.9441 22.1173L22.3205 23.0437L22.3205 23.0437L21.9441 22.1173ZM18.0303 21.9697L17.3232 22.6768V22.6768L18.0303 21.9697ZM13.9294 31.7274L13.6706 32.6933V32.6933L13.9294 31.7274ZM8.27259 26.0706L9.23852 25.8117V25.8117L8.27259 26.0706ZM30.3333 21.3333C30.3333 20.781 29.8856 20.3333 29.3333 20.3333C28.781 20.3333 28.3333 20.781 28.3333 21.3333H30.3333ZM29.0607 26.0706L30.0267 26.3294V26.3294L29.0607 26.0706ZM23.4039 31.7274L23.6627 32.6933H23.6627L23.4039 31.7274ZM18.6667 11.6667C19.219 11.6667 19.6667 11.219 19.6667 10.6667C19.6667 10.1144 19.219 9.66667 18.6667 9.66667V11.6667ZM13.9294 10.9393L14.1883 11.9052L13.9294 10.9393ZM8.27259 16.5961L9.23852 16.8549L8.27259 16.5961ZM16.7817 19.2837L16.8016 20.738L18.8014 20.7106L18.7815 19.2563L16.7817 19.2837ZM19.262 23.1984L20.7163 23.2183L20.7437 21.2185L19.2894 21.1986L19.262 23.1984ZM25.5702 8.78768L25.2845 9.07333L26.6987 10.4876L26.9844 10.2019L25.5702 8.78768ZM25.2845 9.07335L17.9498 16.408L19.3641 17.8222L26.6987 10.4876L25.2845 9.07335ZM23.592 22.0501L30.9266 14.7155L29.5124 13.3013L22.1778 20.6359L23.592 22.0501ZM30.9266 14.7155L31.2123 14.4298L29.7981 13.0156L29.5124 13.3013L30.9266 14.7155ZM25.2845 10.4876L29.5124 14.7155L30.9266 13.3013L26.6987 9.07335L25.2845 10.4876ZM29.7981 10.2019C30.3164 10.7202 30.6324 11.0392 30.8313 11.2999C31.0125 11.5374 31 11.6057 31 11.6088H33C33 10.9926 32.7383 10.5022 32.4213 10.0867C32.1219 9.6943 31.6906 9.26597 31.2123 8.78769L29.7981 10.2019ZM31.2123 14.4298C31.6906 13.9516 32.1219 13.5232 32.4213 13.1308C32.7383 12.7153 33 12.2249 33 11.6088H31C31 11.6118 31.0125 11.6801 30.8313 11.9176C30.6324 12.1783 30.3164 12.4974 29.7981 13.0156L31.2123 14.4298ZM20.7163 23.2183C21.2555 23.2257 21.8088 23.2516 22.3205 23.0437L21.5678 21.1908C21.5186 21.2108 21.4494 21.2282 20.7437 21.2185L20.7163 23.2183ZM22.1778 20.6359C21.6786 21.1351 21.617 21.1708 21.5678 21.1908L22.3205 23.0437C22.8321 22.8359 23.2107 22.4315 23.592 22.0501L22.1778 20.6359ZM16.8016 20.738C16.8059 21.0537 16.8085 21.3899 16.8496 21.6695C16.8949 21.9779 17.0038 22.3574 17.3232 22.6768L18.7374 21.2626C18.8421 21.3673 18.8414 21.4677 18.8283 21.3788C18.8213 21.3309 18.8149 21.2575 18.8103 21.1399C18.8058 21.0228 18.8038 20.8861 18.8014 20.7106L16.8016 20.738ZM19.2894 21.1986C19.1139 21.1962 18.9772 21.1942 18.8601 21.1897C18.7425 21.1851 18.6691 21.1787 18.6212 21.1717C18.5323 21.1586 18.6327 21.1579 18.7374 21.2626L17.3232 22.6768C17.6426 22.9962 18.0221 23.1051 18.3305 23.1504C18.6102 23.1915 18.9463 23.194 19.262 23.1984L19.2894 21.1986ZM18.7815 19.2563C18.7718 18.5505 18.7892 18.4814 18.8092 18.4322L16.9562 17.6795C16.7484 18.1912 16.7743 18.7446 16.7817 19.2837L18.7815 19.2563ZM17.9498 16.408C17.5685 16.7894 17.1641 17.1679 16.9562 17.6795L18.8092 18.4322C18.8292 18.3831 18.865 18.3213 19.3641 17.8222L17.9498 16.408ZM31.2123 8.78769C30.734 8.30941 30.3057 7.87807 29.9133 7.57868C29.4978 7.26168 29.0074 7 28.3912 7V9C28.3943 9 28.4626 8.98746 28.7001 9.16872C28.9608 9.36759 29.2798 9.68365 29.7981 10.2019L31.2123 8.78769ZM26.9844 10.2019C27.5026 9.68365 27.8217 9.36759 28.0824 9.16872C28.3199 8.98746 28.3882 9 28.3912 9V7C27.7751 7 27.2847 7.26168 26.8692 7.57868C26.4768 7.87807 26.0485 8.30941 25.5702 8.78769L26.9844 10.2019ZM18.6667 31C16.1224 31 15.0464 30.9914 14.1883 30.7615L13.6706 32.6933C14.8472 33.0086 16.2511 33 18.6667 33V31ZM7 21.3333C7 23.7489 6.99141 25.1528 7.30667 26.3294L9.23852 25.8117C9.00859 24.9536 9 23.8776 9 21.3333H7ZM14.1883 30.7615C11.7726 30.1142 9.88579 28.2274 9.23852 25.8117L7.30667 26.3294C8.13887 29.4352 10.5648 31.8611 13.6706 32.6933L14.1883 30.7615ZM28.3333 21.3333C28.3333 23.8776 28.3247 24.9536 28.0948 25.8117L30.0267 26.3294C30.3419 25.1528 30.3333 23.7489 30.3333 21.3333H28.3333ZM18.6667 33C21.0822 33 22.4861 33.0086 23.6627 32.6933L23.1451 30.7615C22.287 30.9914 21.211 31 18.6667 31V33ZM28.0948 25.8117C27.4475 28.2274 25.5607 30.1142 23.1451 30.7615L23.6627 32.6933C26.7685 31.8611 29.1945 29.4352 30.0267 26.3294L28.0948 25.8117ZM18.6667 9.66667C16.2511 9.66667 14.8472 9.65808 13.6706 9.97333L14.1883 11.9052C15.0464 11.6753 16.1224 11.6667 18.6667 11.6667V9.66667ZM9 21.3333C9 18.789 9.00859 17.713 9.23852 16.8549L7.30667 16.3373C6.99141 17.5138 7 18.9178 7 21.3333H9ZM13.6706 9.97333C10.5648 10.8055 8.13887 13.2315 7.30667 16.3373L9.23852 16.8549C9.88579 14.4393 11.7726 12.5525 14.1883 11.9052L13.6706 9.97333Z"
                                        fill="currentColor" />
                                </svg>

                                <span class=" font-normal text-[11px] ">New Agent</span>
                            </button>
                            <button v-if="expandedAgent" @click="createConversation"
                                class="mt-1 flex justify-start items-center gap-x-1 w-full h-[34px] border-theme-layout border bg-tokens bg-tokens font-semibold px-2 py-1.5 text-[12px] font-medium rounded-lg transition-all duration-200">
                                <svg class=" text-ui-neutral-400 w-5 h-5 inline-flex" viewBox="0 0 24 24"
                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8"
                                        stroke-linecap="round" />
                                </svg>
                                <span class=" font-normal text-[11px] ">New Conversation</span>
                            </button>
                        </div>
                        <div class="min-h-0 overflow-y-auto">
                            <AgentFileTree class=" mt-4 flex-1" :files="agentFileNodes"
                                :active-conversation-id="expandedConversationId"
                                @toggle="handleAgentToggle"
                                @select="handleConversationSelect" @create-conversation="handleCreateConversation"
                                @child-action="handleConversationAction" />
                        </div>
                        <div class="mt-2 pt-2 border-t border-theme-layout flex items-center justify-between">
                            <div class="text-[10px] text-ui-neutral-400 font-mono">USER</div>
                            <DropdownMenu>
                                <DropdownMenuTrigger as-child>
                                    <button
                                        class="h-[26px] px-2 inline-flex items-center gap-1 rounded-md border border-theme-layout bg-theme-secondary text-ui-neutral-300 hover:bg-theme-hover cursor-pointer text-[10px]">
                                        Profile
                                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.6"
                                                stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end"
                                    class="bg-theme-secondary w-[180px] py-2 lg:rounded-box">
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                            Profile management
                                        </DropdownMenuItem>
                                        <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                            Account settings
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                                            Logout
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import agentCurveSnapshotDynamic from "./agent.curve.snapshot.dynamic.vue";
import agentCurveSnapshot from "./agent.curve.snapshot.vue";
import appLogo from "./app.logo.vue";
import dropdownAgentsInlineSquare from "../micros/dropdown.agents.inline.square.vue";
import agentCreateChat from "./agent.create.chat.vue";
import chat from "./chat.vue";
import agentGrowthChart from "../agent.intent.tools/agent.growth.chart.vue";
import agentCreateWorkfow from "./agent.create.workfow.vue";
import AgentFileTree from "../llm-components/AgentFileTree.vue";
import ConversationList from "../llm-components/ConversationList.vue";
import agentSidebarSelect from "./agent.sidebar.select.vue";
import { ref } from "vue"
import { Connection } from "@solana/web3.js";
import agentic_vault_sdk from "@lutria/agentic-vault-sdk";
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
import { vaultStore } from "@/stores/vaults.js";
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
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
        },
        agentsList: {
            immediate: true,
            handler(list) {
                if (this.expandedAgentId) {
                    const match = list.find((agent) => (agent.agentId || agent.id) === this.expandedAgentId)
                    if (!match) {
                        this.expandedAgentId = null
                        this.expandedConversationId = null
                        this.selectedAgent = null
                        this.selectedAgentId = null
                    } else {
                        this.selectedAgent = match
                        this.selectedAgentId = match.agentId || match.id || null
                        if (match.conversations && match.conversations.length) {
                            const exists = match.conversations.find((c) => c.id === this.expandedConversationId)
                            if (!exists) this.expandedConversationId = match.conversations[0].id
                        } else {
                            this.expandedConversationId = null
                        }
                    }
                }
            }
        },
        localAgents: {
            handler() {
                this.persistLocalAgents()
            },
            deep: true
        }
    },
    components: {
        agentCurveSnapshotDynamic,
        appLogo,
        dropdownAgentsInlineSquare,
        agentCreateChat,
        agentGrowthChart,
        agentCreateWorkfow,
        AgentFileTree,
        ConversationList,
        agentSidebarSelect,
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
        DrawerTrigger,
        DropdownMenu,
        DropdownMenuContent,
        DropdownMenuGroup,
        DropdownMenuItem,
        DropdownMenuSeparator,
        DropdownMenuTrigger
    },

    mounted() {
        this.loadLocalAgents()
        this.loadLocalConversations()
        this.loadOnchainAgents()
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
            isMobileNavOpen: false,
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
            vaultStateStore: vaultStore(),
            dropdownStates: {
                createVaultLayout: false,
                shareProfile: false,
            },
            parentObject: {
                dropdownComponent: false
            },
            selectedAgent: null,
            selectedAgentId: null,
            expandedAgentId: null,
            expandedConversationId: null,
            localAgents: [],
            localAgentKey: "lutria.agents.v1",
            localAgentConversations: {},
            localConversationsKey: "lutria.agent.conversations.v1",
            onchainAgents: [],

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
        normalizedVaultAgents() {
            const baseAgents = this.onchainAgents && this.onchainAgents.length > 0
                ? this.onchainAgents
                : (this.vaults && this.vaults.length > 0
                    ? this.vaults
                    : (this.vaultStateStore?.vaults || []))
            return baseAgents.map((agent, index) => {
                const agentId = agent.agentId || agent.id || `base-${index}`
                return {
                    ...agent,
                    agentId,
                    conversations: this.normalizeConversations(agent, agentId)
                }
            })
        },
        agentsList() {
            const normalizedLocalAgents = this.localAgents.map((agent, index) => {
                const agentId = agent.agentId || agent.id || `local-${index}`
                return {
                    ...agent,
                    agentId,
                    conversations: this.normalizeConversations(agent, agentId)
                }
            })
            return [...this.normalizedVaultAgents, ...normalizedLocalAgents];
        },
        agentFileNodes() {
            return this.agentsList.map((agent) => ({
                id: agent.agentId || agent.id,
                type: "folder",
                name: agent.name || "Untitled Agent",
                meta: "",
                children: (agent.conversations || []).map((conversation, index) => ({
                    id: conversation.id || `${agent.agentId || agent.id}-c-${index}`,
                    type: "file",
                    name: conversation.title || "New conversation"
                }))
            }))
        },
        expandedAgent() {
            if (!this.expandedAgentId) return null
            return this.agentsList.find((agent) => (agent.agentId || agent.id) === this.expandedAgentId) || null
        },
        expandedConversation() {
            if (!this.expandedAgent || !this.expandedConversationId) return null
            const conversations = this.expandedAgent.conversations || []
            return conversations.find((c) => c.id === this.expandedConversationId) || null
        },
        expandedConversationMessages() {
            return this.expandedConversation?.messages || []
        },
        isExpandedAgentLocal() {
            if (!this.expandedAgent) return false
            const agentId = this.expandedAgent.agentId || this.expandedAgent.id || ""
            return agentId.startsWith("local-")
        },
        duplicateVaultName() {
            if (!this.form.name.trim() || !this.agentsList || this.agentsList.length === 0) {
                return false;
            }

            const trimmedName = this.form.name.trim().toLowerCase();
            return this.agentsList.some(vault =>
                vault.name && vault.name.toLowerCase() === trimmedName
            );
        }
    },

    methods: {
        async loadOnchainAgents() {
            try {
                const rpcUrl =
                    import.meta.env.VITE_SOLANA_RPC ||
                    "https://devnet.helius-rpc.com/?api-key=c4b926d8-f05d-4ef2-be1e-36d57a9f5639";
                const connection = new Connection(rpcUrl, "confirmed");
                const agents = await agentic_vault_sdk.accounts.agent.fetchAgents(connection);
                this.onchainAgents = agents.map((item) => {
                    const account = item.account || {};
                    return {
                        agentId: Number(account.agent_id),
                        id: item.pubkey?.toString?.() || item.pubkey,
                        name: account.agent_name || `Agent ${account.agent_id}`,
                        account
                    };
                });
            } catch (error) {
                console.warn("Failed to load on-chain agents", error);
                this.onchainAgents = [];
            }
        },
        deleteConversation(child, parentId) {
            const conversations = this.getStoredConversations(parentId)
            const nextConversations = conversations.filter((c) => c.id !== child.id)
            this.setStoredConversations(parentId, nextConversations)
            if (this.expandedConversationId === child.id) {
                this.expandedConversationId = nextConversations[0]?.id || null
            }
        },
        duplicateConversation(child, parentId) {
            const conversations = this.getStoredConversations(parentId)
            const source = conversations.find((c) => c.id === child.id)
            if (source) {
                const copy = {
                    ...source,
                    id: `${parentId}-c-${Date.now()}`,
                    title: `${source.title || 'Conversation'} (copy)`
                }
                this.setStoredConversations(parentId, [copy, ...conversations])
            }
        },
        handleConversationAction({ action, child, parentId }) {
            if (action === 'delete') return this.deleteConversation(child, parentId)
            if (action === 'duplicate') return this.duplicateConversation(child, parentId)
            if (action === 'rename') {
                const name = window.prompt('Rename conversation:', child.name || child.title || '')
                if (!name || !name.trim()) return
                const conversations = this.getStoredConversations(parentId)
                const convoIndex = conversations.findIndex((c) => c.id === child.id)
                if (convoIndex >= 0) {
                    const convo = { ...conversations[convoIndex], title: name.trim() }
                    const nextConversations = [...conversations]
                    nextConversations.splice(convoIndex, 1, convo)
                    this.setStoredConversations(parentId, nextConversations)
                }
            }
        },
        normalizeConversations(agent, agentId) {
            const stored = this.localAgentConversations[agentId]
            if (Array.isArray(stored) && stored.length) {
                return stored.map((conv, index) => ({
                    id: conv.id || `${agentId}-c-${index}`,
                    title: conv.title || `Conversation ${index + 1}`,
                    messages: Array.isArray(conv.messages) && conv.messages.length
                        ? conv.messages
                        : this.buildDefaultMessages(agent.name || "Agent")
                }))
            }
            if (Array.isArray(agent.conversations) && agent.conversations.length) {
                return agent.conversations.map((conv, index) => ({
                    id: conv.id || `${agentId}-c-${index}`,
                    title: conv.title || `Conversation ${index + 1}`,
                    messages: Array.isArray(conv.messages) && conv.messages.length
                        ? conv.messages
                        : this.buildDefaultMessages(agent.name || "Agent")
                }))
            }
            if (Array.isArray(agent.messages) && agent.messages.length) {
                return [
                    {
                        id: `${agentId}-c-1`,
                        title: "Conversation 1",
                        messages: agent.messages
                    }
                ]
            }
            return [
                {
                    id: `${agentId}-c-1`,
                    title: "Conversation 1",
                    messages: this.buildDefaultMessages(agent.name || "Agent")
                }
            ]
        },
        loadLocalAgents() {
            try {
                const stored = localStorage.getItem(this.localAgentKey)
                if (!stored) {
                    this.localAgents = []
                    return
                }
                const parsed = JSON.parse(stored)
                this.localAgents = Array.isArray(parsed) ? parsed : []
            } catch (error) {
                console.warn("Failed to load local agents", error)
                this.localAgents = []
            }
        },
        persistLocalAgents() {
            try {
                localStorage.setItem(this.localAgentKey, JSON.stringify(this.localAgents))
            } catch (error) {
                console.warn("Failed to persist local agents", error)
            }
        },
        loadLocalConversations() {
            try {
                const stored = localStorage.getItem(this.localConversationsKey)
                if (!stored) {
                    this.localAgentConversations = {}
                    return
                }
                const parsed = JSON.parse(stored)
                this.localAgentConversations = parsed && typeof parsed === "object" ? parsed : {}
            } catch (error) {
                console.warn("Failed to load local conversations", error)
                this.localAgentConversations = {}
            }
        },
        persistLocalConversations() {
            try {
                localStorage.setItem(this.localConversationsKey, JSON.stringify(this.localAgentConversations))
            } catch (error) {
                console.warn("Failed to persist local conversations", error)
            }
        },
        getStoredConversations(agentId) {
            if (!agentId) return []
            const stored = this.localAgentConversations[agentId]
            if (Array.isArray(stored) && stored.length) return stored
            const name = this.expandedAgent && (this.expandedAgent.name || "Agent")
            return [
                {
                    id: `${agentId}-c-1`,
                    title: "Conversation 1",
                    messages: this.buildDefaultMessages(name || "Agent")
                }
            ]
        },
        setStoredConversations(agentId, conversations) {
            if (!agentId) return
            this.localAgentConversations = {
                ...this.localAgentConversations,
                [agentId]: conversations
            }
            this.persistLocalConversations()
        },
        normalizeAgentPayload(payload) {
            if (!payload) {
                return { main: 'No response from agent.', comment: '', suggestion: '', options: [] }
            }
            if (typeof payload === 'string') {
                return { main: payload, comment: '', suggestion: '', options: [] }
            }
            const main = payload.main || payload.text || ''
            const comment = payload.comment || ''
            const suggestion = payload.suggestion || ''
            const options = Array.isArray(payload.options) ? payload.options : []
            if (main || comment || suggestion || options.length) {
                return { main, comment, suggestion, options }
            }
            const legacy = []
            if (Array.isArray(payload.comments) && payload.comments.length) {
                legacy.push(payload.comments.join(' '))
            }
            if (payload.data && typeof payload.data === 'object') {
                if (typeof payload.data.question === 'string') legacy.push(payload.data.question)
                if (typeof payload.data.greeting === 'string') legacy.push(payload.data.greeting)
            }
            if (!legacy.length) {
                try {
                    return { main: JSON.stringify(payload), comment: '', suggestion: '', options: [] }
                } catch (error) {
                    return { main: 'Received response (unparseable).', comment: '', suggestion: '', options: [] }
                }
            }
            return { main: legacy.join(' '), comment: '', suggestion: '', options: [] }
        },
        buildDefaultMessages(name) {
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            return [
                {
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time,
                    context: 'intro',
                    type: 'text',
                    text: `${name} is ready. Ask me to plan a strategy or review markets.`
                }
            ]
        },
        createLocalAgent() {
            const name = window.prompt("Name your new agent:")
            if (!name || !name.trim()) return
            const trimmed = name.trim()
            const agentId = `local-${Date.now()}`
            const newAgent = {
                agentId,
                id: agentId,
                name: trimmed,
                status: "active",
                createdAt: Date.now(),
                conversations: [
                    {
                        id: `${agentId}-c-1`,
                        title: "Conversation 1",
                        messages: this.buildDefaultMessages(trimmed)
                    }
                ]
            }
            this.localAgents = [newAgent, ...this.localAgents]
            this.persistLocalAgents()
            this.setStoredConversations(agentId, newAgent.conversations)
            this.expandedAgentId = agentId
            this.selectedAgent = newAgent
            this.selectedAgentId = agentId
            this.expandedConversationId = newAgent.conversations[0].id
        },
        handleAgentToggle({ node, isOpen }) {
            if (isOpen) {
                this.selectedAgent = this.agentsList.find((agent) => (agent.agentId || agent.id) === node.id) || null
                this.selectedAgentId = node.id
            } else {
                if (this.selectedAgentId === node.id) {
                    this.selectedAgent = null
                    this.selectedAgentId = null
                }
            }
        },
        handleConversationSelect({ child, parentId }) {
            if (this.expandedAgentId !== parentId) {
                this.expandedAgentId = parentId
            }
            this.expandedConversationId = child.id
        },
        handleCreateConversation({ agentId }) {
            this.expandedAgentId = agentId
            this.createConversation(agentId)
        },
        createConversation(agentIdOverride) {
            const agentId = agentIdOverride || (this.expandedAgent && (this.expandedAgent.agentId || this.expandedAgent.id))
            if (!agentId) return
            const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            const title = `Untitled • ${timeLabel}`
            const newConversation = {
                id: `${agentId}-c-${Date.now()}`,
                title,
                messages: this.buildDefaultMessages((this.expandedAgent && this.expandedAgent.name) || "Agent")
            }
            const existing = this.getStoredConversations(agentId)
            this.setStoredConversations(agentId, [newConversation, ...existing])
            this.expandedAgentId = agentId
            this.expandedConversationId = newConversation.id
        },
        handleConversationSend({ text }) {
            const cleanText = (text || "").trim()
            if (!cleanText || !this.expandedAgentId || !this.expandedConversationId) return
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            const newMessage = {
                id: `u-${Date.now()}`,
                role: 'user',
                roleShort: 'U',
                time,
                context: 'user message',
                type: 'text',
                text: cleanText
            }
            const agentId = this.expandedAgentId
            const conversations = this.getStoredConversations(agentId)
            const convoIndex = conversations.findIndex((c) => c.id === this.expandedConversationId)
            if (convoIndex < 0) return
            const convo = { ...conversations[convoIndex] }
            const messages = Array.isArray(convo.messages) ? [...convo.messages] : []
            messages.push(newMessage)

            const thinkingId = `t-${Date.now()}`
            const thinking = {
                id: thinkingId,
                role: 'agent',
                roleShort: 'A',
                time,
                context: 'thinking',
                type: 'thinking',
                text: 'Thinking...'
            }

            let convoMessages = [...messages, thinking]
            convo.messages = convoMessages
            const nextConversations = [...conversations]
            nextConversations.splice(convoIndex, 1, convo)
            this.setStoredConversations(agentId, nextConversations)

            if (!this.QSignal) {
                convoMessages = convoMessages.filter((m) => m.id !== thinkingId)
                convoMessages.push({
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    context: 'error',
                    type: 'text',
                    text: 'QSignal not available. Please refresh and try again.'
                })
                convo.messages = convoMessages
                nextConversations.splice(convoIndex, 1, convo)
                this.setStoredConversations(agentId, nextConversations)
                return
            }

            const numericAgentId = Number(agentId)
            if (!Number.isFinite(numericAgentId) || numericAgentId <= 0) {
                convoMessages = convoMessages.filter((m) => m.id !== thinkingId)
                convoMessages.push({
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    context: 'error',
                    type: 'text',
                    text: 'Missing agent id. Please select an on-chain agent and try again.'
                })
                convo.messages = convoMessages
                nextConversations.splice(convoIndex, 1, convo)
                this.setStoredConversations(agentId, nextConversations)
                return
            }

            const requestId = `req-${Date.now()}`
            const normalizePayload = (message) => {
                let payload = message?.data ?? {}
                if (typeof payload === 'string') {
                    try {
                        payload = JSON.parse(payload)
                    } catch (error) {
                        payload = {}
                    }
                }
                return payload
            }
            const timeoutId = setTimeout(() => {
                convoMessages = convoMessages.filter((m) => m.id !== thinkingId)
                convoMessages.push({
                    id: `a-${Date.now()}`,
                    role: 'agent',
                    roleShort: 'A',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    context: 'error',
                    type: 'text',
                    text: 'No response from server. Please try again.'
                })
                convo.messages = convoMessages
                nextConversations.splice(convoIndex, 1, convo)
                this.setStoredConversations(agentId, nextConversations)
                if (unsubscribe) unsubscribe()
            }, 20000)

            const unsubscribe = this.QSignal.subscribe('agentic/ask', (message) => {
                const payload = normalizePayload(message)
                if (payload.requestId && payload.requestId !== requestId) return
                clearTimeout(timeoutId)
                if (unsubscribe) unsubscribe()

                convoMessages = convoMessages.filter((m) => m.id !== thinkingId)
                if (!payload.ok) {
                    convoMessages.push({
                        id: `a-${Date.now()}`,
                        role: 'agent',
                        roleShort: 'A',
                        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        context: 'error',
                        type: 'text',
                        text: payload.error || 'Agent error.'
                    })
                    convo.messages = convoMessages
                    nextConversations.splice(convoIndex, 1, convo)
                    this.setStoredConversations(agentId, nextConversations)
                    return
                }

                const normalized = this.normalizeAgentPayload(payload.response)
                const responseText = normalized.main || ''
                const responseId = `a-${Date.now()}`
                convoMessages.push({
                    id: responseId,
                    role: 'agent',
                    roleShort: 'A',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    context: 'response',
                    type: 'text',
                    text: '',
                    main: '',
                    comment: normalized.comment,
                    suggestion: normalized.suggestion,
                    options: normalized.options,
                    streaming: true
                })
                convo.messages = convoMessages
                nextConversations.splice(convoIndex, 1, convo)
                this.setStoredConversations(agentId, nextConversations)

                const tokens = responseText.split(' ')
                let index = 0
                let currentText = ''
                const streamTimer = setInterval(() => {
                    if (index >= tokens.length) {
                        clearInterval(streamTimer)
                        convoMessages = convoMessages.map((m) =>
                            m.id === responseId ? { ...m, text: currentText, main: currentText, streaming: false } : m
                        )
                        convo.messages = convoMessages
                        nextConversations.splice(convoIndex, 1, convo)
                        this.setStoredConversations(agentId, nextConversations)
                        return
                    }
                    currentText += (index === 0 ? '' : ' ') + tokens[index]
                    convoMessages = convoMessages.map((m) =>
                        m.id === responseId ? { ...m, text: currentText, main: currentText, streaming: true } : m
                    )
                    convo.messages = convoMessages
                    nextConversations.splice(convoIndex, 1, convo)
                    this.setStoredConversations(agentId, nextConversations)
                    index += 1
                }, 80)
            })

            this.QSignal.publish({
                topic: 'agentic/ask',
                data: {
                    agentId: numericAgentId,
                    agent_id: numericAgentId,
                    prompt: cleanText,
                    text: cleanText,
                    requestId,
                    request_id: requestId,
                    context: {
                        agentId: numericAgentId,
                        agent_id: numericAgentId
                    }
                }
            })
        },
        handleConversationEdit({ id, text }) {
            const cleanText = (text || "").trim()
            if (!cleanText || !id || !this.expandedAgentId || !this.expandedConversationId) return
            const agentId = this.expandedAgentId
            const conversations = this.getStoredConversations(agentId)
            const convoIndex = conversations.findIndex((c) => c.id === this.expandedConversationId)
            if (convoIndex >= 0) {
                const convo = { ...conversations[convoIndex] }
                const messages = Array.isArray(convo.messages) ? [...convo.messages] : []
                const msgIndex = messages.findIndex((m) => m.id === id)
                if (msgIndex >= 0) {
                    const message = { ...messages[msgIndex] }
                    message.text = cleanText
                    message.edited = true
                    messages.splice(msgIndex, 1, message)
                    convo.messages = messages
                    const nextConversations = [...conversations]
                    nextConversations.splice(convoIndex, 1, convo)
                    this.setStoredConversations(agentId, nextConversations)
                }
            }
        },
        closeMobileNav() {
            this.isMobileNavOpen = false;
        },
        handleAgentSelect({ agent }) {
            this.selectedAgent = agent || null;
            this.selectedAgentId = agent && agent.id !== undefined ? agent.id : null;
        },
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
