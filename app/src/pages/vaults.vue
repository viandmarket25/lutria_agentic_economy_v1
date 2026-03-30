<template>

  <div :class="PATTERNS.P4" class="  rounded-md select-none  h-screen overflow-hidden">



    <!--  Main Container -->
    <div v-if="token" class="  mb-10   w-full  lg:max-w-full lg:mx-auto p-0 ">
      <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
      <div class="  ">
        <!--  Pair info Column border   md:rounded-xl  lg:rounded-xl     border-l  overflow-hidden -->


        <div v-if="token"
          class="  pb-10 lg:pb-12 overflow-hidden pt-1 px-1 lg:px-1 w-full  space-y-0 border-theme-lux rounded-md border-theme-layout   h-[calc(100vh-0.4rem)]   flex-grow border-theme-lux  flex flex-col ">


          <div v-if="false" :class="PATTERNS.P4"
            class="  bg-columns border rounded w-full  my-0.5 mx-0 lg:mx-0    border-theme-layout   flex justify-between items-center mt-[0px] px-3 py-2 lg:py-1 lg:px-4   ">

            <header class=" gap-x-3    max-w-[160px]  lg:hidden relative flex flex-row justify-start  w-full py-0 ">
              <nav class="  px-0 sm:flex ">
                <div class=" flex items-center justify-start">
                  <div class="sm:hidden">
                    <button @click="mobileMenu = !mobileMenu" type="button"
                      class="hs-collapse-toggle relative size-9 flex justify-center items-center gap-x-2 rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover focus:outline-hidden focus:bg-layer-focus disabled:opacity-50 disabled:pointer-events-none"
                      id="hs-navbar-example-collapse" aria-expanded="false" aria-controls="hs-navbar-example"
                      aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-example">
                      <!-- <svg class=" text-ui-neutral-300 hs-collapse-open:hidden shrink-0 h-6 w-6 " width="40" height="40"
                        viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M8 13.035C8 11.4393 8 10.6415 8.2676 10.015C8.60289 9.22994 9.22672 8.60447 10.0097 8.2683C10.6346 8 11.4303 8 13.0218 8C14.6133 8 15.409 8 16.0339 8.2683C16.8169 8.60447 17.4407 9.22994 17.776 10.015C18.0436 10.6415 18.0436 11.4393 18.0436 13.035C18.0436 14.6306 18.0436 15.4285 17.776 16.055C17.4407 16.84 16.8169 17.4655 16.0339 17.8017C15.409 18.07 14.6133 18.07 13.0218 18.07C11.4303 18.07 10.6346 18.07 10.0097 17.8017C9.22672 17.4655 8.60289 16.84 8.2676 16.055C8 15.4285 8 14.6306 8 13.035Z"
                          stroke="currentColor" stroke-width="2" />
                        <path
                          d="M21.9564 13.035C21.9564 11.4393 21.9564 10.6415 22.224 10.015C22.5593 9.22994 23.1831 8.60447 23.9661 8.2683C24.591 8 25.3867 8 26.9782 8C28.5697 8 29.3654 8 29.9903 8.2683C30.7733 8.60447 31.3971 9.22994 31.7324 10.015C32 10.6415 32 11.4393 32 13.035C32 14.6306 32 15.4285 31.7324 16.055C31.3971 16.84 30.7733 17.4655 29.9903 17.8017C29.3654 18.07 28.5697 18.07 26.9782 18.07C25.3867 18.07 24.591 18.07 23.9661 17.8017C23.1831 17.4655 22.5593 16.84 22.224 16.055C21.9564 15.4285 21.9564 14.6306 21.9564 13.035Z"
                          stroke="currentColor" stroke-width="2" />
                        <path
                          d="M21.9564 26.965C21.9564 25.3694 21.9564 24.5715 22.224 23.945C22.5593 23.16 23.1831 22.5345 23.9661 22.1983C24.591 21.93 25.3867 21.93 26.9782 21.93C28.5697 21.93 29.3654 21.93 29.9903 22.1983C30.7733 22.5345 31.3971 23.16 31.7324 23.945C32 24.5715 32 25.3694 32 26.965C32 28.5607 32 29.3585 31.7324 29.985C31.3971 30.7701 30.7733 31.3955 29.9903 31.7317C29.3654 32 28.5697 32 26.9782 32C25.3867 32 24.591 32 23.9661 31.7317C23.1831 31.3955 22.5593 30.7701 22.224 29.985C21.9564 29.3585 21.9564 28.5607 21.9564 26.965Z"
                          stroke="currentColor" stroke-width="2" />
                        <path
                          d="M8 26.965C8 25.3694 8 24.5715 8.2676 23.945C8.60289 23.16 9.22672 22.5345 10.0097 22.1983C10.6346 21.93 11.4303 21.93 13.0218 21.93C14.6133 21.93 15.409 21.93 16.0339 22.1983C16.8169 22.5345 17.4407 23.16 17.776 23.945C18.0436 24.5715 18.0436 25.3694 18.0436 26.965C18.0436 28.5607 18.0436 29.3585 17.776 29.985C17.4407 30.7701 16.8169 31.3955 16.0339 31.7317C15.409 32 14.6133 32 13.0218 32C11.4303 32 10.6346 32 10.0097 31.7317C9.22672 31.3955 8.60289 30.7701 8.2676 29.985C8 29.3585 8 28.5607 8 26.965Z"
                          stroke="currentColor" stroke-width="2" />
                      </svg> -->

                      <svg class="hs-collapse-open:hidden shrink-0 h-5 w-5 " xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24" fill="currentColor">
                        <path fill-rule="evenodd"
                          d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
                          clip-rule="evenodd" />
                      </svg>


                      <!-- <svg class="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round">
                        <line x1="3" x2="21" y1="6" y2="6" />
                        <line x1="3" x2="21" y1="12" y2="12" />
                        <line x1="3" x2="21" y1="18" y2="18" />
                      </svg>
                      <svg class="hs-collapse-open:block hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg"
                        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg> -->
                    </button>

                  </div>
                </div>
                <div v-if="mobileMenu" id="hs-navbar-example"
                  class=" mt-0 px-1  z-50 fixed  left-0 h-screen w-screen  w-full  hs-collapse overflow-hidden transition-all duration-300 basis-full grow sm:block"
                  aria-labelledby="hs-navbar-example-collapse" role="region">
                  <div :class="PATTERNS.P4"
                    class=" border-l border-r  px-2 py-0 pt-4   h-full w-full bg-columns  flex flex-col gap-5 mt-5 sm:mt-0 sm:ps-5">

                    <div class="  text-left flex items-start ">
                      <span class=" py-2 w-full   flex flex-col justify-start items-start  p-0.5 rounded-lg  ">
                        <template v-for="tab in tabs" :key="tab.id">
                          <!---  tab-active-bg-lux  border lg:border -->
                          <span @click="activeTab = tab.id"
                            :class="activeTab === tab.id ? '  text-theme-secondary   ' : 'text-theme-tertiary '"
                            class=" py-2 hover:border border-theme-layout cursor-pointer  w-full font-bold  font-mono border-theme-lux  lg:py-1.5 px-1.5 rounded-md text-xl transition-all duration-200">
                            {{ tab.name }}
                          </span>
                        </template>
                      </span>
                    </div>
                  </div>
                </div>
              </nav>
              <appLogo class=" ml-2 lg:hidden " />
            </header>

            <div class=" hidden lg:block lg:w-1/3 min-w-[120px] text-right flex items-center ">
              <div class="  flex  space-x-1 p-0.5 rounded-lg  ">
                <template v-for="tab in tabs" :key="tab.id">
                  <!---  tab-active-bg-lux  border lg:border -->
                  <button @click="activeTab = tab.id"
                    :class="activeTab === tab.id ? '  text-theme-secondary font-medium  ' : 'text-theme-tertiary '"
                    class=" font-medium  font-mono border-theme-lux py-1 lg:py-1.5 px-1.5 rounded-md text-xs transition-all duration-200">
                    {{ tab.name }}
                  </button>
                </template>
              </div>
            </div>

            <appLogo class=" hidden lg:flex " />

            <div class=" lg:w-1/3  justify-end text-right flex items-center ">
              <!-- 
              <template v-if="!wallet">
                <launchAppButton :balance="0" />
              </template> -->
              <!-- v-if="!wallet" -->
              <template v-if="!wallet">
                <ConnectWalletButton :balance="0" />
              </template>
              <template v-if="wallet">
                <DropdownTraderProfile :wallet="wallet" :dropdown="{}" />
              </template>
            </div>
          </div>



          <!-- bg-svg-rep  animated-gradient-path -->
          <div v-if="!heroHidden && activeTab === 'fi-agents'"
            :class="[PATTERNS.P4, agentsLoaded == 0 ? 'h-[490px] lg:h-[590px]' : '']"
            class="   shadow-lg border rounded bg-columns  w-full lg:p-0 h-[390px] lg:h-[420px] p-0 mt-0.5 relative -top-0.5 ">
            <div
              class=" pb-6   rounded-md  pt-0  h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-14.3rem)]  overflow-hidden -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
              <div class="  lg:p-5 lg:rounded  w-full  p-3  ">
                <div
                  class="  relative z-10 max-w-full mx-auto  lg:py-6 py-10 flex flex-row justify-between lg:flex-row items-center">
                  <!-- Left text -->
                  <div
                    class=" text-ui-neutral-300 justify-start  w-full max-w-[300px] lg:max-w-[500px]  lg:w-1/2 text-left">
                    <h1
                      class=" lg:mt-8 w-[420px] font-mono text-xl lg:text-2xl md:text-xl font-extrabold leading-tight tracking-tight">
                      Your Autonomous <br />
                      DEFI-AI Workers,<br />
                    </h1>
                    <p class=" font-semibold text-ui-neutral-400 font-mono mt-6 text-lg lg:text-lg  max-w-xl">
                      Secure & easy way to run AI agents that trade for you on Solana, but only you can
                      withdraw your
                      funds.
                    </p>
                    <p class=" text-ui-neutral-400 font-mono mt-4 text-[12px] lg:text-md  max-w-md">
                      Executes faster. It doesn't touch your funds. Trust the code.
                    </p>
                    <p class=" font-mono mt-4 text-[12px] lg:text-md text-white/70 max-w-md">
                      <button @click="heroHidden = true"
                        class=" border border-theme-layout text-ui-neutral-400 flex items-center rounded font-bold  px-8 py-3 text-[12px]  transition-all duration-200">
                        yeah, COUNT ME IN! <svg class=" ml-3 inline-flex w-4 h-4 " xmlns="http://www.w3.org/2000/svg"
                          fill="none" viewBox="0 0 24 24" stroke-width="2.1" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>

                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- border -->
          <div v-if="activeTab === 'build-intent'"
            class=" border overflow-hidden rounded-tl-md rounded-tr-md  rounded bg-columns  w-full lg:p-0   p-0 mt-0.5 relative -top-0.5 ">
            <agentBuildInline />
          </div>

          <div v-if="activeTab === 'create-agent'" :class="PATTERNS.P4"
            class="  border rounded bg-columns  w-full lg:p-0   p-0 mt-0.5 relative -top-0.5 ">
            <agentCreateInline />
          </div>





          <!-- !heroHidden &&  {{ vaults ? vaults[0] : null }} -->
          <div v-if="vaults && activeTab === 'fi-agents'" :class="PATTERNS.P4"
            class=" border rounded bg-columns  w-full lg:p-0  lg:h-[540px] p-0 mt-0.5 relative -top-0.5 ">
            <agentsPublic v-if="vaults" :vaults="vaults" />
          </div>



          <div v-if="false && heroHidden && activeTab === 'fi-agents'" :class="PATTERNS.P4"
            class=" border rounded bg-columns  w-full lg:p-0 h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-7.3rem)] p-0 mt-0.5 relative -top-0.5 ">
            <Vaults />
          </div>

        </div>
        <!-- ========== FOOTER ========== v-if="activeTab !== 'create-agent'" bg-columns z-50  border-t  -->
        <footer v-if="activeTab !== 'chat'"
          class=" hidden lg:block z-50 font-mono bottom-0 fixed w-[calc(100vw)]  px-1 px-0  lg:px-1">
          <div
            class=" px-1 lg:px-3 rounded bg-columns border py-1 pb-2 lg:pb-4 lg:py-2  border-gray-200 dark:border-neutral-700">
            <div class="  flex flex-wrap justify-between items-center gap-2">

              <div>
                <!-- <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                  <span class=" opacity-60 "> </span> <span class=" opacity-60 ">built by</span>
                  Winner <span class=" opacity-60 ">on</span> <span class=" relative -bottom-[2px] inline-flex"
                    v-html="solanaLogo"></span>
                </p> -->
                <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                  <span class=" opacity-60 ">
                  </span> <span class="   ">


                    2026
                  </span>
                  Lutria.xyz
                </p>
              </div>
              <div class=" hidden lg:block ">
                <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                  <span class=" opacity-60 "> </span> <span class=" opacity-60 ">Credits</span>
                  Solana, SuperteamNG
                </p>
              </div>
              <!-- End Col -->
              <!-- List hidden lg:block -->
              <ul class=" flex flex-wrap items-center">
                <!-- <li
                  class="inline-block relative pe-4 text-xs last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-1.5 before:-translate-y-1/2 before:size-[3px] before:rounded-full before:bg-gray-400 dark:text-neutral-500 dark:before:bg-neutral-600">
                  <a class="text-xs text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
                    href="#">
                    Solana
                  </a>
                </li>

                <li
                  class="inline-block relative pe-4 text-xs last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-1.5 before:-translate-y-1/2 before:size-[3px] before:rounded-full before:bg-gray-400 dark:text-neutral-500 dark:before:bg-neutral-600">
                  <a class="text-xs text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
                    href="#">
                    X (Twitter)
                  </a>
                </li> -->

                <template v-if="!wallet">
                  <Setting />
                </template>
                <li class="inline-block pe-2 text-xs">
                  <a class="text-[11px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
                    href="#">
                    Privacy
                  </a>
                </li>
                <li class="inline-block pe-2 text-xs">
                  <a class="text-[11px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
                    href="#">
                    Github
                  </a>
                </li>

              </ul>
              <!-- End List -->
            </div>
          </div>
        </footer>
        <!-- ========== END FOOTER ========== -->

      </div>
    </div>
  </div>




</template>
<script>


import agentCreateChat from "@/vault.components/design.v2/agent.create.chat.vue";


import agentBuildInline from "@/vault.components/design.v2/agent.build.inline.vue";
import agentCreateInline from "@/vault.components/design.v2/agent.create.inline.vue";
import appLogo from "@/vault.components/design.v2/app.logo.vue";
import agentsPublic from "@/vault.components/design.v2/agents.public.vue";
import auditing from "@/vault.components/auditing.vue";
import launchAppButton from "@/vault.components/micros/launch.app.button.vue";
import Setting from "../vault.components/micros/dropdown.settings.vue"
import { vaultStore } from "@/stores/vaults.js";
import { walletStore } from "@/stores/wallet.js";
import { themeStore } from "@/stores/theme";
import Vaults from "../vault.components/vaults.vue"
import DropdownTraderProfile from "../vault.components/micros/dropdown.trader.profile.vue"
import ConnectWalletButton from "../vault.components/micros/connect.wallet.button.vue"
/*
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable'
*/
//import { useMintStore } from '@/stores/mint';

export default {
  watch: {
    '$route': function (newRoute, oldRoute) {
      if (newRoute.params.mint !== oldRoute.params.mint) {
        setTimeout(async () => {
          console.log('Route parameter changed:', newRoute.params.mint);
          // this.updateView( newRoute.params.mint )
          this.loadMint(newRoute.params.mint);
        }, 50)
      }
    },
    wallet: {
      handler(newWallet) {
        //this.themeStateStore.setTheme(newTheme);
        this.wallet = newWallet;
      },
      immediate: true
    },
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
    tokenx: {
      type: Object,
      required: false,
    }
  },
  components: {


    agentCreateChat,
    agentBuildInline,
    agentCreateInline,
    appLogo,
    agentsPublic,
    auditing,
    launchAppButton,
    Setting,
    Vaults,
    DropdownTraderProfile,
    ConnectWalletButton,
  },
  data() {
    return {
      agentsLoaded: 0,
      heroHidden: true,
      mobileMenu: false,
      solanaLogo: `<svg class=" w-3 h-3 " version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 viewBox="0 0 397.7 311.7" style="enable-background:new 0 0 397.7 311.7;" xml:space="preserve">
<style type="text/css">
	.st0{fill:url(#SVGID_1_);}
	.st1{fill:url(#SVGID_2_);}
	.st2{fill:url(#SVGID_3_);}
</style>
<linearGradient id="SVGID_1_" gradientUnits="userSpaceOnUse" x1="360.8791" y1="351.4553" x2="141.213" y2="-69.2936" gradientTransform="matrix(1 0 0 -1 0 314)">
	<stop  offset="0" style="stop-color:#00FFA3"/>
	<stop  offset="1" style="stop-color:#DC1FFF"/>
</linearGradient>
<path class="st0" d="M64.6,237.9c2.4-2.4,5.7-3.8,9.2-3.8h317.4c5.8,0,8.7,7,4.6,11.1l-62.7,62.7c-2.4,2.4-5.7,3.8-9.2,3.8H6.5
	c-5.8,0-8.7-7-4.6-11.1L64.6,237.9z"/>
<linearGradient id="SVGID_2_" gradientUnits="userSpaceOnUse" x1="264.8291" y1="401.6014" x2="45.163" y2="-19.1475" gradientTransform="matrix(1 0 0 -1 0 314)">
	<stop  offset="0" style="stop-color:#00FFA3"/>
	<stop  offset="1" style="stop-color:#DC1FFF"/>
</linearGradient>
<path class="st1" d="M64.6,3.8C67.1,1.4,70.4,0,73.8,0h317.4c5.8,0,8.7,7,4.6,11.1l-62.7,62.7c-2.4,2.4-5.7,3.8-9.2,3.8H6.5
	c-5.8,0-8.7-7-4.6-11.1L64.6,3.8z"/>
<linearGradient id="SVGID_3_" gradientUnits="userSpaceOnUse" x1="312.5484" y1="376.688" x2="92.8822" y2="-44.061" gradientTransform="matrix(1 0 0 -1 0 314)">
	<stop  offset="0" style="stop-color:#00FFA3"/>
	<stop  offset="1" style="stop-color:#DC1FFF"/>
</linearGradient>
<path class="st2" d="M333.1,120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8,0-8.7,7-4.6,11.1l62.7,62.7c2.4,2.4,5.7,3.8,9.2,3.8h317.4
	c5.8,0,8.7-7,4.6-11.1L333.1,120.1z"/>
</svg>
`,
      vaultStateStore: vaultStore(),
      walletStateStore: walletStore(),
      themeStateStore: themeStore(),
      wallet: null,
      token: true,
      activeTab: 'build-intent', // backtest,  trade
      tabs: [

        {
          id: 'fi-agents', name: 'FI-Agents',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },

        {
          id: 'create-agent', name: 'Create Agent',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },
        {
          id: 'build-intent', name: 'Build Intent',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },
        {
          id: 'faqs', name: 'FAQS',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },


        /*
           {
          id: 'claim', name: 'How it works',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },

        {
          id: 'swap', name: 'Swap',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },
     
        
        {
          id: 'vaults', name: 'Vaults',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },
        {
          id: 'portfolio', name: 'Portfolio',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },
        */
        {
          id: 'docs', name: 'Docs',
          icon: `
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>       
          `,
          count: 0
        },

      ],
      layout: {
        visibleMember: '1_1',
      },
      selectedDropdowns: {
        symbol: 0,
        timeframe: 0,
        exchange: 0,
      },
      spacing: ' space-x-0 space-y-0  p-0 py-[1px] ',
      rounded: '  ',
      BACKTEST_CHART_DATA: [],
      timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
      symbols: ["BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD"],
      backtest: {},
      config: {
        symbol: "BTCUSD",
        timeframe: "M15",
        initialBalance: 1000,
        minimumVolume: 0.05,
        trendTradingEnabled: true,
        startDate: "2024-10-01T00:00:00",
        endDate: "2024-10-12T00:00:00",
        maxOpenTrades: 3,
        maxDrawdown: 60,
        advanced: {
          maxDailyDrawdown: 5,
          profitTarget: 10,
          newsDistance: 155,
        }
      },
      mint: '',
      strategy: {
        icon: 'https://example.com/icon1.png',
        mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
        symbol: 'High rewarrd day trader',
        metadata: {
          website: 'm',
          twitter: 'm',
        },
        name: 'High rewarrd day trader',
        marketCapSol: 27.958993476234856,
        marketCapUsd: 0,
        liquidity: 100000,
        liquidityUsd: 555,
        holders: 1500,
        price: 1.23,
        priceChange: 5,
        signature: '',
        initialBuy: 0,
        solAmount: 0,
        timestamp: 1738692756712
      },
      token: {
        icon: 'https://example.com/icon1.png',
        mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
        symbol: 'BTCUSDT',
        metadata: {
          website: 'm',
          twitter: 'm',
        },
        name: 'BTC USDT',
        marketCapSol: 27.958993476234856,
        marketCapUsd: 0,
        liquidity: 100000,
        liquidityUsd: 555,
        holders: 1500,
        price: 1.23,
        priceChange: 5,
        signature: '',
        initialBuy: 0,
        solAmount: 0,
        timestamp: 1738692756712
      },
      tradeType: 'buy',
      logsViewing: 'logs',
      backtestViewing: 'backtesting',
      tradeAmount: '',
      slippage: 1,
      presets: {
        buy: [0.01, 0.1, 0.5, 1, 2, 5, 10],
        sell: [10, 25, 50, 80, 100],
      },
      resultAvailable: false,
      result: {},
      performance: {},
      slippagePresets: [0.5, 1, 2, 3],
      selectedPeriodPx: '1m',
      selectedTradeView: 'Performance',
      selectedPeriodChart: '1m',
      periodsChart: ["1m", "5m", "15m", "30m",], //   "1h", "4h", "12h", "1D"
      periods: ["1m", "5m", "1h", "6h", "24h"],
      tradeViews: ["Positions", "History", "Ai Insights"],
      sortBy: 'mcap',
      newTokens: [
        {
          icon: 'https://example.com/icon1.png',
          mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
          symbol: 'COINAI',
          name: 'CoinArt',
          marketCapSol: 27.958993476234856,
          liquidity: 100000,
          holders: 1500,
          price: 1.23,
          priceChange: 5,
          signature: '',
          initialBuy: 0,
          solAmount: 0,
          timestamp: 1738692756712
        },

      ],
      marketCapTokens: [], // Populate this with realistic data as needed
      trades: [], // Populate this with realistic data as needed
      mints: {},
      volume: 0.01,
      lotSizes: [0.01, 0.05, 0.1, 0.5, 1.0],
      stopLoss: null,
      takeProfit: null,
      orderType: 'market',
      spread: 1.2,
      searchMarket: '',
      selectedMarketType: 'all',
      marketTypes: ['all', 'forex', 'crypto', 'indices', 'commodities'],
      // markets: [
      //     { symbol: 'EUR/USD', type: 'forex', price: '1.0932', bid: '1.0930', ask: '1.0934', change: 0.12, spread: 2 },
      //     { symbol: 'GBP/USD', type: 'forex', price: '1.2645', bid: '1.2643', ask: '1.2647', change: -0.08, spread: 2 },
      //     { symbol: 'USD/JPY', type: 'forex', price: '148.12', bid: '148.10', ask: '148.14', change: 0.25, spread: 4 },
      //     { symbol: 'BTC/USD', type: 'crypto', price: '52145', bid: '52140', ask: '52150', change: 1.45, spread: 10 },
      //     { symbol: 'ETH/USD', type: 'crypto', price: '3245', bid: '3244', ask: '3246', change: 2.1, spread: 2 },
      //     { symbol: 'XAU/USD', type: 'commodities', price: '2024.50', bid: '2024.45', ask: '2024.55', change: -0.32, spread: 10 },
      //     { symbol: 'US30', type: 'indices', price: '38892', bid: '38890', ask: '38894', change: 0.75, spread: 4 },
      //     { symbol: 'NAS100', type: 'indices', price: '17892', bid: '17890', ask: '17894', change: 1.2, spread: 4 },
      // ],
      selectedChartLayout: 'single',
      chartLayouts: {
        'single': { name: 'Single Chart', layout: [[1]], imageUrl: '/layout-icons/single.png' },
        'two_vertical': { name: 'Two Vertical', layout: [[1], [1]], imageUrl: '/layout-icons/two_vertical.png' },
        'two_horizontal': { name: 'Two Horizontal', layout: [[1, 1]], imageUrl: '/layout-icons/two_horizontal.png' },
        'three_vertical': { name: 'Three Vertical', layout: [[1], [1], [1]], imageUrl: '/layout-icons/three_vertical.png' },
        'three_horizontal': { name: 'Three Horizontal', layout: [[1, 1, 1]], imageUrl: '/layout-icons/three_horizontal.png' },
        'three_grid': { name: 'Three Grid', layout: [[1, 1], [1]], imageUrl: '/layout-icons/three_grid.png' },
        'four_grid': { name: 'Four Grid', layout: [[1, 1], [1, 1]], imageUrl: '/layout-icons/four_grid.png' },
        'four_vertical': { name: 'Four Vertical', layout: [[1], [1], [1], [1]], imageUrl: '/layout-icons/four_vertical.png' },
        'four_horizontal': { name: 'Four Horizontal', layout: [[1, 1, 1, 1]], imageUrl: '/layout-icons/four_horizontal.png' },
        'five_grid': { name: 'Five Grid', layout: [[1, 1, 1], [1, 1]], imageUrl: '/layout-icons/five_grid.png' },
        'six_grid': { name: 'Six Grid', layout: [[1, 1, 1], [1, 1, 1]], imageUrl: '/layout-icons/six_grid.png' },
        'eight_grid': { name: 'Eight Grid', layout: [[1, 1, 1, 1], [1, 1, 1, 1]], imageUrl: '/layout-icons/eight_grid.png' },
        'nine_grid': { name: 'Nine Grid', layout: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], imageUrl: '/layout-icons/nine_grid.png' },
        'twelve_grid': { name: 'Twelve Grid', layout: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], imageUrl: '/layout-icons/twelve_grid.png' },
        'sixteen_grid': { name: 'Sixteen Grid', layout: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], imageUrl: '/layout-icons/sixteen_grid.png' },
      },
    };
  },
  computed: {
    filteredMarkets() {
      return this.markets.filter(market => {
        const matchesSearch = market.symbol.toLowerCase().includes(this.searchMarket.toLowerCase());
        const matchesType = this.selectedMarketType === 'all' || market.type === this.selectedMarketType;
        return matchesSearch && matchesType;
      });
    }
  },
  methods: {


    formatMarketCap(value) {
      if (value >= 1_000_000_000) {
        return (value / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
      } else if (value >= 1_000_000) {
        return (value / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
      } else if (value >= 1_000) {
        return (value / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
      } else {
        return value.toString(); // Less than 1K, return as is
      }
    },
    calculateOutput() {
      // Implement your token output calculation
      return (this.tradeAmount * 1000).toFixed(2);
    },
    calculateImpact() {
      // Implement your price impact calculation
      return '0.05';
    },
    setPeriodChart(period) {
      this.selectedPeriodChart = period;
    },
    setPeriodPx(period) {
      this.selectedPeriodPx = period;
    },
    setTradeView(period) {
      this.selectedTradeView = period;
    },
    shortenAddress(address) {
      return `${address.slice(0, 4)}...${address.slice(-4)}`;
    },
    formatNumber(num) {
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2
      }).format(num);
    },
    formatTimeAgo(timestamp) {
      const minutes = Math.floor((Date.now() - timestamp) / 60000);
      return `${minutes}m ago`;
    },

    calculateMargin() {
      // Implement margin calculation based on your broker's requirements
      return (this.volume * 1000).toFixed(2)
    },
    setChartLayout(value) {
      this.selectedChartLayout = value;
    },

  },
  async mounted() {
    // Fetch data for marketCapTokens and trades if needed

    this.vaults = this.vaultStateStore.vaults;
    this.wallet = this.walletStateStore.wallet;
    this.agentsLoaded = this.vaults.length;
    // console.log('onload wallet ', this.wallet);
    // ----------- set vaults in store
    //this.vaultStateStore.setVaults(null);
    // this.vaults = this.vaultStateStore.vaults;


  }
};
</script>




<style scoped>
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  margin: 0;
}



/* Add your theme classes here */

/* 
.bg-svg {
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><line x1="0" y1="50" x2="200" y2="50" stroke="rgba(0,0,0,0.1)" stroke-width="1"/><line x1="80" y1="20" x2="80" y2="80" stroke="rgba(0,0,0,0.1)" stroke-width="1"/></svg>');
  background-repeat: repeat;
} */
.bg-svg-rep {
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="120"><line x1="0" y1="50" x2="200" y2="50" stroke="rgba(0,0,0,0.1)" stroke-width="1"/><line x1="80" y1="20" x2="80" y2="80" stroke="rgba(0,0,0,0.1)" stroke-width="1"/></svg>');
  background-repeat: repeat;
}

.bg-svg {
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="400"><line x1="0" y1="50" x2="300" y2="50" stroke="rgba(0,0,0,0.1)" stroke-width="1"/><line x1="80" y1="20" x2="80" y2="480" stroke="rgba(0,0,0,0.1)" stroke-width="1"/></svg>');
  background-repeat: no-repeat;
  background-position: right center;
}
</style>