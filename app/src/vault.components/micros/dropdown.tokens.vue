<template>
    <div class="relative  z-0 ">
        <ButtonGroup class="   rounded-xl lg:rounded-xl ">

            <DropdownMenu class="z-0  lg:rounded-xl ">
                <DropdownMenuTrigger as-child>
                    <div
                        class="  z-0   
                        min-w-[120px]                                                                                                              
                       relative 
                        rounded-[10px] border-theme-table px-0 lg:py-1.5 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">
                        <button variant="outline"
                            class=" flex my-1 text-red-400 border-theme-layout    font-bold px-1 py-1 text-[11px]  rounded-lg transition-all duration-200">
                            <span class=" inline-flex relative " v-html="dropdown.list[dropdown.selected].icon"></span>
                            <span class="  flex  ">
                                <span
                                    class=" text-[13px] ml-1.5 cursor-pointer relative font-semibold text-neutral-300 ">
                                    {{ dropdown.list[dropdown.selected].coin }} </span>
                            </span>
                        </button>
                        <button class=" z-0 " variant="outline">
                            <ChevronDownIcon />
                        </button>
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end"
                    class=" lg:px-0.5 bg-theme-secondary lg:w-full w-screen py-3 lg:ml-4 ml-0 mt-3 lg:mt-0 lg:[--radius:0.8rem]">
                    <DropdownMenuGroup class="  ">
                        <div
                            class=" pb-3  text-[10px] relative  border-theme-layout px-1 h-[20px] text-theme-tertiary flex items-center space-x-0.5   ">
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
                                :class="index == dropdown.selected ? 'bg-neutral-800 ' : ' '"
                                class=" py-2 lg:py-1.5 border border-theme-layout lg:rounded mb-0.5 lg:hover-opacity-70 px-2 lg:px-1 ">
                                <span class=" font-mono  w-full flex justify-between ">
                                    <span class="  flex  ">
                                        <span class=" cursor-pointer relative " v-html="item.icon"></span>
                                        <span class=" ml-1.5 cursor-pointer relative font-semibold text-neutral-400 ">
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
                            <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                                <span class=" opacity-60 ">built by</span>
                                Winner
                            </p>
                        </div>
                    </DropdownMenuGroup>
                </DropdownMenuContent>


                <DropdownMenuContent v-if="false" align="end"
                    class=" lg:w-full w-screen py-3 lg:ml-4 ml-0 mt-3 lg:mt-0 [--radius:1rem]">
                    <DropdownMenuGroup>
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <DropdownMenuItem @click="[callback(item, index), dropdown.selected = index]"
                                :class="index == dropdown.selected ? 'bg-neutral-800 ' : ''"
                                class="  mb-0.5 lg:hover-opacity-70 px-2 lg:px-2 ">
                                <span class=" font-mono  w-full flex justify-between ">
                                    <span class="  flex  ">
                                        <span class=" cursor-pointer relative " v-html="item.icon"></span>
                                        <span class=" ml-1.5 cursor-pointer relative font-semibold text-neutral-400 ">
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
                            class=" relative  border-theme-layout px-1 py-1 h-[30px] text-theme-tertiary flex items-center space-x-0.5   ">

                        </div>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </ButtonGroup>

        <div v-if="false" ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``"
            class=" w-full dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeDRP" id="article-type-dropdowm" type="button"
                :class="parentObject.dropdownComponent ? ' shadow-sm ' : ' '" class=" w-full cursor-pointer  px-0 inline-flex items-center gap-x-2 text-xs font-medium 
                rounded-lg 
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span class=" flex flex-grow ">

                    <span v-html="dropdown.list[dropdown.selected].icon"></span>
                    <span
                        class=" font-medium min-w-[80px] max-w-[220px] cursor-pointer px-0.5  text-[12px]   text-theme-secondary focus:outline-none focus:ring-1 focus:ring-accent flex justify-start items-center">
                        <span>{{ dropdown.list[dropdown.selected].name.substring(0, 15) }}..</span>
                        <svg class=" ml-2 -top-[1px] relative w-4 h-4 text-theme-secondary" viewBox="0 0 24 24"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 9l-7 7-7-7" stroke="currentColor" stroke-width="3" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </span>
                </span>
            </span>

            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class=" bg-columns pb-1 border border-theme-lux absolute w-[550px]  h-[350px] -ml-[60px] pb-2 z-50  flex flex-col p-0 py-1 bg-vs-code rounded-lg z-1 shadow">
                <div class="  pb-1 w-full z-50">

                    <div class="  px-[3px] lg:px-[10px] block  mb-1 border-theme-layout 
     gap-x-1 lg:h-[46px] items-center flex  px-0 w-full  mt-0.5">
                        <div class="  px-1.5 lg:px-0.5 ">
                            <span class="text-[12px] font-semibold text-theme-tertiary mb-0 ">Tokens <svg
                                    class="text-blue-400 w-4 h-4 inline-flex" width="40" height="40" viewBox="0 0 40 40"
                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                                        fill="currentColor" />
                                </svg> </span>
                        </div>
                    </div>

                    <div v-if="dropdown.useSearch" class="w-full px-1 mb-0.5 mb-1 text-gray-900 text-[13px]">
                        <input placeholder="Search..." id="search" name="search" type="text" autocomplete="off"
                            class=" text-[11px] px-2 text-theme-secondary border border-theme-lux bg-columns block w-full rounded py-[1px] text-gray-900 placeholder:text-gray-400  sm:leading-6 focus:ring-2 focus:ring-gray-600 outline-none"
                            style="padding-left: 10px; padding-right: 10px" v-model="searchQuery" />
                    </div>
                    <div class=" mb-4 pb-2 overflow-y-auto px-0 py-3 h-[310px] overflow-y-scroll ">
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <span
                                class="  cursor-pointer flex  items-start space-x-2 text-[10px]  hover:bg-theme-hover  "
                                :class="index == dropdown.selected ? 'bg-theme-tertiary' : ''"
                                v-if="item.name.toLowerCase().includes(searchQuery.toLowerCase())"
                                @click="[callback(item, index), parentObject.dropdownComponent = false, dropdown.selected = index]">
                                <span class=" w-full flex justify-between items-center ">
                                    <span class=" flex justify-between items-center ">
                                        <span
                                            class=" font-semibold cursor-pointer flex px-2 py-1.5 rounded  text-[12px] text-theme-primary ">
                                            <span v-html="dropdown.list[dropdown.selected].icon"></span> {{ item.name }}
                                        </span>

                                        <div class=" ml-2 flex items-center space-x-2 text-[10px]">
                                            <span class="text-zinc-500">•</span>
                                            <span class="text-zinc-400"> Since <span
                                                    class="text-theme-secondary font-medium">{{
                                                        formatDate(item.createdAt) }}</span></span>
                                        </div>
                                    </span>
                                    <span v-if="index == dropdown.selected" class=" flex justify-end ">
                                        <svg class="   text-theme-primary w-7 h-7 inline-flex mr-1 " viewBox="0 0 40 40"
                                            fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M24.4453 7.07844C23.2956 6.99999 21.8695 7 20.0375 7H19.9625C18.1305 7 16.7044 6.99999 15.5547 7.07844C14.3881 7.15803 13.4331 7.32172 12.5558 7.68508C10.3506 8.59853 8.59853 10.3506 7.68508 12.5558C7.32172 13.4331 7.15803 14.3881 7.07844 15.5547C6.99999 16.7044 7 18.1305 7 19.9625V20.0375C7 21.8695 6.99999 23.2956 7.07844 24.4453C7.15803 25.6119 7.32172 26.5669 7.68508 27.4442C8.59853 29.6494 10.3506 31.4015 12.5558 32.3149C13.4331 32.6783 14.3881 32.842 15.5547 32.9216C16.7044 33 18.1304 33 19.9624 33H20.0376C21.8696 33 23.2956 33 24.4453 32.9216C25.6119 32.842 26.5669 32.6783 27.4442 32.3149C29.6494 31.4015 31.4015 29.6494 32.3149 27.4442C32.6783 26.5669 32.842 25.6119 32.9216 24.4453C33 23.2956 33 21.8696 33 20.0376V19.9624C33 18.1304 33 16.7044 32.9216 15.5547C32.842 14.3881 32.6783 13.4331 32.3149 12.5558C31.4015 10.3506 29.6494 8.59853 27.4442 7.68508C26.5669 7.32172 25.6119 7.15803 24.4453 7.07844ZM26.6807 15.2675C27.0853 15.6434 27.1085 16.2762 26.7325 16.6807L18.3689 25.6807C18.1797 25.8843 17.9143 26 17.6364 26C17.3584 26 17.093 25.8843 16.9038 25.6807L13.2675 21.7677C12.8915 21.3631 12.9147 20.7304 13.3193 20.3544C13.7238 19.9785 14.3566 20.0017 14.7325 20.4062L17.6364 23.531L25.2675 15.3193C25.6434 14.9147 26.2762 14.8915 26.6807 15.2675Z"
                                                fill="currentColor" />
                                        </svg>

                                    </span>
                                </span>
                            </span>
                        </template>
                    </div>
                    <div class=" mt-2 pb-2 overflow-y-auto px-0 py-3 h-[30px] overflow-y-scroll ">

                    </div>

                </div>

            </div>
        </div>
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