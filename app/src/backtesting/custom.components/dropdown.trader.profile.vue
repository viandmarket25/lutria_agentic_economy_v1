<template>
    <div class="relative  ">
        <div ref="TRPR" :class="dropdownStates.traderProfile ? ` z-50` : ``" class="dropdown relative z-40  mb-0 ">
            <span tabindex="0" role="button" ref="closeTRPR" id="trader-profile-dropdown" type="button"
                class=" pr-2 w-full cursor-pointer py-1 px-1 inline-flex items-center gap-x-0.5 text-xs font-medium rounded-lg  text-gray-800 disabled:opacity-50 disabled:pointer-events-none">
                <div
                    class=" border border-theme-layout hover:border-theme-layout  mr-0 cursor-pointer ml-0.5 bg-theme-secondary overflow-hidden h-[20px] w-[20px] rounded-md">
                    <span v-if="TRAvatar" class=" mx-auto bg-purple-200 " v-html="TRAvatar({ seed: 'trader12334' }, 'female')"></span>
                </div>
            </span>

            <div :class="theme == 'dark' ? ' border border-theme-layout ' : ' border border-theme-layout'" tabindex="0"
                v-if="dropdownStates.traderProfile"
                class=" select-none absolute -mt-[4px] -ml-[146px] w-[180px]  h-[240px] overflow-y-scroll pb-3 z-50 bg-theme-primary flex flex-col p-1 py-1.5  rounded shadow ">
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
                                    <span class="text-[10px] font-medium text-theme-secondary "> {{ name
                                        }}Planted$eedfx</span>
                                    <span class="text-[10px] text-accent">12🔥</span>
                                </div>
                                <div class="flex items-center space-x-2 text-[10px]">
                                    <span class="text-zinc-500">free</span>
                                    <span class="text-zinc-500">•</span>
                                    <span class="text-zinc-400">62% wins</span>
                                </div>
                            </div>
                        </div>
                    </div>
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

                    <span 
                        class=" bg-purple-300 m-1 text-purple-700 cursor-pointer   hover:font-semibold rounded-md  py-0.5 flex px-3 mt-3 hover:shadow-sm ">
                       
                     

<svg class=" w-4 h-4 inline-flex mr-1 " width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M7 14.2466C7 10.2833 10.0959 7 14 7H26C29.9041 7 33 10.2833 33 14.2466V20.4104C33 24.3737 29.9041 27.657 26 27.657H20.4806L16.665 32.4243C15.7168 33.609 14 32.8043 14 31.4666V27.6986C14 27.6767 13.9931 27.6636 13.9878 27.657C10.0895 27.6501 7 24.3696 7 20.4104V14.2466ZM25 17.4951C25 18.3231 24.3284 18.9944 23.5 18.9944C22.6716 18.9944 22 18.3231 22 17.4951C22 16.667 22.6716 15.9958 23.5 15.9958C24.3284 15.9958 25 16.667 25 17.4951ZM16.5 18.9944C17.3284 18.9944 18 18.3231 18 17.4951C18 16.667 17.3284 15.9958 16.5 15.9958C15.6716 15.9958 15 16.667 15 17.4951C15 18.3231 15.6716 18.9944 16.5 18.9944Z" fill="currentColor"/>
</svg>

                        <span class=" text-[11px]  font-medium ">Algos are ruling☘️</span>
                    </span>

                    <span 
                        class=" m-1 text-theme-secondary cursor-pointer   hover:font-semibold rounded-lg  py-1.5 flex px-0 mt-2 hover:shadow-sm ">              
                        <svg class="text-theme-tertiary relative -top-[2px] w-5 h-5 inline-flex mr-1 " width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.4309 22.2824C13.499 20.8418 12.25 18.5129 12.25 15.9C12.25 11.5578 15.6992 8 20 8C24.3008 8 27.75 11.5578 27.75 15.9C27.75 18.547 26.4683 20.9025 24.4932 22.3382C26.4793 22.8542 27.8316 23.7387 28.6996 25.0039C29.3848 26.0027 29.6993 27.1475 29.8511 28.3185C30 29.4678 30 30.7196 30 31.9609V32C30 32.5523 29.5523 33 29 33H11C10.4477 33 10 32.5523 10 32V31.9622C9.99998 30.7197 9.99997 29.4562 10.1487 28.2922C10.3 27.1082 10.6132 25.9458 11.2964 24.9347C12.1541 23.6655 13.4851 22.7809 15.4309 22.2824Z" fill="currentColor"/>
</svg>
                        <span class=" text-[12px]  font-medium ">Settings</span>
                    </span>


                    <span :class="theme == 'dark' ? '  border-[#202020] ' : '  '"
                        class=" border-b border-theme-layout   w-full text-theme-primary cursor-pointer   hover:font-semibold  py-0.5 flex justify-between px-1.5 mt-1  ">
                       
                    </span>
                    <span v-if="false" :class="theme == 'dark' ? ' bg-red-400  ' : ' bg-red-100 '"
                        class="  text-theme-primary cursor-pointer   hover:font-semibold rounded-lg  py-1.5 flex px-3 mt-4 hover:shadow-sm ">

                        <svg class=" w-4 h-4 inline-flex mr-1 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="currentColor">
                            <path fill-rule="evenodd"
                                d="M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6ZM5.78 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 0 1.06l3 3a.75.75 0 0 0 1.06-1.06l-1.72-1.72H15a.75.75 0 0 0 0-1.5H4.06l1.72-1.72a.75.75 0 0 0 0-1.06Z"
                                clip-rule="evenodd" />
                        </svg>
                        <span class=" text-[12px]  font-medium ">Disconnect</span>
                    </span>

                    <span :class="theme == 'dark' ? ' bg-red-400  ' : ' bg-red-100 '"
                        class=" m-1 text-theme-primary cursor-pointer   hover:font-semibold rounded-lg  py-1.5 flex px-3 mt-3 hover:shadow-sm ">

                        <svg class=" w-4 h-4 inline-flex mr-1 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="currentColor">
                            <path fill-rule="evenodd"
                                d="M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6ZM5.78 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 0 1.06l3 3a.75.75 0 0 0 1.06-1.06l-1.72-1.72H15a.75.75 0 0 0 0-1.5H4.06l1.72-1.72a.75.75 0 0 0 0-1.06Z"
                                clip-rule="evenodd" />
                        </svg>
                        <span class=" text-[12px]  font-medium ">Log out</span>
                    </span>

                </div>
            </div>
        </div>

    </div>
</template>

<script>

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
    data() {
        return {
               chartStore: useChartStore(),
      themeStateStore: themeStore(),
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
        }
    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>