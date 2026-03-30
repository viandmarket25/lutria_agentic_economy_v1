<template>
    <div class="relative  z-0 ">
        <ButtonGroup class="   rounded-xl lg:rounded-xl ">

            <DropdownMenu class="z-0  lg:rounded-xl ">
                <DropdownMenuTrigger as-child>
                    <div
                        class="  z-0   
                        min-w-[70px]                                                                                                              
                       relative 
                        rounded-[10px] border-theme-table px-0 lg:py-1.5 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                        <button variant="outline"
                            class=" flex my-1 text-red-400 border-theme-layout    font-bold px-1 py-1 text-[11px]  rounded-lg transition-all duration-200">
                            <span v-if="false" class=" inline-flex relative "
                                v-html="dropdown.list[dropdown.selected].icon"></span>
                            <span class="  flex  ">
                                <span
                                    class=" text-[13px] ml-1.5 cursor-pointer relative font-semibold text-neutral-500 ">
                                    {{ dropdown.list[dropdown.selected].coin }} </span>
                            </span>
                        </button>
                        <button class=" z-0 " variant="outline">
                            <ChevronDownIcon />
                        </button>
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end"
                    class=" lg:px-0.5 bg-theme-secondary lg:w-full w-screen py-3 lg:ml-4 ml-0 mt-3 lg:mt-0 lg:rounded-box">
                    <DropdownMenuGroup class="  ">
                        <div
                            class="  pb-3  text-[10px] relative  border-theme-layout px-1 h-[20px] text-theme-tertiary flex items-center space-x-0.5   ">
                            <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                                <span class="flex opacity-60 ">Tokens <span
                                        class=" inline-flex left-[1.1px] relative flex items-center ">
                                        <svg class=" text-green-500 w-4 h-4" width="40" height="40" viewBox="0 0 40 40"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M28 17.4139L21.6657 15.3866C21.3438 15.2836 21.0168 15.5303 21.0168 15.8761V32.7936C21.0168 32.9414 21.1609 33.043 21.2899 32.9769L21.6818 32.7757C24.5797 31.2884 26.9335 28.8653 28.3916 25.8719C29.4492 23.7007 30 21.3018 30 18.8692V18.7155C30 18.2415 29.6833 17.8294 29.234 17.7185L28 17.4139Z"
                                                fill="currentColor" />
                                            <path
                                                d="M21.0168 12.2679C21.0168 12.7166 21.3012 13.1132 21.7188 13.2469L28 15.2571L29.3597 15.6647C29.6798 15.7606 30 15.5144 30 15.1725V12.1608C30 10.8289 29.1796 9.63826 27.9513 9.21273L21.6768 7.03898C21.3526 6.92669 21.0168 7.1739 21.0168 7.52475V12.2679Z"
                                                fill="currentColor" />
                                            <path
                                                d="M12 15.2635L18.3142 13.2462C18.7321 13.1127 19.0168 12.716 19.0168 12.2672V7.51314C19.0168 7.16229 18.6809 6.91508 18.3567 7.02737L12.0487 9.21273C10.8204 9.63826 10 10.8289 10 12.1608V15.1745C10 15.5159 10.3191 15.7619 10.6389 15.6671L12 15.2635Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.0168 15.875C19.0168 15.5293 18.6899 15.2826 18.368 15.3855L12 17.4199L10.7687 17.7201C10.3181 17.83 10 18.2428 10 18.7178V18.8692C10 21.3018 10.5508 23.7007 11.6084 25.8719C13.0665 28.8653 15.4203 31.2884 18.3182 32.7757L18.7101 32.9769C18.8553 33.0514 19.0168 32.9362 19.0168 32.7697V15.875Z"
                                                fill="currentColor" />
                                        </svg>
                                    </span></span>
                            </p>
                        </div>
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <DropdownMenuItem @click="[callback(item, index), dropdown.selected = index]"
                                :class="index == dropdown.selected ? 'bg-theme-tertiary ' : ' '"
                                class=" py-2 lg:py-1.5  border-theme-layout lg:rounded-0 mb-0.5 lg:hover-opacity-70 px-2 lg:px-1 ">
                                <span class="   w-full flex justify-between ">
                                    <span class="  flex  ">
                                        <span class=" cursor-pointer relative " v-html="item.icon"></span>
                                        <span class=" ml-1.5 cursor-pointer relative font-semibold text-neutral-500 ">
                                            {{
                                                item.name
                                            }} </span>
                                    </span>
                                    <span class="   flex justify-end  ">
                                        <span class=" text-[11px] ml-8 cursor-pointer relative text-neutral-500 "> {{
                                            item.coin
                                        }} </span>
                                    </span>
                                </span>
                            </DropdownMenuItem>
                        </template>
                        <div
                            class=" mt-2 text-[10px] relative  border-theme-layout px-1 py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                            <p v-if="false" class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                                <span class=" opacity-60 ">built by</span>
                                Winner
                            </p>
                        </div>
                    </DropdownMenuGroup>
                </DropdownMenuContent>


            </DropdownMenu>
        </ButtonGroup>


    </div>
</template>



<script>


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
        AlertTriangleIcon, CheckIcon, ChevronDownIcon, CopyIcon, ShareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon,
        Button, ButtonGroup,
        DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger

    },
    data() {
        return {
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