<template>
  <div class=" pt-4 lg:pt-4 border-theme-layout  min-h-screen rounded-box lg:px-0 px-0 w-full overflow-scroll mt-0.5">


    <div v-if="false" style="
      background-image:
       repeating-linear-gradient(190.5deg, transparent, transparent 2px, rgba(107, 114, 128, 0.05) 2px, rgba(107, 114, 128, 0.05) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(112.5deg, transparent, transparent 2px, rgba(55, 65, 81, 0.04) 2px, rgba(55, 65, 81, 0.04) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(157.5deg, transparent, transparent 2px, rgba(31, 41, 55, 0.03) 2px, rgba(31, 41, 55, 0.03) 3px, transparent 3px, transparent 8px)
      
    " class=" flex justify-center px-2 lg:px-0 pt-1 lg:pt-1 mt-0.5  border-theme-layout  min-h-[100px] 
      lg:rounded-box  px-0 w-full overflow-scroll mt-0.5">

      <div class=" mr-1  flex items-center space-x-2 text-[10px]">
        <span class=" relative -left-1 bottom-0.5 w-[82px] h-[82px] inline-flex ">
          <span class=" text-theme-primary text-[20px] relative  top-[2px] ">
            <svg class=" opacity-70 w-[82px] h-[82px]   text-[15px] ml-0 " width="230" height="273"
              viewBox="0 0 230 273" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M43.6735 190.987C33.78 189.141 33.8869 177.155 43.8354 172.946L188.412 111.778C188.925 111.561 189.517 111.805 189.727 112.321L221.972 191.193C227.881 205.649 210.607 222.121 192.984 218.834L43.6735 190.987Z"
                fill="url(#paint0_linear_24_2)" />
              <path
                d="M11.3511 159.753C1.37414 157.704 1.31179 145.303 11.2583 141.089L156.738 79.4553L190.685 162.493C196.834 177.534 179.692 194.332 161.921 190.682L11.3511 159.753Z"
                fill="url(#paint1_linear_24_2)" fill-opacity="0.2" />
              <path
                d="M219.425 75.0644C229.151 76.4977 228.702 87.6495 218.75 91.8486L76.5196 150.808C74.4718 151.657 72.1242 150.679 71.2853 148.627L43.218 79.9715C37.7906 66.6957 55.3344 50.8819 72.6576 53.4349L219.425 75.0644Z"
                fill="#D9D9D9" />
              <defs>
                <linearGradient id="paint0_linear_24_2" x1="165.203" y1="144.9" x2="168.502" y2="199.836"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#F1F1F1" />
                  <stop offset="1" stop-color="#F2F2F2" />
                </linearGradient>
                <linearGradient id="paint1_linear_24_2" x1="178.185" y1="73.0358" x2="131.687" y2="138"
                  gradientUnits="userSpaceOnUse">
                  <stop />
                  <stop offset="1" stop-opacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </span>

        </span>
      </div>
    </div>


    <div v-if="false" class=" lg:mb-2 lg:mb-0.5 py-1 px-1 px-0">
      <!-- First Row of Filters -->
      <div class="px-0.5 lg:px-0 flex flex-col gap-2">
        <span class="flex justify-between items-center ">
          <div class="flex flex-wrap gap-1">
            <div class="ml-1 relative flex items-center min-w-[320px] lg:min-w-[650px] max-w-md">
              <span>Vaults</span>
            </div>
          </div>
          <!-- Actions -->
          <div v-if="false" class="ml-4 flex lg:mt-2 lg:mt-0 gap-2 pr-1.5">
            <!-- Performance Filter -->
            <div class=" hidden lg:block relative">
              <select v-model="filters.performance"
                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-layout focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[120px]">
                <option value="all">All Performance</option>
                <option value="profitable">Profitable</option>
                <option value="losing">Losing</option>
              </select>
              <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
              </svg>
            </div>
            <!-- Status Filter -->
            <div class="hidden lg:block relative">
              <select v-model="filters.status"
                class="h-7 pl-8 pr-3 bg-theme-primary rounded-md text-xs text-theme-primary border border-theme-lux focus:ring-2 focus:ring-gray-600 outline-none appearance-none min-w-[100px]">
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="closed">Closed</option>
              </select>
              <svg class="absolute left-2.5 top-1.5 w-4 h-4 text-theme-muted" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>

            <button @click="refreshVaults"
              class="inline-flex items-center h-[26px] px-1.5 text-[12px] text-theme-primary  border-theme-layout rounded-md hover:bg-theme-hover"
              :disabled="loading">
              <svg class="w-4 h-4 text-theme-tertiary" :class="{ 'animate-spin': loading }" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </span>
      </div>
    </div>

    <!-- bg-columns 
     style="
      background-image:
       repeating-linear-gradient(190.5deg, transparent, transparent 2px, rgba(107, 114, 128, 0.05) 2px, rgba(107, 114, 128, 0.05) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(112.5deg, transparent, transparent 2px, rgba(55, 65, 81, 0.04) 2px, rgba(55, 65, 81, 0.04) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(157.5deg, transparent, transparent 2px, rgba(31, 41, 55, 0.03) 2px, rgba(31, 41, 55, 0.03) 3px, transparent 3px, transparent 8px)
      
    "
    lg:border
    -->
    <div style="
      background-image:
       repeating-linear-gradient(190.5deg, transparent, transparent 2px, rgba(107, 114, 128, 0.05) 2px, rgba(107, 114, 128, 0.05) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(112.5deg, transparent, transparent 2px, rgba(55, 65, 81, 0.04) 2px, rgba(55, 65, 81, 0.04) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(157.5deg, transparent, transparent 2px, rgba(31, 41, 55, 0.03) 2px, rgba(31, 41, 55, 0.03) 3px, transparent 3px, transparent 8px)
      
    " class=" shadow-lg pb-4 lg:pb-4  h-[calc(100vh-3.3rem)] lg:h-[calc(100vh-8.3rem)]  px-[2px] lg:px-0 pt-1 lg:pt-1 mt-0.5  border-theme-layout  
      lg:rounded-box  px-0 w-full overflow-hidden mt-0.5">

      <div class=" flex flex-col justify-between pt-1 lg:pt-1 mt-1  border-theme-layout  h-full
     rounded bg-columns lg:rounded-box lg:px-3 px-0 w-full overflow-scroll mt-0.5">


        <div class="w-full border-theme-lux overflow-hidden">

          <!-- mobile search , desktop -->
          <div class=" px-1 lg:px-0 block  mb-1 border-theme-layout 
     gap-x-1 lg:h-[46px] items-center flex  px-0 w-full  mt-0.5">



            <div class=" w-full lg:mb-0.5 p-1 px-0">
              <!-- Search overflow-hidden -->
              <div
                class="overflow-hidden  h-[30px]  border-theme-layout  rounded-xl  shadow-lg border   ml-1 relative flex items-center min-w-[130px] lg:min-w-[450px] lg:max-w-md">
                <input v-model="filters.search" type="text" placeholder="Search by vault name ..." class="  font-medium w-full  h-full pl-9 pr-4 bg-theme-tertiary rounded-md 
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                <svg class="absolute left-1 w-4 h-4  lg:w-5 lg:h-5 text-theme-muted" xmlns="http://www.w3.org/2000/svg"
                  width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="m21 21-4.34-4.34" />
                  <circle cx="11" cy="11" r="8" />
                </svg>
              </div>
            </div>
            <div class=" border-theme-layout    rounded flex items-center justify-between">
              <div
                class=" border bg-theme-secondary rounded-xl border-theme-layout px-1 py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">

                <button @click="gainsPanel = 'all'"
                  :class="gainsPanel === 'all' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                  class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                  All
                </button>
                <button @click="gainsPanel = 'bull'"
                  :class="gainsPanel === 'bull' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                  class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                  Bull
                </button>
                <button @click="gainsPanel = 'bear'"
                  :class="gainsPanel === 'bear' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                  class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                  Bear
                </button>
                <!-- <button @click="primaryPanel = 'chat'"
                                            :class="primaryPanel === 'chat' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                            class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                                            Talk
                                            <svg class=" relative -top-[1px] inline-flex w-3 h-3 text-red-400 "
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97-1.94.284-3.916.455-5.922.505a.39.39 0 0 0-.266.112L8.78 21.53A.75.75 0 0 1 7.5 21v-3.955a48.842 48.842 0 0 1-2.652-.316c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </button> -->

              </div>
            </div>

            <div class="  lg:mb-0.5 p-1 px-0">
              <Create />
            </div>

          </div>


          <!-- Empty State -->
          <div v-if="filteredVaults.length === 0" class="overflow-x-auto lg:rounded-lg mt-1">
            <table class="w-full text-xs">
              <tr>
                <td colspan="7" class="px-4 py-8 text-center text-theme-muted">
                  <div class="flex flex-col items-center">
                    <svg class="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <p>No vaults found</p>
                  </div>
                </td>
              </tr>
            </table>
          </div>




          <!-- Loading State -->
          <template v-if="loading && filteredVaults.length > 0">
            <div v-for="i in 20" :key="i" :class="gridCols"
              class=" hidden grid divide-x-theme-lux animate-pulse border-b border-theme-lux">
              <div v-for="j in headers.length" :key="j" class="px-0.5 py-0.5">
                <div class="h-4 bg-theme-tertiary"></div>
              </div>
            </div>
            <div v-for="i in 2" :key="i" :class="gridCols"
              class="  lg:hidden grid  divide-x-theme-lux animate-pulse border-b border-theme-lux">
              <div v-for="j in 1" :key="j" class="  px-0.5 py-0.5">
                <div class=" w-full h-4 bg-theme-tertiary"></div>
              </div>
            </div>
          </template>


          <!-- mobile search , desktop -->
          <div class="  px-1 lg:px-0 block  mb-1 border-theme-layout 
     gap-x-1 lg:h-[46px] items-center flex  px-0 w-full  mt-0.5">
            <div class=" w-full lg:mb-0.5 p-1 px-0">
              <!-- Search overflow-hidden text-red-400 -->
              <div class="  px-3 lg:px-0.5 ">
                <span class="text-[12px]  text-theme-secondary mb-0 ">Protocol Vaults</span>
              </div>
            </div>
          </div>


          <!-- Header -->
          <div v-if="filteredVaults.length > 0" :class="gridCols"
            class=" hidden lg:grid  items-center font-normal text-[10px] text-theme-tertiary  border-theme-layout ">
            <div v-for="header in headers" :key="header" :class="[
              'py-1',
              header === 'Vault' ? 'pl-1 pr-2 text-left' :
                header === 'Description' ? 'px-2 text-left' :
                  ['ROI', 'TVL / Cap', 'Your Balance'].includes(header) ? 'px-2 text-right' :
                    ['Lockup / Locked Until', 'Age'].includes(header) ? 'px-2 text-left' :
                      'px-2 text-left']">
              <span>{{ header }}</span>
              <span class="opacity-80" v-if="header.includes('Balance')">(USDC)</span>
            </div>
          </div>


          <!-- Rows bg-theme-secondary -->
          <transition-group name="vault-animation" v-if="!loading">
            <template v-for="(vault, index) in paginatedVaults" :key="index">
              <div v-if="vault.ownedByProtocol" :class="[`${index / 2 > 1 ? 'bg-theme-secondary' : ''} `, gridCols]"
                @click="callback && callback(vault, index)"
                class="   hidden lg:grid  text-theme-secondary items-center text-xs  border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
                <div class="  gap-x-1 items-center flex pl-0.5 pr-2 py-1 text-left text-theme-primary">
                  <span v-if="false" class=" items-center flex ">
                    <div v-if="false" class="relative">
                      <div
                        class=" bg-theme-tertiary h-[26px] w-[26px] rounded overflow-hidden ring-[0px] ring-gray-600">
                        <span v-html="TRAvatar({ seed: `token${vault.name}` }, 'male')"></span>
                      </div>
                    </div>
                    <div v-if="false" class="   bg-[#666666] border-theme-layout rounded-[2px] h-5 w-5 ">
                      <span v-if="VTAvatar" class="  mx-auto  "
                        v-html="VTAvatar({ seed: vault.name }, 'female')"></span>
                    </div>
                  </span>
                  <span class="  "> {{ vault.name }}

                  </span>

                  <span class=" text-[10px] text-theme-tertiary">/ USDC</span>

                  <a v-if="false && vault.ownedByProtocol"
                    class=" lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-[1px]  text-blue-500   rounded-md "
                    href="#">

                    <svg class="inline-block size-3.5 self-center" xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M10.464 8.746c.227-.18.497-.311.786-.394v2.795a2.252 2.252 0 0 1-.786-.393c-.394-.313-.546-.681-.546-1.004 0-.323.152-.691.546-1.004ZM12.75 15.662v-2.824c.347.085.664.228.921.421.427.32.579.686.579.991 0 .305-.152.671-.579.991a2.534 2.534 0 0 1-.921.42Z" />
                      <path fill-rule="evenodd"
                        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v.816a3.836 3.836 0 0 0-1.72.756c-.712.566-1.112 1.35-1.112 2.178 0 .829.4 1.612 1.113 2.178.502.4 1.102.647 1.719.756v2.978a2.536 2.536 0 0 1-.921-.421l-.879-.66a.75.75 0 0 0-.9 1.2l.879.66c.533.4 1.169.645 1.821.75V18a.75.75 0 0 0 1.5 0v-.81a4.124 4.124 0 0 0 1.821-.749c.745-.559 1.179-1.344 1.179-2.191 0-.847-.434-1.632-1.179-2.191a4.122 4.122 0 0 0-1.821-.75V8.354c.29.082.559.213.786.393l.415.33a.75.75 0 0 0 .933-1.175l-.415-.33a3.836 3.836 0 0 0-1.719-.755V6Z"
                        clip-rule="evenodd" />
                    </svg>
                  </a>

                  <a v-if="vault.roi > 1000"
                    class=" lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-[1px] px-1 text-purple-200 bg-purple-500/70   rounded-md "
                    href="#">
                    <svg class="inline-block size-3.5 self-center" xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" fill="currentColor">
                      <path fill-rule="evenodd"
                        d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                        clip-rule="evenodd" />
                    </svg>
                  </a>



                </div>
                <div class="px-2 py-1 text-left">{{ vault.strategy == '' ? '-' : vault.strategy.substring(0, 40) }}{{
                  vault.strategy
                    && vault.strategy.length > 40 ? '...' : '' }}</div>
                <div class="px-2 py-1 text-right">
                  <span :class="vault.roi >= 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
                    {{ (vault.roi).toFixed(1) }}%
                  </span>
                </div>

                <div class="px-2 py-1 text-left">
                  {{ vault.lockedUpTime == 0 ? '-' : vault.lockedUpTime }} /
                  {{ ui && ui.getlockupTimeString ? ui.getlockupTimeString(vault.lockedUntil) : (vault.lockedUntil ?
                    'Locked'
                    :
                    'Unlocked') }}
                </div>
                <div class="px-2 py-1 text-right">{{ vault.tvl ? formatNumber(vault.tvl) : 0 }} / {{ vault.depositCap ?
                  formatNumber(vault.depositCap) : 0 }}

                  <div class=" ml-2 text-[7px]  radial-progress text-red-400 "
                    style="--value:70; --size:1.0rem; --thickness: 1.7px; " aria-valuenow="70" role="progressbar"></div>

                </div>
                <div class="px-2 py-1 text-right">
                  <span class="text-theme-primary font-medium">
                    ${{ vault.balance.toFixed(2) }}
                  </span>
                </div>
                <div class="px-2 py-1 text-left">
                  <span class="text-theme-muted text-[11px]">2 days</span>
                </div>
              </div>
            </template>

          </transition-group>


          <!-- mobile search , desktop -->
          <div class="  px-1 lg:px-0 block  mb-1 border-theme-layout 
     gap-x-1 lg:h-[46px] items-center flex  px-0 w-full  mt-0.5">
            <div class=" w-full lg:mb-0.5 p-1 px-0">
              <!-- Search overflow-hidden -->
              <div class="  px-3 lg:px-0.5 ">
                <span class="text-[12px]  text-theme-secondary mb-0 ">User Vaults</span>
              </div>
            </div>
          </div>

          <!-- Header -->
          <div v-if="filteredVaults.length > 0" :class="gridCols"
            class=" hidden lg:grid  items-center font-normal text-[10px] text-theme-tertiary  border-theme-layout ">
            <div v-for="header in headers" :key="header" :class="[
              'py-1',
              header === 'Vault' ? 'pl-1 pr-2 text-left' :
                header === 'Description' ? 'px-2 text-left' :
                  ['ROI', 'TVL / Cap', 'Your Balance'].includes(header) ? 'px-2 text-right' :
                    ['Lockup / Locked Until', 'Age'].includes(header) ? 'px-2 text-left' :
                      'px-2 text-left']">
              <span>{{ header }}</span>
              <span class="opacity-80" v-if="header.includes('Balance')">(USDC)</span>
            </div>
          </div>


          <transition-group name="vault-animation" v-if="!loading">
            <template v-for="(vault, index) in paginatedVaults" :key="index">
              <div v-if="!vault.ownedByProtocol" :class="[`${index / 2 > 1 ? 'bg-theme-secondary' : ''} `, gridCols]"
                @click="callback && callback(vault, index)"
                class="   hidden lg:grid  text-theme-secondary items-center text-xs  border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">
                <div class="  gap-x-2 items-center flex pl-0.5 pr-2 py-1 text-left text-theme-primary">
                  <span v-if="false" class=" items-center flex ">
                    <div v-if="false" class="relative">
                      <div
                        class=" bg-theme-tertiary h-[26px] w-[26px] rounded overflow-hidden ring-[0px] ring-gray-600">
                        <span v-html="TRAvatar({ seed: `token${vault.name}` }, 'male')"></span>
                      </div>
                    </div>
                    <div v-if="false" class="   bg-[#666666] border-theme-layout rounded-[2px] h-5 w-5 ">
                      <span v-if="VTAvatar" class="  mx-auto  "
                        v-html="VTAvatar({ seed: vault.name }, 'female')"></span>
                    </div>
                  </span>
                  <span class="  "> {{ vault.name }}</span>

                  <span class=" text-[10px] text-theme-tertiary"> / USDC</span>

                  <a v-if="vault.roi > 1000"
                    class=" lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-[1px] px-1 text-purple-200 bg-purple-500/70   rounded-md "
                    href="#">
                    <svg class="inline-block size-3.5 self-center" xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" fill="currentColor">
                      <path fill-rule="evenodd"
                        d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                        clip-rule="evenodd" />
                    </svg>
                  </a>



                </div>
                <div class="px-2 py-1 text-left">{{ vault.strategy == '' ? '-' : vault.strategy.substring(0, 40) }}{{
                  vault.strategy
                    && vault.strategy.length > 40 ? '...' : '' }}</div>
                <div class="px-2 py-1 text-right">
                  <span :class="vault.roi >= 0 ? 'text-[#329a75] font-medium' : 'text-[#b04b48] font-medium'">
                    {{ (vault.roi).toFixed(1) }}%
                  </span>
                </div>

                <div class="px-2 py-1 text-left">
                  {{ vault.lockedUpTime == 0 ? '-' : vault.lockedUpTime }} /
                  {{ ui && ui.getlockupTimeString ? ui.getlockupTimeString(vault.lockedUntil) : (vault.lockedUntil ?
                    'Locked'
                    :
                    'Unlocked') }}
                </div>
                <div class="px-2 py-1 text-right">{{ vault.tvl ? formatNumber(vault.tvl) : 0 }} / {{ vault.depositCap ?
                  formatNumber(vault.depositCap) : 0 }}

                  <div class=" ml-2 text-[7px]  radial-progress text-red-400 "
                    style="--value:70; --size:1.0rem; --thickness: 1.7px; " aria-valuenow="70" role="progressbar"></div>

                </div>
                <div class="px-2 py-1 text-right">
                  <span class="text-theme-primary font-medium">
                    ${{ vault.balance.toFixed(2) }}
                  </span>
                </div>
                <div class="px-2 py-1 text-left">
                  <span class="text-theme-muted text-[11px]">2 days</span>
                </div>
              </div>
            </template>

          </transition-group>


          <!--  -->
          <transition-group class="  " name="vault-animation" v-if="!loading">
            <div v-for="(vault, index) in paginatedVaults" :key="index" :class="gridCols"
              @click="callback && callback(vault, index)"
              class="   h-[60px] lg:hidden  divide-x-theme-farm text-theme-secondary items-center text-xs border-b border-theme-layout hover:bg-theme-hover transition-all cursor-pointer">

              <div class="  gap-x-2 items-center flex pl-1.5 pr-0.5 py-1 text-left text-theme-primary">

                <div v-if="false" class="relative">
                  <div class=" bg-theme-tertiary h-[32px] w-[32px] rounded overflow-hidden ring-[0px] ring-gray-600">
                    <span v-html="TRAvatar({ seed: `token${vault.name}` }, 'male')"></span>
                  </div>
                </div>
                <span class=" w-full flex flex-col justify-start items-start ">
                  <span class=" w-full flex justify-between items-center ">
                    <span class="flex items-center ">
                      {{ vault.name }}
                      <span class=" text-[10px] text-theme-tertiary"> / SOL</span>
                    </span>
                    <span class="flex items-center ">

                      <div class="px-2 py-1 text-left">
                        {{ vault.lockedUpTime == 0 ? '-' : vault.lockedUpTime }} /
                        {{ ui && ui.getlockupTimeString ? ui.getlockupTimeString(vault.lockedUntil) : (vault.lockedUntil
                          ?
                          'Locked'
                          :
                          'Unlocked') }}
                      </div>
                    </span>


                  </span>
                  <span class=" w-full  flex justify-between ">

                    <span class="  flex  ">

                      <span class=" mt-0.5 flex space-x-[1px]  ">
                        <div
                          class=" bg-theme-tertiary mr-0.5 h-[20px] border-theme-lux rounded-md  px-2 py-1 text-right flex items-center ">
                          <span class="  mr-0.5 text-[11px] text-theme-tertiary">TVL</span>{{
                            vault.tvl ?
                              formatNumber(vault.tvl) : 0
                          }}
                        </div>
                        <div
                          class=" bg-theme-tertiary mr-1 h-[20px] border-theme-lux rounded-md  px-2 py-1 text-right flex items-center ">
                          <span class=" mr-0.5 text-[11px] text-theme-tertiary">CAP</span>{{ vault.depositCap ?
                            formatNumber(vault.depositCap) : 0 }}
                        </div>

                      </span>


                    </span>


                    <span class="  flex  ">

                      <span class=" items-center flex ">

                        <svg v-if="false" class=" mr-1  rounded-[4px] h-4 w-4 " width="240" height="240"
                          viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M185.89 66.8866C189.203 63.5733 194.335 63.7681 196.457 67.2763C198.753 71.0443 200.486 75.1156 201.72 79.3817C202.413 81.8069 201.611 84.6433 199.598 86.6571L134.696 151.559C130.777 155.479 125.904 158.185 120.729 159.29L115.336 160.437C110.182 161.563 105.266 164.271 101.368 168.169L51.5392 217.998C49.417 209.812 48.4857 204.29 55.134 197.641L185.89 66.8866ZM199.945 94.8475C202.111 92.6821 205.446 93.9384 205.23 96.7968C203.887 114.294 195.55 132.723 180.695 147.579C169.369 159.988 137.405 178.958 114.559 191.67C109.881 194.268 106.069 188.725 109.903 184.891L199.924 94.87L199.945 94.8475ZM170.081 40.6425C172.138 38.5853 175.17 38.1527 177.249 39.5819C181.58 42.5271 185.63 46.7932 187.709 51.9472C188.489 53.9394 187.817 56.3868 186.107 58.0975L116.202 128.001C112.283 131.92 107.41 134.628 102.235 135.732L96.8429 136.88C91.6891 138.006 86.7731 140.713 82.8752 144.61L39.759 187.726C37.6368 179.541 38.6547 172.07 45.3029 165.422L70.466 140.258L170.081 40.6425ZM140.455 28.2157C144.353 24.3178 149.94 22.8017 154.531 24.5341C157.412 25.6385 160.184 26.9815 162.804 28.5624C166.269 30.6414 166.442 35.7086 163.194 38.9569L99.2668 102.884C95.607 106.543 90.6257 108.493 85.8615 108.146C80.8592 107.778 75.5971 109.836 71.7209 113.712L36.7043 148.728C34.582 140.543 37.3324 131.339 43.9806 124.69L140.455 28.2157ZM130.215 21.9989C133.29 21.9558 134.481 25.6162 132.142 27.955L98.9445 61.1522L71.2258 88.872L64.1877 95.9091L53.4025 106.694C51.1503 108.946 47.8155 106.91 49.0715 104.052L59.5529 80.2313C60.1376 78.7804 60.7875 77.3076 61.5021 75.8134L61.5666 75.662C67.6084 62.8636 77.3323 49.285 86.4709 40.1464C101.132 25.4858 114.298 22.1505 130.215 21.9989Z"
                            fill="url(#paint0_linear_7728_54)" />
                          <defs>
                            <linearGradient id="paint0_linear_7728_54" x1="236.796" y1="22.2322" x2="67.9085"
                              y2="217.509" gradientUnits="userSpaceOnUse">
                              <stop stop-color="#F5BD00" />
                              <stop offset="0.364891" stop-color="#F54B00" />
                              <stop offset="1" stop-color="#6E45FF" />
                            </linearGradient>
                          </defs>
                        </svg>

                      </span>


                      <div class="px-0.5 py-1 text-right">
                        <span class="text-theme-primary font-medium">
                          ${{ vault.balance.toLocaleString() }}
                        </span>
                      </div>

                      <div class="px-2 py-1 text-right font-semibold ">
                        <span :class="vault.roi >= 0 ? 'text-[#0ae790] ' : 'text-[#b04b48]'">
                          {{ (vault.roi).toFixed(1) }}%
                        </span>
                      </div>

                      <div v-if="false"
                        class=" mr-0.5 h-[20px] border-theme-lux rounded-md border px-2 py-1 text-right flex items-center ">
                        <span class=" mr-0.5 text-[11px] text-theme-tertiary">TVL</span>{{ vault.tvl ?
                          formatNumber(vault.tvl) : 0
                        }}
                      </div>

                      <div v-if="false"
                        class=" mr-1 h-[20px] border-theme-lux rounded-md border px-2 py-1 text-right flex items-center ">
                        <span class=" mr-0.5 text-[11px] text-theme-tertiary">CAP</span>{{ vault.depositCap ?
                          formatNumber(vault.depositCap) : 0 }}


                      </div>
                      <div class=" ml-1 relative -bottom-[4.8px] mr-2 text-[7px]  radial-progress text-red-400 "
                        style="--value:70; --size:0.8rem; --thickness: 1.7px; " aria-valuenow="70" role="progressbar">
                      </div>

                    </span>


                  </span>

                </span>
              </div>

            </div>
          </transition-group>

        </div>

        <!-- Pagination -->
        <div v-if="filteredVaults.length > 0"
          class=" mb-2 px-2 mt-2 rounded-lg lg:bg-layout lg:w-full  lg:bottom-3 bottom-0 right-1 w-full lg:right-0 flex items-center justify-between px-0 py-1  border-theme-layout">
          <div class="flex lg:pl-1 items-center text-[11px] text-theme-muted">
            <span>Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredVaults.length) }} of {{
              filteredVaults.length }}
              farms 🎉</span>
          </div>
          <div class="flex items-center space-x-2">
            <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1"
              class="px-1 py-1 text-sm border-theme-layout rounded-md hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>

            <div class="flex space-x-0.5">
              <button v-for="page in visiblePages" :key="page" @click="goToPage(page)" :class="[
                'px-2 py-0.5 text-[11px] border rounded-lg ',
                page === currentPage
                  ? 'border-theme-layout hover:bg-theme-hover text-theme-primary '
                  : 'border-theme-layout hover:bg-theme-hover text-theme-tertiary'
              ]">
                {{ page }}
              </button>
            </div>

            <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages"
              class="px-1 py-1 text-sm border-theme-layout rounded-md hover:bg-theme-hover disabled:opacity-50 disabled:cursor-not-allowed">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script>


import Create from './design.v2/create.vue';
export default {
  name: 'VaultTable',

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
    Create
  },
  async mounted() {
    this.vaults ? this.loading = false : this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 2400)
  },
  data() {
    return {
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
    }
  }
}
</script>

<style scoped>
.vault-animation-enter-active {
  transition: all 0.3s ease-out;
}

.vault-animation-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.vault-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>