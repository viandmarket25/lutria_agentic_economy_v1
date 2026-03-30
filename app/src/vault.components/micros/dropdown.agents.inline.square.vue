<template>
    <div class="  relative  z-0 ">
        <ButtonGroup class="  w-full  rounded-xl lg:rounded-xl ">

            <DropdownMenu class=" w-full z-0  lg:rounded-xl ">
                <DropdownMenuTrigger as-child>
                    <div
                        class="  z-0   
                        w-full   mx-auto                                                                                                          
                       relative 
                        rounded-[10px] border-theme-table px-0 lg:py-1.5 h-[36px] text-theme-tertiary flex items-center space-x-0.5   ">
                        <div class="  w-full lg:mb-0.5 p-1 px-0">
                            <!-- Search overflow-hidden -->
                            <div
                                class=" rounded-md overflow-hidden  h-[36px]  border-theme-layout  shadow-sm border   relative flex items-center ">
                                <input v-model="search" type="text" placeholder="Search by agent name, id ..." class="  font-medium w-full  h-full pl-9 pr-4 bg-transparent 
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                                <svg class="absolute left-1 w-4 h-4  lg:w-5 lg:h-5 text-theme-muted"
                                    xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path d="m21 21-4.34-4.34" />
                                    <circle cx="11" cy="11" r="8" />
                                </svg>
                            </div>
                        </div>

                        <!-- <button class=" z-0 " variant="outline">
                            <ChevronDownIcon />
                        </button> -->
                    </div>
                </DropdownMenuTrigger>

                <!-- mt-0.5  py-3 -->
                <DropdownMenuContent align="start"
                    class="  mx-auto     border lg:px-0.5 lg:w-full w-screen pb-3 lg:ml-0 ml-0 -mt-10 lg:-mt-10 lg:[--radius:0.4rem]">
                    <DropdownMenuGroup class=" w-full  ">


                        <div class="  h-full flex flex-col  ">

                            <div
                                class=" mb-3 rounded-md overflow-hidden  h-[36px]  border-theme-layout  shadow-sm border   relative flex items-center ">
                                <input v-model="search" type="text" placeholder="Search by agent name, id ..." class="  font-medium w-full  h-full pl-9 pr-4 bg-transparent 
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                                <svg class="absolute left-1 w-4 h-4  lg:w-5 lg:h-5 text-theme-muted"
                                    xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path d="m21 21-4.34-4.34" />
                                    <circle cx="11" cy="11" r="8" />
                                </svg>
                            </div>

                            <div
                                class=" pt-2 justify-between w-[700px]  mb-1 pb-3  text-[10px] relative  border-theme-layout px-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                                <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                                    <span class="flex opacity-60 ">AGENTS <span
                                            class=" inline-flex left-[1.1px] relative flex items-center ">
                                            <svg class=" text-red-300 w-4 h-4" xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24" fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </span></span>
                                </p>
                                <div class="  h-full border-theme-layout    rounded flex items-center justify-between">
                                    <div
                                        class=" shadow-sm rounded relative  h-[30px]  bg-theme-secondary  border-theme-layout px-1 py-0  text-theme-tertiary flex items-center space-x-0.5   ">
                                        <button @click="gainsPanel = 'all'"
                                            :class="gainsPanel === 'all' ? '   border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                            class=" px-3 py-1 text-[11px] font-medium transition-all duration-200">
                                            ALL
                                        </button>
                                        <button @click="gainsPanel = 'bull'"
                                            :class="gainsPanel === 'bull' ? '  border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                            class="px-3 py-1 text-[11px] font-medium transition-all duration-200">
                                            BULL
                                        </button>
                                        <button @click="gainsPanel = 'bear'"
                                            :class="gainsPanel === 'bear' ? '  border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                            class="px-3 py-1 text-[11px] font-medium  transition-all duration-200">
                                            BEAR
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div
                                class=" py-1 border-t  h-[calc(100vh-24.3rem)] lg:h-[300px]  scrollbar-custom overflow-y-scroll flex flex-col  ">
                                <template v-for="(item, index) in dropdown.list" :key="index">
                                    <!-- border -->
                                    <DropdownMenuItem @click="[callback(item, index), dropdown.selected = index]"
                                        :class="index == dropdown.selected ? 'bg-theme-tertiary ' : ' '"
                                        class="  cursor-pointer py-2 lg:py-1.5  border-theme-layout  mb-0.5 lg:hover-opacity-70 px-2 lg:px-1 ">
                                        <span class=" font-mono  w-full flex flex-col justify-between ">
                                            <span class=" font-mono  w-full flex lg:flex-row flex-col justify-between ">
                                                <span class="  flex  ">
                                                    <span class=" cursor-pointer relative " v-html="item.icon"></span>
                                                    <span
                                                        class=" text-ui-neutral-300 text-[11px] ml-1.5 cursor-pointer relative font-semibold  ">
                                                        {{
                                                            item.name
                                                        }} </span> <span
                                                        class="  border px-1.5 text-[10px] ml-1.5 cursor-pointer relative font-medium text-purple-400 ">
                                                        SOL </span> <span
                                                        class="  border px-1.5 text-[10px] ml-1 cursor-pointer relative font-medium text-red-400 ">
                                                        MELANIA </span>
                                                </span>
                                                <span class="   flex lg:justify-end  ">
                                                    <span
                                                        class=" text-[10px] ml-1.5 lg:ml-8 cursor-pointer relative text-neutral-500 ">
                                                        70%/WR </span> <span
                                                        class=" text-[10px] ml-3 cursor-pointer relative text-neutral-500 ">
                                                        +45/ROI </span> <span
                                                        class=" text-[10px] ml-1 cursor-pointer relative text-neutral-500 ">
                                                        <agentCurveSnapshot />
                                                    </span>
                                                </span>
                                            </span>
                                            <span class=" font-mono  w-full flex justify-between ">
                                                <span class="  flex  ">


                                                    <span
                                                        class=" text-[10px] ml-1.5 cursor-pointer relative font-medium text-neutral-400 ">
                                                        {{ item.strategy }} </span>

                                                </span>
                                                <span class="   flex justify-end  ">
                                                    <span
                                                        class=" text-[11px] ml-8 cursor-pointer relative text-neutral-500 ">
                                                        {{
                                                            item.coin
                                                        }} </span>
                                                </span>
                                            </span>
                                        </span>


                                    </DropdownMenuItem>
                                </template>
                            </div>

                            <div
                                class=" mt-2 text-[10px] relative  border-theme-layout px-1 py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                                <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                                    <span class=" opacity-60 ">Agents you have created</span>
                                    20
                                </p>
                            </div>

                        </div>







                    </DropdownMenuGroup>
                </DropdownMenuContent>

            </DropdownMenu>
        </ButtonGroup>


    </div>
</template>



<script>

import agentCurveSnapshot from "../design.v2/agent.curve.snapshot.vue";

import tokens from "@/data/tokens";
import { AlertTriangleIcon, CheckIcon, ChevronDownIcon, CopyIcon, ShareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'


export default {
    props: {
        callback: {
            type: Function,
            required: false
        },
        dropdown: {
            type: Object,
            required: true
        },

    },
    components: {
        agentCurveSnapshot,
        AlertTriangleIcon, CheckIcon, ChevronDownIcon, CopyIcon, ShareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon,
        Button, ButtonGroup,
        DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger

    },
    data() {
        return {
            gainsPanel: 'all',
            search: '',
            searchQuery: '',
            showMessage: false,
            parentObject: {
                dropdownComponent: false
            }
        };
    },
    mounted() {
        this.GlobalDropdownHandler(
            this.$refs.DRP,
            this.$refs.closeDRP,
            this.parentObject,
            "dropdownComponent",
            {
                outside: true,
                trigger: true,
            }
        );
    },
    methods: {

        formatDate(date) {
            return new Date(date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        },
    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>