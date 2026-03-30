<template>
    <div class="  relative  z-50 ">

        <DropdownMenu>
            <DropdownMenuTrigger as-child>
                <button
                    class="  bg-theme-tertiary mr-2 border rounded px-1.5 py-1 text-[11px] font-medium transition-all duration-200">
                    <svg class=" text-theme-tertiary w-4 h-4 " xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent class=" px-0.5 bg-theme-tertiary lg:rounded rounded-none w-56 lg:text-[11px]"
                align="end">
                <DropdownMenuLabel class=" text-neutral-400  lg:text-[11px] font-normal ">My Agent</DropdownMenuLabel>
                <DropdownMenuGroup class="  lg:text-[11px] font-normal ">
                    <!-- hover:border-theme-layout border border-theme-lux  -->
                    <DropdownMenuItem class="  cursor-pointer lg:text-[11px] font-normal ">
                        History

                    </DropdownMenuItem>
                    <DropdownMenuItem class=" cursor-pointer lg:text-[11px] font-normal ">
                        Update Authority

                    </DropdownMenuItem>
                    <DropdownMenuItem class=" cursor-pointer lg:text-[11px] font-normal ">
                        Freeze

                    </DropdownMenuItem>

                </DropdownMenuGroup>
                <DropdownMenuSeparator />

                <DropdownMenuItem class=" cursor-pointer lg:text-[11px] font-normal ">GitHub</DropdownMenuItem>
                <DropdownMenuItem class=" cursor-pointer lg:text-[11px] font-normal ">Support</DropdownMenuItem>
                <DropdownMenuItem disabled class=" cursor-pointer lg:text-[11px] font-normal ">
                    API
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem class=" text-red-400 cursor-pointer lg:text-[11px] font-normal ">
                    Shutdown

                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>

    </div>
</template>



<script>

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// const showStatusBar = ref(true)
// const showActivityBar = ref(false)
// const showPanel = ref(false)
// const position = ref('bottom')

import tokens from "@/data/tokens";
import { AlertTriangleIcon, CheckIcon, ChevronDownIcon, CopyIcon, ShareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
// import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'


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
        DropdownMenu,
        DropdownMenuContent,
        DropdownMenuGroup,
        DropdownMenuItem,
        DropdownMenuLabel,
        DropdownMenuPortal,
        DropdownMenuSeparator,
        DropdownMenuShortcut,
        DropdownMenuSub,
        DropdownMenuSubContent,
        DropdownMenuSubTrigger,
        DropdownMenuTrigger,
        AlertTriangleIcon, CheckIcon, ChevronDownIcon, CopyIcon, ShareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon,
        Button, ButtonGroup,
        // DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger

    },
    data() {
        return {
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