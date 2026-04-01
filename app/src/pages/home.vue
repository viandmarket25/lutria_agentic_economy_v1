<template>

  <div :class="PATTERNS.P4" class="  rounded-md select-none  h-screen overflow-hidden">

    <!--  Main Container -->
    <div v-if="token" class="  mb-10   w-full  lg:max-w-full lg:mx-auto p-0 ">
      <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
      <div class="  ">
        <!--  overflow-y-scroll Pair info Column border   md:rounded-xl  lg:rounded-xl     border-l  overflow-hidden -->


        <div v-if="token"
          class="  scrollbar-custom  border-theme-layout pb-10 lg:pb-12  pt-1 px-1 lg:px-1 w-full  space-y-0 rounded-md   h-[calc(100vh-0.4rem)]   flex  flex-col ">

          <div :class="PATTERNS.P4"
            class="  bg-columns border rounded-md w-full  my-0.5 mx-0 lg:mx-0    border-theme-layout   flex justify-between items-center mt-[0px] px-3 py-2 lg:py-1 lg:px-4   ">

            <header class=" gap-x-3    max-w-[160px]  lg:hidden relative flex flex-row justify-start  w-full py-0 ">
              <nav class="  px-0 sm:flex ">
                <div class=" flex items-center justify-start">
                  <div class="sm:hidden">
                    <button @click="mobileMenu = !mobileMenu" type="button"
                      class="hs-collapse-toggle relative size-9 flex justify-center items-center gap-x-2 rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover focus:outline-hidden focus:bg-layer-focus disabled:opacity-50 disabled:pointer-events-none"
                      id="hs-navbar-example-collapse" aria-expanded="false" aria-controls="hs-navbar-example"
                      aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-example">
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

              <a href="/app">
                <button @click="heroHidden = true"
                  class="  border-theme-layout text-ui-neutral-400 flex items-center rounded font-bold  px-6 py-3 text-[12px]  transition-all duration-200">
                  LAUNCH APP!
                </button>
              </a>

            </div>
          </div>



          <!-- <div :class="[PATTERNS.P4]"
            class="  bg-columns  border rounded-md w-full lg:p-0 h-[580px] lg:h-[590px] p-0 mt-0.5 relative -top-0.5 ">

            <span class=" rounded-lg  overflow-hidden"><video style=" height:100%;"
                class="   rounded-lg  overflow-hidden" src="../assets/videos/vid6.mov" autoplay /></span>
          </div> -->


          <!-- <agentIllustration /> -->

          <div
            class=" border rounded-md w-full lg:p-0 h-[580px] lg:h-[590px] p-0 mt-0.5 relative overflow-hidden">
     
 <span class=" opacity-60 left-0 right-0 mx-auto -bottom-20 flex items-center justify-center z-50 absolute h-[200px] w-[800px] max-w-[90vw]" v-html="robots"></span>

            <!-- Optional overlay content -->
            <div class="relative z-10 flex items-center justify-center h-full text-white">
              <div class="flex flex-col items-center">
                <h1
                  class="   text-ui-neutral-400  lg:mt-4 w-[420px] font-mono text-3xl lg:text-3xl md:text-xl font-extrabold leading-tight tracking-tight">
                  Let Ai Agents manage your Lifestyle,<br />
                </h1>
                <div class="mt-4 w-[420px] font-mono text-[11px] lg:text-[12px] tracking-[0.22em] text-ui-neutral-500 ">
                  <span class="typing-text font-bold">{{ typingText }}</span><span class="typing-cursor">|</span>
                </div>
              </div>
            </div>
    

          </div>
          <div
            class="    border rounded-md   w-full lg:p-0 h-[230px] lg:h-[230px] p-0 mt-0.5 relative -top-0.5 ">
            <div
              class=" pb-6   rounded-md  pt-0  h-[calc(100vh-8.3rem)] lg:h-[calc(100vh-14.3rem)]  overflow-hidden -mt-[1px] px-0 border-theme-lux w-full flex items-start justify-center pl-0.5">
              <div class="  lg:p-5 lg:rounded  w-full  p-3  ">
                <div
                  class="  relative z-10 max-w-full mx-auto  lg:py-0 py-10 flex flex-row justify-between lg:flex-row items-center">
                  <!-- Left text -->
                  <div
                    class=" text-ui-neutral-300 justify-start  w-full max-w-[360px] lg:max-w-[560px]  lg:w-1/2 text-left">
                    <h1
                      class="  text-ui-neutral-400 uppercase lg:mt-8 w-[420px] font-mono text-xl lg:text-2xl md:text-xl font-extrabold leading-tight tracking-tight">
                      Agentic economy,<br />
                    </h1>
                    <p class=" text-ui-neutral-400 font-semibold font-mono mt-4 text-[14px] lg:text-md  max-w-md">
                      DEFI-AI protocol / for Agents / on Solana
                    </p>
                  </div>
           
                </div>

        
              </div>
            </div>
          </div>




          <!-- <div :class="[]"
            class=" bg-columns  border rounded w-full lg:p-0 h-[280px] lg:h-[520px] p-0 mt-0.5 relative -top-0.5 ">
          </div> -->


        </div>


        <!-- ========== FOOTER ========== v-if="activeTab !== 'create-agent'" bg-columns z-50  border-t  -->
        <footer v-if="activeTab !== 'chat'" class="  z-50 font-mono bottom-0 fixed w-[calc(100vw)]  px-1 px-0  lg:px-1">
          <div
            class=" px-1 lg:px-3 rounded-md bg-columns border py-1 pb-2 lg:pb-4 lg:py-2  border-gray-200 dark:border-neutral-700">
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
              <!-- <div class=" hidden lg:block ">
                <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                  <span class=" opacity-60 "> </span> <span class=" opacity-60 ">Credits</span>
                  Solana, SuperteamNG
                </p>
              </div> -->
              <!-- End Col -->
              <!-- List hidden lg:block -->
              <ul class=" flex flex-wrap items-center">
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


import agentIllustration from "@/vault.components/design.v2/agent.illustration.vue";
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

    agentIllustration,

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
      robots:`
      <svg class=" w-[300px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1414 958" width="1414" height="958">
  <defs>
    <style>
      .ink{stroke:#6b6d76;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
      .soft{stroke:#8b8d95;stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}
      .fill-robot{fill:#f6f6f6}
      .fill-warm{fill:#dca98b}
      .fill-blue{fill:#7b9db5}
      .fill-gray{fill:#d8d6d2}
      .fill-floor{fill:#bfc2c8}
      .shadow{fill:#848799;opacity:.28}
    </style>
  </defs>

  <!-- left crowd -->
  <g opacity=".92">
    <g transform="translate(0,0)">
      <path d="M12 415 q18-30 54-26 q30 3 41 25 q-3 18-17 31 q-34 32-64 26 q-19-4-28-20 q-7-13 14-36z" class="fill-gray" opacity=".65"/>
      <path d="M3 414 c22-40 87-36 104 7" class="soft"/>
      <path d="M18 445 c16 10 66 8 82-8" class="soft"/>
      <circle cx="25" cy="408" r="17" class="fill-gray"/>
      <path d="M18 424 q14 11 23 0" class="soft"/>
      <path d="M10 438 q-4 25 0 75" class="soft"/>
      <path d="M44 438 q4 31 7 87" class="soft"/>
    </g>

    <g transform="translate(63,317)">
      <ellipse cx="69" cy="35" rx="31" ry="24" fill="#ddd8d0"/>
      <path d="M38 55 q29 15 63 0" class="soft"/>
      <path d="M22 85 q37-36 87-14 q23 12 31 42 q-17 78-17 135 q-18 10-45 10 q-30 0-55-9 q0-87-13-124 q-6-17 12-40z" fill="#e6d8ca"/>
      <path d="M16 90 q28 7 44 -14" class="soft"/>
      <path d="M134 99 q16 57 21 140" class="soft"/>
      <path d="M49 255 q-4 45 -2 90" class="soft"/>
      <path d="M104 258 q10 54 3 92" class="soft"/>
      <path d="M42 349 q31 6 56 0" class="soft"/>
    </g>

    <g transform="translate(145,330)">
      <ellipse cx="89" cy="31" rx="31" ry="24" fill="#c8c8c8"/>
      <path d="M57 54 q26 10 63 1" class="soft"/>
      <path d="M65 65 q24 6 51 2 q35 35 34 134 q-24 18-73 12 q-9-71 -12-148z" fill="#e5ddd2"/>
      <path d="M77 214 q-7 61 -6 131" class="soft"/>
      <path d="M130 213 q10 55 11 129" class="soft"/>
      <path d="M68 343 q31 5 61-1" class="soft"/>
    </g>

    <g transform="translate(287,353)">
      <ellipse cx="35" cy="25" rx="18" ry="17" fill="#808692"/>
      <path d="M18 41 q18 10 34 2" class="soft"/>
      <path d="M16 54 q24 12 41 0 q9 22 5 57 q-6 43 -22 72 q-30-11 -46-9 q2-54 4-120z" fill="#ccd0d4"/>
      <path d="M6 75 q-20 32 -9 82" class="soft"/>
      <path d="M18 180 q4 39 2 90" class="soft"/>
    </g>

    <g transform="translate(332,343)">
      <ellipse cx="38" cy="28" rx="22" ry="19" fill="#dad2c8"/>
      <path d="M16 49 q18 10 40 0" class="soft"/>
      <path d="M12 57 q13 2 25 0 q45 26 57 70 q12 44 -3 81 q-12 0-31-8 q-16-6-31-7 q-12-63 -17-136z" fill="#e0d1c7"/>
      <path d="M71 90 q34 17 55 56" class="soft"/>
      <path d="M39 194 q8 47 6 106" class="soft"/>
    </g>

    <g transform="translate(387,352)">
      <ellipse cx="25" cy="26" rx="18" ry="16" fill="#8f92a0"/>
      <path d="M8 46 q18 10 34 0" class="soft"/>
      <path d="M7 54 q12 3 20 0 q33 20 36 76 q3 38 -2 70 q-15 2-32 1 q-15-67 -22-147z" fill="#cfd3d9"/>
      <path d="M34 202 q9 59 9 108" class="soft"/>
    </g>
  </g>

  <!-- seated woman and bicycle -->
  <g opacity=".97">
    <ellipse cx="401" cy="716" rx="121" ry="30" class="shadow"/>
    <ellipse cx="558" cy="741" rx="111" ry="26" class="shadow"/>

    <!-- table + seated person -->
    <g transform="translate(497,485)">
      <ellipse cx="84" cy="18" rx="18" ry="12" fill="#c6cbd2"/>
      <path d="M70 33 q15 8 28 0" class="soft"/>
      <path d="M54 52 q44-22 74 18" class="soft"/>
      <path d="M42 90 q43-33 91-28 q26 3 55 25" class="soft"/>
      <path d="M74 122 q-18 61 -19 132" class="soft"/>
      <path d="M139 125 q26 50 37 109" class="soft"/>
      <path d="M126 74 q35 5 54 17 q7 33 -1 99" fill="#dfc0ad" opacity=".75"/>
      <path d="M58 66 q-1 28 11 59" class="soft"/>
    </g>

    <!-- seated woman -->
    <g transform="translate(330,430)">
      <ellipse cx="63" cy="41" rx="31" ry="28" fill="#d7d1ca"/>
      <path d="M37 57 q22 17 49 5" class="soft"/>
      <path d="M30 80 q11 8 32 5 q39 8 67 47 q7 46 -18 85 q-25 6-60-10 q-22-10-43-10 q-3-52 22-117z" fill="#ded0c4"/>
      <path d="M73 88 q-5 75 -34 120" class="soft"/>
      <path d="M97 155 q59 31 99 79" class="soft"/>
      <path d="M24 197 q-23 48 -8 117" class="soft"/>
      <path d="M72 203 q12 68 17 128" class="soft"/>
    </g>

    <!-- bicycle -->
    <g transform="translate(277,513)">
      <circle cx="55" cy="201" r="94" class="soft"/>
      <circle cx="241" cy="214" r="70" class="soft"/>
      <circle cx="55" cy="201" r="10" class="soft"/>
      <circle cx="241" cy="214" r="9" class="soft"/>
      <path d="M55 201 L124 122 L176 201 L55 201" class="ink"/>
      <path d="M123 123 L155 84 L172 94" class="ink"/>
      <path d="M124 122 L208 95" class="ink"/>
      <path d="M176 201 L241 214" class="ink"/>
      <path d="M97 157 L152 233" class="ink"/>
      <path d="M121 120 L99 87" class="ink"/>
      <path d="M98 86 q25 0 48 5" class="ink"/>
      <path d="M176 201 L219 163 q11 -8 34 -8" class="ink"/>
      <path d="M224 161 q17 4 24 18" class="ink"/>
      <path d="M46 122 q17 76 9 79" class="soft" opacity=".3"/>
      <g opacity=".55">
        <path d="M55 201 L-12 156" class="soft"/>
        <path d="M55 201 L-31 208" class="soft"/>
        <path d="M55 201 L-2 272" class="soft"/>
        <path d="M55 201 L57 108" class="soft"/>
        <path d="M55 201 L116 123" class="soft"/>
        <path d="M55 201 L145 190" class="soft"/>
        <path d="M55 201 L123 264" class="soft"/>
        <path d="M55 201 L35 292" class="soft"/>
      </g>
      <g opacity=".35">
        <path d="M241 214 L184 175" class="soft"/>
        <path d="M241 214 L173 228" class="soft"/>
        <path d="M241 214 L198 272" class="soft"/>
        <path d="M241 214 L242 145" class="soft"/>
        <path d="M241 214 L287 171" class="soft"/>
        <path d="M241 214 L307 209" class="soft"/>
      </g>
      <path d="M90 273 q57 17 148 0" class="soft" opacity=".35"/>
    </g>
  </g>

  <!-- center robot -->
  <g transform="translate(602,216)">
    <ellipse cx="128" cy="628" rx="114" ry="24" class="shadow"/>
    <ellipse cx="190" cy="635" rx="78" ry="18" class="shadow"/>

    <!-- rear head ring -->
    <ellipse cx="164" cy="115" rx="90" ry="118" class="fill-robot" stroke="#6b6d76" stroke-width="1"/>
    <ellipse cx="164" cy="115" rx="82" ry="109" fill="#e8dcc6" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="78" cy="114" r="20" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="250" cy="114" r="20" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="78" cy="114" r="10" fill="#d9d3ca" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="250" cy="114" r="10" fill="#d9d3ca" stroke="#6b6d76" stroke-width="3"/>

    <!-- front head -->
    <path d="M65 172 q37-38 96-39 q64 0 103 47 v124 h-201 z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <ellipse cx="164" cy="171" rx="98" ry="39" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <ellipse cx="164" cy="171" rx="90" ry="31" fill="#e3c79e" stroke="none"/>
    <circle cx="67" cy="171" r="16" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="261" cy="171" r="16" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="67" cy="171" r="7" fill="#d4cfca" stroke="#6b6d76" stroke-width="2"/>
    <circle cx="261" cy="171" r="7" fill="#d4cfca" stroke="#6b6d76" stroke-width="2"/>

    <!-- neck -->
    <path d="M49 255 h230 v34 h-230 z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>

    <!-- torso -->
    <path d="M58 289 q8-30 38-37 h126 q31 7 39 37 v191 h-203 z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <rect x="126" y="320" width="76" height="108" rx="31" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M164 321 v107" class="soft"/>
    <path d="M134 380 q27 29 60 0" class="soft"/>
    <path d="M125 423 h78" class="soft"/>

    <!-- left torso panel -->
    <path d="M54 333 q-28 4 -43 42 v102 q4 11 17 12 h49 q22-2 35-19 v-87 q-2-43-58-50z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M84 360 q-15 23 -15 76" class="soft"/>

    <!-- arm / hand -->
    <path d="M248 401 q49 10 72 36 v143 h-94 q-3-100 22-179z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M220 486 h76" class="soft"/>
    <path d="M95 501 h162" class="soft"/>
    <g transform="translate(115,475)">
      <path d="M0 18 q13-28 39-22 l47 13 q23 8 29 29 q-2 19-17 23 q-25 7-39-4 l-17-13 q-3 16-18 24 q-17 8-28-2 q-11-10 4-27z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
      <path d="M55 18 q20 6 28 23" class="soft"/>
      <path d="M42 11 q-3 16 0 31" class="soft"/>
    </g>

    <!-- legs -->
    <path d="M137 480 q-7 78 -6 132 l-42 28 q-12-5-22-16 q20-103 31-151z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M184 480 q-5 82 -3 158 l67 0 q13-6 20-19 q-14-83 -38-147z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M82 623 q26-4 48 12 q19 15 21 33 q-1 11-19 16 h-55 q-17-3-28-13 q-7-10 6-24 q10-11 27-24z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M179 643 h53 q36 9 45 27 q6 13-9 18 h-71 q-17-2-24-15 q-3-11 6-30z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
  </g>

  <!-- big foreground robot -->
  <g transform="translate(913,110)">
    <ellipse cx="96" cy="760" rx="78" ry="16" class="shadow"/>

    <!-- head -->
    <path d="M-4 131 q-7-47 20-78 q23-26 55-26 q46 0 75 34 q27 31 26 74 v111 h-176 z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <!-- goggles -->
    <g>
      <ellipse cx="17" cy="76" rx="38" ry="31" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
      <ellipse cx="94" cy="88" rx="42" ry="34" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
      <path d="M49 84 q16-10 24-1" class="soft"/>
      <ellipse cx="17" cy="76" rx="27" ry="22" fill="#efe8d8" opacity=".95"/>
      <ellipse cx="94" cy="88" rx="30" ry="24" fill="#efe8d8" opacity=".95"/>
      <path d="M1 62 q11 8 18 24" class="soft" opacity=".4"/>
      <path d="M79 72 q13 8 20 25" class="soft" opacity=".4"/>
    </g>

    <!-- ears -->
    <circle cx="173" cy="122" r="30" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <circle cx="173" cy="122" r="15" fill="#d8d0c7" stroke="#6b6d76" stroke-width="3"/>

    <!-- mouth -->
    <path d="M18 192 h66 q9 0 9 8 v21 q0 7-9 7 h-66 q-8 0-8-7 v-21 q0-8 8-8z" fill="#f4efe6" stroke="#1e2024" stroke-width="3"/>
    <path d="M35 192 v36 M58 192 v36 M79 192 v36" stroke="#1e2024" stroke-width="3"/>

    <!-- neck -->
    <path d="M-44 255 h237 q31 2 33 26 v44 h-301 v-44 q3-24 31-26z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>

    <!-- torso -->
    <path d="M-66 325 h304 q31 3 40 36 v304 h-339 z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>

    <!-- side shoulder panel -->
    <path d="M181 331 q68 24 92 111 v180 h-64 q-18-72-52-113 q-45-52-105-69 v-34 q42-50 129-75z" class="fill-robot" opacity=".98" stroke="#6b6d76" stroke-width="3"/>

    <!-- arm front -->
    <path d="M96 431 q28 33 34 73 v171 q-4 18-18 28 h-71 q-17-6-19-26 v-160 q1-57 24-103z" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>
    <path d="M96 443 q-57 48 -72 152" class="soft"/>
    <rect x="18" y="683" width="112" height="119" rx="26" class="fill-robot" stroke="#6b6d76" stroke-width="3"/>

    <!-- torso seam -->
    <path d="M-66 530 h344" class="soft"/>
    <path d="M-10 478 q16-95 88-121" class="soft"/>
    <path d="M87 486 q78 32 94 111" class="soft"/>

    <!-- panel on chest -->
    <path d="M97 450 q16 19 26 59 v173 q0 16-14 25 l-52 0 q-16-5-19-23 v-154 q3-46 25-80z" class="soft"/>
    <path d="M46 520 q24 27 59 26" class="soft"/>
  </g>

  <!-- right crowd -->
  <g opacity=".88">
    <g transform="translate(1218,356)">
      <ellipse cx="34" cy="25" rx="20" ry="18" fill="#d4cbc0"/>
      <path d="M17 42 q19 13 33 2" class="soft"/>
      <path d="M14 54 q11 5 21 2 q38 28 46 85 q8 55 -2 99 q-16 6-33 2 q-21-78 -32-188z" fill="#e5d7c9"/>
      <path d="M69 87 q31 37 40 96" class="soft"/>
      <path d="M28 241 q9 44 13 120" class="soft"/>
    </g>
    <g transform="translate(1270,371)">
      <ellipse cx="69" cy="24" rx="25" ry="21" fill="#cdcfd6"/>
      <path d="M47 42 q18 10 41 1" class="soft"/>
      <path d="M40 55 q16 3 30 0 q48 28 74 56 q11 55 -2 112 q-22 1-42-8 q-15-57 -60-160z" fill="#de8f72" opacity=".85"/>
      <path d="M105 121 q34 15 60 52" class="soft"/>
      <path d="M55 214 q3 57 2 135" class="soft"/>
      <path d="M111 225 q8 67 8 137" class="soft"/>
    </g>
  </g>
</svg>
`,
      agentsLoaded: 0,
      heroHidden: true,
      mobileMenu: false,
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
          id: 'faqs', name: 'FAQS',
          icon: `    
            <svg  class="  w-7 h-7 inline-flex "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3763 8.09942C17.7081 7.95908 17.0203 7.99359 16.0098 8.04428L15.8841 8.05057L15.0186 8.09375C14.0352 8.1428 13.2402 8.18245 12.5954 8.26453C11.9304 8.34919 11.347 8.48702 10.8057 8.77369C9.93848 9.23295 9.23295 9.93848 8.77369 10.8057C8.48702 11.347 8.34919 11.9304 8.26453 12.5954C8.18245 13.2402 8.1428 14.0352 8.09375 15.0186L8.05057 15.8841L8.04428 16.0098C7.99359 17.0203 7.95908 17.7081 8.09942 18.3763C8.22307 18.9651 8.446 19.5312 8.75709 20.0503C9.10891 20.6374 9.60442 21.1327 10.3448 21.8728L10.4339 21.9618L17.0654 28.5933C17.895 29.4229 18.5585 30.0864 19.1361 30.581C19.7281 31.088 20.2933 31.4746 20.9444 31.7018C21.9877 32.0659 23.1126 32.0998 24.1577 31.7858C24.8169 31.5878 25.378 31.2197 25.9524 30.7366C26.5089 30.2684 27.1412 29.6361 27.9234 28.8539L28.854 27.9233C29.6361 27.1412 30.2684 26.5089 30.7366 25.9524C31.2197 25.378 31.5878 24.8169 31.7858 24.1577C32.0998 23.1126 32.0659 21.9877 31.7018 20.9444C31.4746 20.2933 31.088 19.7282 30.581 19.1361C30.1173 18.5946 29.5052 17.9776 28.7468 17.219L28.5932 17.0653L21.9618 10.4339L21.8728 10.3448C21.1327 9.60442 20.6374 9.1089 20.0503 8.75709C19.5312 8.446 18.9651 8.22307 18.3763 8.09942ZM13.2456 13.2456C14.0708 12.4204 15.3699 12.5108 16.145 13.2859C16.9201 14.061 17.0104 15.3601 16.1853 16.1853C15.3601 17.0104 14.061 16.9201 13.2859 16.145C12.5108 15.3699 12.4204 14.0708 13.2456 13.2456Z" fill="currentColor"/>
            </svg>
          `,
          count: 0
        },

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
      featureItems: [
        'Deposit funds into a Solana treasury',
        'Guardrails enforce limits & approvals',
        'Agents spend only what you allow',
        'Real-world tasks executed on your behalf',
        'Spend tracking and fund protection built-in'
      ],
      typingText: '',
      typingIndex: 0,
      typingCharIndex: 0,
      typingForward: true,
      typingTimer: null,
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
    startTyping() {
      if (this.typingTimer) return;
      this.runTyping();
    },
    stopTyping() {
      if (this.typingTimer) {
        clearTimeout(this.typingTimer);
        this.typingTimer = null;
      }
    },
    runTyping() {
      const current = this.featureItems[this.typingIndex] || '';
      if (this.typingForward) {
        this.typingCharIndex += 1;
        this.typingText = current.slice(0, this.typingCharIndex);
        if (this.typingCharIndex >= current.length) {
          this.typingForward = false;
          this.typingTimer = setTimeout(this.runTyping, 1200);
          return;
        }
        this.typingTimer = setTimeout(this.runTyping, 42);
      } else {
        this.typingCharIndex -= 1;
        this.typingText = current.slice(0, this.typingCharIndex);
        if (this.typingCharIndex <= 0) {
          this.typingForward = true;
          this.typingIndex = (this.typingIndex + 1) % this.featureItems.length;
          this.typingTimer = setTimeout(this.runTyping, 260);
          return;
        }
        this.typingTimer = setTimeout(this.runTyping, 18);
      }
    }



  },
  async mounted() {
    // Fetch data for marketCapTokens and trades if needed

    this.vaults = this.vaultStateStore.vaults;
    this.wallet = this.walletStateStore.wallet;
    this.agentsLoaded = this.vaults.length;

    this.startTyping();
  },
  beforeUnmount() {
    this.stopTyping();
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


.bg-svg-rep {
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="120"><line x1="0" y1="50" x2="200" y2="50" stroke="rgba(0,0,0,0.1)" stroke-width="1"/><line x1="80" y1="20" x2="80" y2="80" stroke="rgba(0,0,0,0.1)" stroke-width="1"/></svg>');
  background-repeat: repeat;
}

.bg-svg {
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="400"><line x1="0" y1="50" x2="300" y2="50" stroke="rgba(0,0,0,0.1)" stroke-width="1"/><line x1="80" y1="20" x2="80" y2="480" stroke="rgba(0,0,0,0.1)" stroke-width="1"/></svg>');
  background-repeat: no-repeat;
  background-position: right center;
}

.typing-cursor {
  display: inline-block;
  margin-left: 4px;
  color: rgba(148, 163, 184, 0.7);
  animation: typingBlink 1s steps(2, end) infinite;
}

@keyframes typingBlink {
  0%,
  100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}
</style>
