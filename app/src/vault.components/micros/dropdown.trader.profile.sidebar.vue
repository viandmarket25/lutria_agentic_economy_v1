<template>

    <div class="px-1.5 mt-2 pt-2 border-theme-layout flex items-center justify-between">
        <DropdownMenu>
            <DropdownMenuTrigger as-child>
                <span role="button" id="trader-profile-dropdown" type="button"
                    class=" border bg-popup  border-theme-lux pr-2 w-full cursor-pointer py-1 px-1 inline-flex items-center gap-x-0.5 text-xs font-medium rounded-xl  text-gray-800 disabled:opacity-50 disabled:pointer-events-none">
                    <span v-if="wallet"
                        class="   border-theme-layout p-0.5 rounded relative -bottom-[1px] mr-0.5 flex items-center space-x-0.5 gap-x-1.5 flex text-theme-tertiary text-[10px]  ">
                        <span>
                            <svg v-if="this.walletStateStore.wallet.wprovider == 'backpack'" class=" w-7 h-7" width="48"
                                height="70" viewBox="0 0 48 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M42.4648 50.0735C44.9161 50.0735 46.1417 50.0735 46.903 50.835C47.6646 51.5963 47.6646 52.822 47.6646 55.2732V58.7397C47.6646 63.642 47.6646 66.0932 46.1417 67.6163C44.6186 69.1392 42.1673 69.1392 37.2651 69.1392H10.3997C5.49737 69.1392 3.04617 69.1392 1.52317 67.6163C0.000174284 66.0932 0.000270844 63.642 0.000270844 58.7397V55.2732C0.000270844 52.822 0.000272989 51.5963 0.761673 50.835C1.52317 50.0735 2.74877 50.0735 5.19997 50.0735H42.4648Z"
                                    fill="#E33E3F" />
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M23.8324 9.99222C48.0115 9.99222 47.6646 26.1111 47.6646 33.8243C47.6646 41.5375 47.6646 42.4905 47.6646 42.4905C47.6646 43.9263 46.5005 45.0904 45.0647 45.0904H2.60017C1.16427 45.0904 0.000269915 43.9263 0.000269915 42.4905C0.000269915 42.4905 0.000269915 41.5375 0.000269915 33.8243C0.000269915 26.1111 -0.34663 9.99222 23.8324 9.99222ZM23.8324 16.1343C19.7641 16.1343 16.4661 19.4323 16.4661 23.5007C16.4662 27.5688 19.7642 30.867 23.8324 30.867C27.9008 30.867 31.1987 27.5688 31.1987 23.5007C31.1987 19.4323 27.9008 16.1343 23.8324 16.1343Z"
                                    fill="#E33E3F" />
                                <path
                                    d="M23.8255 0C29.0427 0 33.6099 1.82356 34.8177 4.7933C34.9997 5.30569 35.0905 5.56193 34.9289 5.75218C34.767 5.94242 34.4542 5.88572 33.8282 5.77228C32.2107 5.4791 29.9206 5.27751 27.9044 5.21795C26.6179 5.14881 25.2608 5.113 23.8328 5.113C22.4055 5.113 21.049 5.14888 19.7631 5.21795C17.7373 5.27748 15.4391 5.47904 13.8156 5.76234C13.2031 5.86924 12.8967 5.9226 12.7362 5.73292C12.5757 5.54319 12.6644 5.29163 12.842 4.78864C14.0401 1.82826 18.6097 1.6e-05 23.8255 0Z"
                                    fill="#E33E3F" />
                            </svg>
                            <svg v-if="this.walletStateStore.wallet.wprovider == 'phantom'" class=" w-5 h-5 "
                                width="593" height="493" viewBox="0 0 593 493" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M70.0546 493C145.604 493 202.38 427.297 236.263 375.378C232.142 386.865 229.852 398.351 229.852 409.378C229.852 439.703 247.252 461.297 281.592 461.297C328.753 461.297 379.119 419.946 405.218 375.378C403.386 381.811 402.471 387.784 402.471 393.297C402.471 414.432 414.375 427.757 438.643 427.757C515.108 427.757 592.03 292.216 592.03 173.676C592.03 81.3243 545.327 0 428.112 0C222.069 0 0 251.784 0 414.432C0 478.297 34.3405 493 70.0546 493ZM357.141 163.568C357.141 140.595 369.962 124.514 388.734 124.514C407.049 124.514 419.87 140.595 419.87 163.568C419.87 186.541 407.049 203.081 388.734 203.081C369.962 203.081 357.141 186.541 357.141 163.568ZM455.126 163.568C455.126 140.595 467.947 124.514 486.719 124.514C505.034 124.514 517.855 140.595 517.855 163.568C517.855 186.541 505.034 203.081 486.719 203.081C467.947 203.081 455.126 186.541 455.126 163.568Z"
                                    fill="#AB9FF2" />
                            </svg>
                            <svg v-if="this.walletStateStore.wallet.wprovider == 'solflare'" class=" w-5 h-5 "
                                width="24" height="24" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_112_1423)">
                                    <path
                                        d="M12.1327 23.0936C12.3858 23.0936 12.591 23.2965 12.591 23.5468C12.591 23.7971 12.3858 24 12.1327 24C11.8797 24 11.6745 23.7971 11.6745 23.5468C11.6745 23.2965 11.8797 23.0936 12.1327 23.0936ZM11.6349 1.44352C11.8588 1.46201 12.0397 1.6317 12.07 1.85169L12.615 5.81181C12.7981 7.12014 14.3761 7.68704 15.3501 6.79797L20.8109 1.82762C20.9427 1.70773 21.1478 1.71604 21.2692 1.84618C21.3805 1.96559 21.3839 2.14839 21.2769 2.27169L16.5151 7.76465C15.6384 8.77409 16.2852 10.3503 17.6216 10.4629L21.8232 10.8679C22.0325 10.8881 22.1855 11.072 22.1651 11.2788C22.1483 11.4493 22.0169 11.587 21.8456 11.6137L17.4307 12.3031C16.1488 12.4778 15.5683 13.9958 16.4021 14.982L17.9542 16.8117C18.0792 16.9591 18.0596 17.1788 17.9104 17.3023C17.784 17.407 17.601 17.4111 17.4699 17.3121L15.5566 15.8671C14.5241 15.0907 13.0358 15.7506 12.9267 17.0357L12.5051 22.0475C12.4876 22.2545 12.3037 22.4084 12.0942 22.3912C11.9163 22.3766 11.7726 22.2419 11.7485 22.0672L11.0799 17.226C10.9007 15.9176 9.32276 15.3508 8.3448 16.2398L2.53557 21.5295C2.41532 21.6389 2.228 21.6314 2.11718 21.5126C2.01551 21.4036 2.01242 21.2367 2.10999 21.1241L7.17991 15.2732C8.05656 14.2637 7.41364 12.6874 6.07725 12.5749L1.87469 12.1698C1.66544 12.1496 1.51235 11.9657 1.53277 11.7589C1.54961 11.5884 1.68094 11.4507 1.8522 11.4239L6.26428 10.7347C7.54615 10.56 8.13054 9.04199 7.2968 8.05583L6.24022 6.81026C6.08516 6.62748 6.10945 6.35509 6.2945 6.2019C6.4513 6.07205 6.67833 6.06708 6.84082 6.1899L8.13831 7.17066C9.17083 7.94714 10.6591 7.28716 10.7682 6.00211L11.1173 1.87606C11.1393 1.61539 11.371 1.42173 11.6349 1.44352ZM0.458238 11.2958C0.711315 11.2958 0.916476 11.4987 0.916476 11.749C0.916476 11.9993 0.711315 12.2022 0.458238 12.2022C0.20516 12.2022 0 11.9993 0 11.749C0 11.4987 0.20516 11.2958 0.458238 11.2958ZM23.4406 10.8356C23.6937 10.8356 23.8989 11.0385 23.8989 11.2888C23.8989 11.5391 23.6937 11.742 23.4406 11.742C23.1876 11.742 22.9824 11.5391 22.9824 11.2888C22.9824 11.0385 23.1876 10.8356 23.4406 10.8356ZM11.5688 0C11.8218 0 12.027 0.202916 12.027 0.453225C12.027 0.703536 11.8218 0.90645 11.5688 0.90645C11.3157 0.90645 11.1105 0.703536 11.1105 0.453225C11.1105 0.202916 11.3157 0 11.5688 0Z"
                                        fill="url(#paint0_linear_112_1423)" />
                                    <path
                                        d="M11.8436 15.8001C14.2342 15.8001 16.1722 13.8834 16.1722 11.5189C16.1722 9.15444 14.2342 7.23766 11.8436 7.23766C9.45301 7.23766 7.51501 9.15444 7.51501 11.5189C7.51501 13.8834 9.45301 15.8001 11.8436 15.8001Z"
                                        fill="url(#paint1_radial_112_1423)" />
                                </g>
                                <defs>
                                    <linearGradient id="paint0_linear_112_1423" x1="3.12267" y1="3.81757" x2="16.8275"
                                        y2="16.2243" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FFC10B" />
                                        <stop offset="1" stop-color="#FB3F2E" />
                                    </linearGradient>
                                    <radialGradient id="paint1_radial_112_1423" cx="0" cy="0" r="1"
                                        gradientUnits="userSpaceOnUse"
                                        gradientTransform="translate(10.8551 9.93835) rotate(67.5196) scale(6.2932 6.35436)">
                                        <stop stop-color="#FFC10B" />
                                        <stop offset="1" stop-color="#FB3F2E" />
                                    </radialGradient>
                                    <clipPath id="clip0_112_1423">
                                        <rect width="24" height="24" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                            <svg v-if="this.walletStateStore.wallet.wprovider == 'trustwallet'" class=" w-7 h-7"
                                width="24" height="24" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#paint0_angular_112_1238_clip_path)" data-figma-skip-parse="true">
                                    <g transform="matrix(1.07118e-10 -0.0136471 0.0113938 0 12 13.6863)">
                                        <foreignObject x="-1658.24" y="-1658.24" width="3316.48" height="3316.48">
                                            <div xmlns="http://www.w3.org/1999/xhtml"
                                                style="background:conic-gradient(from 90deg,rgba(72, 244, 148, 1) 0deg,rgba(0, 115, 254, 1) 109.8deg,rgba(7, 0, 254, 1) 360deg);height:100%;width:100%;opacity:1">
                                            </div>
                                        </foreignObject>
                                    </g>
                                </g>
                                <path
                                    d="M12.0118 0C16.0635 3.38384 20.7098 3.17514 22.0374 3.17514C21.747 22.4199 19.5344 18.6037 12.0118 24C4.4891 18.6037 2.29039 22.4199 2 3.17514C3.31369 3.17514 7.96004 3.38384 12.0118 0Z"
                                    data-figma-gradient-fill="{&#34;type&#34;:&#34;GRADIENT_ANGULAR&#34;,&#34;stops&#34;:[{&#34;color&#34;:{&#34;r&#34;:0.28235295414924622,&#34;g&#34;:0.95686274766921997,&#34;b&#34;:0.58039218187332153,&#34;a&#34;:1.0},&#34;position&#34;:0.0},{&#34;color&#34;:{&#34;r&#34;:0.0,&#34;g&#34;:0.45098039507865906,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:0.30500000715255737},{&#34;color&#34;:{&#34;r&#34;:0.027450980618596077,&#34;g&#34;:0.0,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:1.0}],&#34;stopsVar&#34;:[{&#34;color&#34;:{&#34;r&#34;:0.28235295414924622,&#34;g&#34;:0.95686274766921997,&#34;b&#34;:0.58039218187332153,&#34;a&#34;:1.0},&#34;position&#34;:0.0},{&#34;color&#34;:{&#34;r&#34;:0.0,&#34;g&#34;:0.45098039507865906,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:0.30500000715255737},{&#34;color&#34;:{&#34;r&#34;:0.027450980618596077,&#34;g&#34;:0.0,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:1.0}],&#34;transform&#34;:{&#34;m00&#34;:2.1423508655971091e-07,&#34;m01&#34;:22.787601470947266,&#34;m02&#34;:0.60619902610778809,&#34;m10&#34;:-27.294118881225586,&#34;m11&#34;:1.7685613329376793e-07,&#34;m12&#34;:27.333332061767578},&#34;opacity&#34;:1.0,&#34;blendMode&#34;:&#34;NORMAL&#34;,&#34;visible&#34;:true}" />
                                <defs>
                                    <clipPath id="paint0_angular_112_1238_clip_path">
                                        <path
                                            d="M12.0118 0C16.0635 3.38384 20.7098 3.17514 22.0374 3.17514C21.747 22.4199 19.5344 18.6037 12.0118 24C4.4891 18.6037 2.29039 22.4199 2 3.17514C3.31369 3.17514 7.96004 3.38384 12.0118 0Z" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </span>

                    </span>
                    <span v-if="wallet" class=" font-mono text-ui-neutral-300 ">{{ truncateAddress(wallet.publicKey)
                        }}</span>
                </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="bg-theme-secondary w-[240px] py-2 lg:rounded-box">
                <div class="w-full  z-50">
                    <div :class="theme == 'dark' ? ' border-[#202020] ' : ' '"
                        class="flex border-theme-layout pb-2  justify-between items-center my-1 p-1 mx-1 ">
                        <div class="flex  items-center space-x-2">
                            <div v-if="false" class="text-[10px] font-bold text-accent w-4">#24</div>
                            <div class="relative">
                                <div class="h-[27px] w-[27px] border  border-theme-layout rounded-lg overflow-hidden  ">
                                    <span v-if="TRAvatar" v-html="TRAvatar({ seed: 'you' }, 'male')"></span>
                                </div>
                            </div>
                            <div>
                                <div class="flex items-center space-x-1">
                                    <span class="text-[10px] font-medium text-theme-secondary ">

                                        <span
                                            class="  flex items-center space-x-0.5 gap-x-1.5 flex text-theme-secondary text-[11px]  ">
                                            <span>{{ truncateAddress(wallet.publicKey) }}</span>
                                        </span>
                                    </span>

                                </div>
                                <div class="flex items-center space-x-2 text-[10px]">

                                    <div class="text-right flex items-center space-x-1 text-theme-primary">
                                        <span class=" bg-theme-tertiary flex bg-columns mr-1 rounded-md  px-1">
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
                                                <span
                                                    class="opacity-60 ml-0.5 inline-flex font-medium text-theme-tertiary">
                                                    .03
                                                </span>
                                            </span>
                                        </span>
                                    </div>

                                    <span v-if="false" class="text-zinc-400">
                                        <svg class=" inline-flex ml-1 w-3 h-3 " width="24" height="24"
                                            viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                                <linearGradient id="paint0_linear_112_1380" x1="16.2255" y1="-2.15662"
                                                    x2="2.97926" y2="23.2272" gradientUnits="userSpaceOnUse">
                                                    <stop stop-color="#00FFA3" />
                                                    <stop offset="1" stop-color="#DC1FFF" />
                                                </linearGradient>
                                                <linearGradient id="paint1_linear_112_1380" x1="16.2255" y1="-2.15662"
                                                    x2="2.97926" y2="23.2272" gradientUnits="userSpaceOnUse">
                                                    <stop stop-color="#00FFA3" />
                                                    <stop offset="1" stop-color="#DC1FFF" />
                                                </linearGradient>
                                                <linearGradient id="paint2_linear_112_1380" x1="16.2255" y1="-2.15662"
                                                    x2="2.97926" y2="23.2272" gradientUnits="userSpaceOnUse">
                                                    <stop stop-color="#00FFA3" />
                                                    <stop offset="1" stop-color="#DC1FFF" />
                                                </linearGradient>
                                                <clipPath id="clip0_112_1380">
                                                    <rect width="24" height="24" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>

                                        203k (USDC)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <DropdownMenuGroup>
                    <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                        Profile management
                    </DropdownMenuItem>
                    <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                        Account settings
                    </DropdownMenuItem>
                    <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                        Switch theme <span>
                            <!-- Theme Toggle bg-theme-tertiary bg-gray-100  -->
                            <button @click="toggleTheme" class=" mb-0.5 p-1 rounded-lg transition-colors mr-2"
                                :class="theme === 'dark' ? ' text-theme-secondary' : ' text-gray-600'">
                                <svg v-if="theme === 'dark'" class="w-4 h-4" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            </button>
                        </span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <!-- <DropdownMenuItem class="text-[11px] text-ui-neutral-300">
                            Logout
                        </DropdownMenuItem> -->
                </DropdownMenuGroup>
                <div class="w-full  z-50">
                    <span :class="theme == 'dark' ? '  border-[#202020] ' : '  '"
                        class=" border-b border-theme-layout   w-full text-theme-primary cursor-pointer   hover:font-semibold  py-0.5 flex justify-between px-1.5 mt-1  ">
                    </span>
                    <span @click="disconnect()" :class="theme == 'dark' ? ' bg-red-400  ' : ' bg-red-100 '"
                        class=" m-1 text-theme-primary cursor-pointer   hover:font-semibold rounded-lg  py-1.5 flex px-3 mt-3 hover:shadow-sm ">
                        <svg class=" w-4 h-4 inline-flex mr-1 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="currentColor">
                            <path fill-rule="evenodd"
                                d="M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6ZM5.78 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 0 1.06l3 3a.75.75 0 0 0 1.06-1.06l-1.72-1.72H15a.75.75 0 0 0 0-1.5H4.06l1.72-1.72a.75.75 0 0 0 0-1.06Z"
                                clip-rule="evenodd" />
                        </svg>
                        <span class=" text-[12px]  font-medium ">Disconnect</span>
                    </span>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>

</template>

<script>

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

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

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
import { walletStore } from "@/stores/wallet.js";
import { themeStore } from "@/stores/theme.js";
import { useChartStore } from '@/stores/chart'
export default {
    watch: {
        // Watch the route parameter (e.g., 'id')
        theme: {
            handler(newTheme) {
                // Update color classes
                document.documentElement.classList.toggle('dark', newTheme === 'dark')
                this.chartStore.setTheme(newTheme)
                this.themeStateStore.setTheme(newTheme);
            },
            immediate: true
        }
    },
    props: {
        // wallet: {
        //     type: Object,
        //     required: true,
        //     // default: 1000
        // },
        callback: {
            type: Function,
            required: false
        },
        dropdown: {
            type: Object,
            required: true
        },
        // content: {
        //     type: String,
        //     required: true
        // }
    },
    components: {
        DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
        Drawer,
        DrawerClose,
        DrawerContent,
        DrawerDescription,
        DrawerFooter,
        DrawerHeader,
        DrawerTitle,
        DrawerTrigger,
        Select,
        SelectContent,
        SelectGroup,
        SelectItem,
        SelectLabel,
        SelectTrigger,
        SelectValue,
        Dialog,
        DialogClose,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,

    },
    data() {
        return {
            wallet: null,
            chartStore: useChartStore(),
            themeStateStore: themeStore(),
            walletStateStore: walletStore(),
            dropdownStates: {
                traderProfile: false,
                shareProfile: false,
            },

            theme: 'dark',

            searchQuery: '',
            showMessage: false,
            parentObject: {
                dropdownComponent: false
            },
            search: '',
            selectedType: 'all coins',
            marketTypes: ['all coins', 'dex', 'ai', 'defi', 'meme'],
        };
    },

    created() {
        // Check system preference or stored preference
        const savedTheme = localStorage.getItem('theme')
        if (savedTheme) {
            this.theme = savedTheme
        } else {
            this.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        }
    },
    mounted() {

        this.GlobalDropdownHandler(
            this.$refs.TRPR,
            this.$refs.closeTRPR,
            this.dropdownStates,
            "traderProfile",
            {
                outside: false,
                trigger: true,
            }
        );
        this.wallet = this.walletStateStore.wallet;
        //console.log('this.wallet====', this.wallet)


    },
    computed: {
        filteredMarkets() {
            return this.dropdown.list.filter(market => {
                const matchesSearch = market.symbol.toLowerCase().includes(this.search.toLowerCase());
                const matchesType = this.selectedType.toLowerCase() === 'all coins' || market.type === this.selectedType;
                return matchesSearch && matchesType;
            });
        }
    },
    methods: {
        async disconnect() {
            console.log(' glob wallet connector ===', this.WalletConnector)
            // ------------- using global wallet connector to disconnect
            await this.WalletConnector.disconnect();
            // ------------ update wallet connector, wallet state
            this.WalletConnector.connected = false;
            await this.walletStateStore.disconnectWallet();
            window.location.reload();

        },

        toggleTheme() {
            this.theme = this.theme === 'dark' ? 'light' : 'dark'
            localStorage.setItem('theme', this.theme)
        },
        formatDate(date) {
            return new Date(date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        },
        selectMarket(market) {
            this.$emit('select-market', market);
        },
        truncateAddress(address) {
            if (!address) return "";
            return `${address.substring(0, 4)}...${address.substring(address.length - 2)}`;
        },
    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>