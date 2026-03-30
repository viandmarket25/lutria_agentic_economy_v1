<template>
    <Popover>
        <PopoverTrigger as-child>
            <span class="  gap-y-1 flex flex-col justify-center items-center ">
                <button variant="outline"
                    class=" mr-1 h-[30px] border-theme-layout border bg-theme-tertiary text-theme-primary font-semibold border px-2 py-1 text-[12px] font-medium rounded-xl transition-all duration-200">
                    <!-- text-[#db2777] -->
                    <svg class="text-red-400 w-6 h-6 inline-flex" width="40" height="40" viewBox="0 0 40 40" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M20.2035 9.73969C20.6316 9.17865 20.8441 8.34513 20.4012 7.65627C20.1696 7.29589 19.7895 7.05351 19.342 7.00783C18.9163 6.96436 18.5231 7.10551 18.2044 7.30972C16.1917 8.59939 13.9144 11.0265 12.1461 13.6753C10.3927 16.302 9 19.3546 9 21.9241C9 28.034 13.9177 33 20 33C26.0823 33 31 28.034 31 21.9241C31 20.2535 30.3586 18.2366 29.5158 16.397C28.6638 14.5374 27.5465 12.731 26.4778 11.463C25.9278 10.8103 25.1196 10.6734 24.4461 10.9379C23.8164 11.1852 23.3401 11.7584 23.1927 12.4572C23.1334 12.7377 23.0592 13.0233 22.9693 13.3112C22.5425 14.6787 21.8649 15.7773 21.1632 16.4574C20.4303 17.1676 19.8655 17.2605 19.5574 17.1666C19.2293 17.0667 18.7931 16.6556 18.5628 15.6751C18.3417 14.7335 18.3747 13.4643 18.7966 12.1125C18.9901 11.4927 19.5391 10.6104 20.2035 9.73969Z"
                            fill="currentColor" />
                    </svg>
                </button>
            </span>
        </PopoverTrigger>
        <PopoverContent class="w-80 bg-columns lg:rounded-box ">
            <div class="grid gap-4">

                <div class=" h-[30px] grid gap-2">

                </div>
            </div>
        </PopoverContent>
    </Popover>
</template>





<script>

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'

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
        Label,
        Popover,
        PopoverContent,
        PopoverTrigger,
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