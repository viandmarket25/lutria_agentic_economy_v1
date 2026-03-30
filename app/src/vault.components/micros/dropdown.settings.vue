<template>
    <div class="z-50 border-theme-lux text-theme-primary px-0 py-0.5 flex items-center space-x-4 text-xs">

        <button @click="toggleTheme" class="  cursor-pointer  p-1 rounded-lg transition-colors mr-4"
            :class="theme === 'dark' ? ' text-theme-secondary' : ' text-gray-600'">
            <svg v-if="theme === 'dark'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
        </button>
        <div v-if="false" ref="TRPR" :class="dropdownStates.appSettings ? ` z-50` : ``"
            class="dropdown relative z-40  mb-0 ">
            <span tabindex="0" role="button" ref="closeTRPR" id="trader-profile-dropdown" type="button"
                class="  pr-0 w-full cursor-pointer py-1 px-1 inline-flex items-center gap-x-0.5 text-xs font-medium rounded-lg  text-gray-800 disabled:opacity-50 disabled:pointer-events-none">

                <!--- text-action-button bg-action-button , text-theme-primary bg-theme-tertiary -->
                <span
                    class=" z-1 bg-columns  text-theme-tertiary flex  h-full py-1.5 px-2 hover:opacity-80  text-[11px] font-medium rounded-lg transition-all duration-200 ">
                    <span class="  hover:opacity-80  rounded-[4px] relative  flex flex-grow ">
                        <span
                            class=" px-0.5 font-medium min-w-[20px]  cursor-pointer   text-[12px]   text-theme-secondary focus:outline-none  flex justify-start items-center">
                            <span class=" px-0.5 py-0  text-[11px]  text-theme-secondary   ">
                                <svg class=" relative text-theme-tertiary w-4 h-4 inline-flex " width="40" height="40"
                                    viewBox="6 6 28 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                        d="M20 8C19.3126 8 18.6878 8.16986 18.0197 8.44611C17.3797 8.71079 16.6409 9.09945 15.7345 9.57626L12.6407 11.2038C11.6573 11.7211 10.8568 12.1422 10.2366 12.551C9.58953 12.9776 9.07363 13.4311 8.69629 14.0441C8.31905 14.657 8.15344 15.3105 8.07509 16.062C7.99997 16.7826 7.99998 17.6617 8 18.7423V21.2577C7.99998 22.3383 7.99997 23.2174 8.07509 23.938C8.15344 24.6895 8.31905 25.343 8.69629 25.9559C9.07363 26.5689 9.58953 27.0224 10.2366 27.449C10.8568 27.8578 11.6572 28.2789 12.6406 28.7962L15.7345 30.4237C16.6409 30.9005 17.3797 31.2892 18.0197 31.5539C18.6878 31.8301 19.3126 32 20 32C20.6874 32 21.3122 31.8301 21.9803 31.5539C22.6203 31.2892 23.3591 30.9005 24.2655 30.4237L27.3594 28.7961C28.3428 28.2788 29.1432 27.8578 29.7634 27.449C30.4105 27.0224 30.9264 26.5689 31.3037 25.9559C31.6809 25.343 31.8466 24.6895 31.9249 23.938C32 23.2174 32 22.3383 32 21.2577V18.7423C32 17.6617 32 16.7826 31.9249 16.062C31.8466 15.3105 31.6809 14.657 31.3037 14.0441C30.9264 13.4311 30.4105 12.9776 29.7634 12.551C29.1819 12.1678 28.4421 11.7737 27.5416 11.2997L27.3593 11.2038L24.2655 9.57626C23.3591 9.09944 22.6203 8.71079 21.9803 8.44611C21.3122 8.16986 20.6874 8 20 8ZM15.0255 20C15.0255 17.3545 17.2499 15.2051 20 15.2051C22.7501 15.2051 24.9745 17.3545 24.9745 20C24.9745 22.6455 22.7501 24.7949 20 24.7949C17.2499 24.7949 15.0255 22.6455 15.0255 20Z"
                                        fill="currentColor" />
                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                        d="M16.9455 20C16.9455 18.3688 18.3158 17.0513 20 17.0513C21.6842 17.0513 23.0545 18.3688 23.0545 20C23.0545 21.6312 21.6842 22.9487 20 22.9487C18.3158 22.9487 16.9455 21.6312 16.9455 20Z"
                                        fill="currentColor" />
                                </svg></span>
                        </span>
                    </span>
                    <svg v-if="false" class=" mt-[1.2px] ml-1 text-theme-tertiary w-3.5 h-3.5 inline-flex"
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                </span>
            </span>

            <div :class="theme == 'dark' ? ' border border-theme-layout ' : ' border border-theme-layout'" tabindex="0"
                v-if="dropdownStates.appSettings" class=" select-none absolute -mt-[128px] -ml-[216px] w-[280px]  min-h-[100px] overflow-y-scroll 
                pb-3 z-50 bg-columns flex flex-col p-1 py-1.5   ">
                <div class="w-full  z-50">

                    <span :class="theme == 'dark' ? '  border-[#202020] ' : '  '"
                        class="    w-full text-theme-secondary cursor-pointer   hover:font-semibold  py-0.5 flex justify-between px-1.5 mt-4  ">
                        <span class="  ">
                            <span class=" text-[12px]  font-medium ">Switch theme</span>
                        </span>
                        <span>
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

                    </span>

                    <span :class="theme == 'dark' ? '  border-[#202020] ' : '  '"
                        class=" border-b border-theme-layout   w-full text-theme-primary cursor-pointer   hover:font-semibold  py-0.5 flex justify-between px-1.5 mt-1  ">

                    </span>



                </div>
            </div>
        </div>


    </div>
</template>

<script>



import { walletStore } from "@/stores/wallet.js";
import { themeStore } from "@/stores/theme.js";
import { useChartStore } from '@/stores/chart'
import { useProgram } from "@/composables/useProgram";
// import WalletConnect from "@walletconnect/client";
// import QRCodeModal from "@walletconnect/qrcode-modal";
// import Web3 from "web3";

const WalletConnect = {}
const QRCodeModal = {}
const Web3 = {}


export default {
    name: "ConnectWalletButton",
    watch: {
        // Watch the route parameter (e.g., 'id')

        
        theme: {
            handler(newTheme) {
                // Update color classes
                document.documentElement.classList.toggle('dark', newTheme === 'dark')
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
        balance: {
            type: Number,
            required: true,
            default: 1000
        },
        currency: {
            type: String,
            default: "USDC"
        }
    },
    data() {
        return {
            chartStore: useChartStore(),
            themeStateStore: themeStore(),
            walletStateStore: walletStore(),
            dropdownStates: {
                appSettings: false,
                shareProfile: false,
            },
            theme: 'dark',
            walletProviderButtons: {
                phantom: {
                    svg: `<svg class=" w-7 h-7" width="593" height="493" viewBox="0 0 593 493" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M70.0546 493C145.604 493 202.38 427.297 236.263 375.378C232.142 386.865 229.852 398.351 229.852 409.378C229.852 439.703 247.252 461.297 281.592 461.297C328.753 461.297 379.119 419.946 405.218 375.378C403.386 381.811 402.471 387.784 402.471 393.297C402.471 414.432 414.375 427.757 438.643 427.757C515.108 427.757 592.03 292.216 592.03 173.676C592.03 81.3243 545.327 0 428.112 0C222.069 0 0 251.784 0 414.432C0 478.297 34.3405 493 70.0546 493ZM357.141 163.568C357.141 140.595 369.962 124.514 388.734 124.514C407.049 124.514 419.87 140.595 419.87 163.568C419.87 186.541 407.049 203.081 388.734 203.081C369.962 203.081 357.141 186.541 357.141 163.568ZM455.126 163.568C455.126 140.595 467.947 124.514 486.719 124.514C505.034 124.514 517.855 140.595 517.855 163.568C517.855 186.541 505.034 203.081 486.719 203.081C467.947 203.081 455.126 186.541 455.126 163.568Z" fill="#AB9FF2"/>
                        </svg>
                    `,
                    name: 'Phantom',
                    value: 'phantom'
                },
                backpack: {
                    svg: `<svg class=" w-7 h-7"  width="48" height="70" viewBox="0 0 48 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M42.4648 50.0735C44.9161 50.0735 46.1417 50.0735 46.903 50.835C47.6646 51.5963 47.6646 52.822 47.6646 55.2732V58.7397C47.6646 63.642 47.6646 66.0932 46.1417 67.6163C44.6186 69.1392 42.1673 69.1392 37.2651 69.1392H10.3997C5.49737 69.1392 3.04617 69.1392 1.52317 67.6163C0.000174284 66.0932 0.000270844 63.642 0.000270844 58.7397V55.2732C0.000270844 52.822 0.000272989 51.5963 0.761673 50.835C1.52317 50.0735 2.74877 50.0735 5.19997 50.0735H42.4648Z" fill="#E33E3F"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8324 9.99222C48.0115 9.99222 47.6646 26.1111 47.6646 33.8243C47.6646 41.5375 47.6646 42.4905 47.6646 42.4905C47.6646 43.9263 46.5005 45.0904 45.0647 45.0904H2.60017C1.16427 45.0904 0.000269915 43.9263 0.000269915 42.4905C0.000269915 42.4905 0.000269915 41.5375 0.000269915 33.8243C0.000269915 26.1111 -0.34663 9.99222 23.8324 9.99222ZM23.8324 16.1343C19.7641 16.1343 16.4661 19.4323 16.4661 23.5007C16.4662 27.5688 19.7642 30.867 23.8324 30.867C27.9008 30.867 31.1987 27.5688 31.1987 23.5007C31.1987 19.4323 27.9008 16.1343 23.8324 16.1343Z" fill="#E33E3F"/>
                        <path d="M23.8255 0C29.0427 0 33.6099 1.82356 34.8177 4.7933C34.9997 5.30569 35.0905 5.56193 34.9289 5.75218C34.767 5.94242 34.4542 5.88572 33.8282 5.77228C32.2107 5.4791 29.9206 5.27751 27.9044 5.21795C26.6179 5.14881 25.2608 5.113 23.8328 5.113C22.4055 5.113 21.049 5.14888 19.7631 5.21795C17.7373 5.27748 15.4391 5.47904 13.8156 5.76234C13.2031 5.86924 12.8967 5.9226 12.7362 5.73292C12.5757 5.54319 12.6644 5.29163 12.842 4.78864C14.0401 1.82826 18.6097 1.6e-05 23.8255 0Z" fill="#E33E3F"/>
                        </svg>
                    `,
                    name: 'Backpack',
                    value: 'backpack'
                },
                solflare: {
                    svg: `<svg class=" w-7 h-7" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_112_1423)">
                        <path d="M12.1327 23.0936C12.3858 23.0936 12.591 23.2965 12.591 23.5468C12.591 23.7971 12.3858 24 12.1327 24C11.8797 24 11.6745 23.7971 11.6745 23.5468C11.6745 23.2965 11.8797 23.0936 12.1327 23.0936ZM11.6349 1.44352C11.8588 1.46201 12.0397 1.6317 12.07 1.85169L12.615 5.81181C12.7981 7.12014 14.3761 7.68704 15.3501 6.79797L20.8109 1.82762C20.9427 1.70773 21.1478 1.71604 21.2692 1.84618C21.3805 1.96559 21.3839 2.14839 21.2769 2.27169L16.5151 7.76465C15.6384 8.77409 16.2852 10.3503 17.6216 10.4629L21.8232 10.8679C22.0325 10.8881 22.1855 11.072 22.1651 11.2788C22.1483 11.4493 22.0169 11.587 21.8456 11.6137L17.4307 12.3031C16.1488 12.4778 15.5683 13.9958 16.4021 14.982L17.9542 16.8117C18.0792 16.9591 18.0596 17.1788 17.9104 17.3023C17.784 17.407 17.601 17.4111 17.4699 17.3121L15.5566 15.8671C14.5241 15.0907 13.0358 15.7506 12.9267 17.0357L12.5051 22.0475C12.4876 22.2545 12.3037 22.4084 12.0942 22.3912C11.9163 22.3766 11.7726 22.2419 11.7485 22.0672L11.0799 17.226C10.9007 15.9176 9.32276 15.3508 8.3448 16.2398L2.53557 21.5295C2.41532 21.6389 2.228 21.6314 2.11718 21.5126C2.01551 21.4036 2.01242 21.2367 2.10999 21.1241L7.17991 15.2732C8.05656 14.2637 7.41364 12.6874 6.07725 12.5749L1.87469 12.1698C1.66544 12.1496 1.51235 11.9657 1.53277 11.7589C1.54961 11.5884 1.68094 11.4507 1.8522 11.4239L6.26428 10.7347C7.54615 10.56 8.13054 9.04199 7.2968 8.05583L6.24022 6.81026C6.08516 6.62748 6.10945 6.35509 6.2945 6.2019C6.4513 6.07205 6.67833 6.06708 6.84082 6.1899L8.13831 7.17066C9.17083 7.94714 10.6591 7.28716 10.7682 6.00211L11.1173 1.87606C11.1393 1.61539 11.371 1.42173 11.6349 1.44352ZM0.458238 11.2958C0.711315 11.2958 0.916476 11.4987 0.916476 11.749C0.916476 11.9993 0.711315 12.2022 0.458238 12.2022C0.20516 12.2022 0 11.9993 0 11.749C0 11.4987 0.20516 11.2958 0.458238 11.2958ZM23.4406 10.8356C23.6937 10.8356 23.8989 11.0385 23.8989 11.2888C23.8989 11.5391 23.6937 11.742 23.4406 11.742C23.1876 11.742 22.9824 11.5391 22.9824 11.2888C22.9824 11.0385 23.1876 10.8356 23.4406 10.8356ZM11.5688 0C11.8218 0 12.027 0.202916 12.027 0.453225C12.027 0.703536 11.8218 0.90645 11.5688 0.90645C11.3157 0.90645 11.1105 0.703536 11.1105 0.453225C11.1105 0.202916 11.3157 0 11.5688 0Z" fill="url(#paint0_linear_112_1423)"/>
                        <path d="M11.8436 15.8001C14.2342 15.8001 16.1722 13.8834 16.1722 11.5189C16.1722 9.15444 14.2342 7.23766 11.8436 7.23766C9.45301 7.23766 7.51501 9.15444 7.51501 11.5189C7.51501 13.8834 9.45301 15.8001 11.8436 15.8001Z" fill="url(#paint1_radial_112_1423)"/>
                        </g>
                        <defs>
                        <linearGradient id="paint0_linear_112_1423" x1="3.12267" y1="3.81757" x2="16.8275" y2="16.2243" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#FFC10B"/>
                        <stop offset="1" stop-color="#FB3F2E"/>
                        </linearGradient>
                        <radialGradient id="paint1_radial_112_1423" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.8551 9.93835) rotate(67.5196) scale(6.2932 6.35436)">
                        <stop stop-color="#FFC10B"/>
                        <stop offset="1" stop-color="#FB3F2E"/>
                        </radialGradient>
                        <clipPath id="clip0_112_1423">
                        <rect width="24" height="24" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>
                    `,
                    name: 'Solflare',
                    value: 'solflare'
                },

                trustwallet: {
                    svg: `<svg class=" w-7 h-7" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#paint0_angular_112_1238_clip_path)" data-figma-skip-parse="true"><g transform="matrix(1.07118e-10 -0.0136471 0.0113938 0 12 13.6863)"><foreignObject x="-1658.24" y="-1658.24" width="3316.48" height="3316.48"><div xmlns="http://www.w3.org/1999/xhtml" style="background:conic-gradient(from 90deg,rgba(72, 244, 148, 1) 0deg,rgba(0, 115, 254, 1) 109.8deg,rgba(7, 0, 254, 1) 360deg);height:100%;width:100%;opacity:1"></div></foreignObject></g></g><path d="M12.0118 0C16.0635 3.38384 20.7098 3.17514 22.0374 3.17514C21.747 22.4199 19.5344 18.6037 12.0118 24C4.4891 18.6037 2.29039 22.4199 2 3.17514C3.31369 3.17514 7.96004 3.38384 12.0118 0Z" data-figma-gradient-fill="{&#34;type&#34;:&#34;GRADIENT_ANGULAR&#34;,&#34;stops&#34;:[{&#34;color&#34;:{&#34;r&#34;:0.28235295414924622,&#34;g&#34;:0.95686274766921997,&#34;b&#34;:0.58039218187332153,&#34;a&#34;:1.0},&#34;position&#34;:0.0},{&#34;color&#34;:{&#34;r&#34;:0.0,&#34;g&#34;:0.45098039507865906,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:0.30500000715255737},{&#34;color&#34;:{&#34;r&#34;:0.027450980618596077,&#34;g&#34;:0.0,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:1.0}],&#34;stopsVar&#34;:[{&#34;color&#34;:{&#34;r&#34;:0.28235295414924622,&#34;g&#34;:0.95686274766921997,&#34;b&#34;:0.58039218187332153,&#34;a&#34;:1.0},&#34;position&#34;:0.0},{&#34;color&#34;:{&#34;r&#34;:0.0,&#34;g&#34;:0.45098039507865906,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:0.30500000715255737},{&#34;color&#34;:{&#34;r&#34;:0.027450980618596077,&#34;g&#34;:0.0,&#34;b&#34;:0.99607843160629272,&#34;a&#34;:1.0},&#34;position&#34;:1.0}],&#34;transform&#34;:{&#34;m00&#34;:2.1423508655971091e-07,&#34;m01&#34;:22.787601470947266,&#34;m02&#34;:0.60619902610778809,&#34;m10&#34;:-27.294118881225586,&#34;m11&#34;:1.7685613329376793e-07,&#34;m12&#34;:27.333332061767578},&#34;opacity&#34;:1.0,&#34;blendMode&#34;:&#34;NORMAL&#34;,&#34;visible&#34;:true}"/>
                        <defs>
                        <clipPath id="paint0_angular_112_1238_clip_path"><path d="M12.0118 0C16.0635 3.38384 20.7098 3.17514 22.0374 3.17514C21.747 22.4199 19.5344 18.6037 12.0118 24C4.4891 18.6037 2.29039 22.4199 2 3.17514C3.31369 3.17514 7.96004 3.38384 12.0118 0Z"/></clipPath></defs>
                        </svg>
                    `,
                    name: 'Trust Wallet',
                    value: 'trustwallet'
                },

            },
            isConnected: false,
            account: "",
            connector: null,
            web3: null,
            showWalletModal: false,
            isConnecting: false
        };
    },

    async mounted() {

        this.GlobalDropdownHandler(
            this.$refs.TRPR,
            this.$refs.closeTRPR,
            this.dropdownStates,
            "appSettings",
            {
                outside: true,
                trigger: true,
            }
        );
        // -----------------
        this.ProgramInstance = await useProgram();
        console.log(this.walletStateStore)
        // ----------- get the wallet provider active
        // ------ load its  data
        try {
            if (this.walletStateStore.wallet) {
                console.log(this.walletStateStore.wallet,)
                const wprovider = this.walletStateStore.wallet.wprovider;
                console.log('wprovider from state:  ', this.walletStateStore.wallet, wprovider);
                this.connect(wprovider);
            }
        } catch (error) {
            console.log('Error re-initializing wallet', error)


        }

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

    computed: {
        balanceLabel() {
            return `${this.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
        }
    },
    methods: {
        toggleTheme() {
            this.theme = this.theme === 'dark' ? 'light' : 'dark'

            localStorage.setItem('theme', this.theme)
        },

        async connect(walletProviderType) {
            // ---------------- 
            console.log('wallet =========', walletProviderType)

            let wallet = null;
            if (walletProviderType == 'solflare') {
                wallet = await this.WalletConnector.connectSolflare();
            }
            if (walletProviderType == 'backpack') {
                wallet = await this.WalletConnector.connectBackpack();
            }
            if (walletProviderType == 'trustwallet') {
                wallet = await this.WalletConnector.connectTrustWallet();
            }
            if (walletProviderType == 'phantom') {
                wallet = await this.WalletConnector.connectPhantom();
            }
            console.log('wallet connected', wallet)
            if (wallet.publicKey) {
                // -------- verify that public key present ( required in mobile )
                // --------  lets try to limit objects saved to store
                wallet.WalletProvider = null;
                const saved = await this.walletStateStore.setWallet(wallet);
                console.log('saved wallet====', saved)
            }

            //await this.WalletConnector.connectBackpack();
            //await this.WalletConnector.connectTrustWallet();
            //await this.WalletConnector.connectPhantom();


        },
        truncateAddress(address) {
            if (!address) return "";
            return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
        },

    },
    beforeUnmount() {


    }
};
</script>

<style scoped>
/* Transition for modal */
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s;
}

.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}

/* Wallet button hover effect */
.wallet-button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}
</style>