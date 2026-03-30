<template>
    <div class="relative  ">
        <div v-if="dropdown" ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``"
            class=" dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeDRP" id="article-type-dropdowm" type="button"
                :class="parentObject.dropdownComponent ? '  ' : ' '" class=" relative -bottom-[2.6px] border-theme-lux w-full cursor-pointer  px-3 inline-flex items-center gap-x-2 text-xs font-medium 
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span class=" flex ">
                    <span class=" flex ">
                        <span v-if="false" class=" text-theme-secondary " v-html="dropdown.icon"></span>

                        <span v-if="false" class=" text-[12px] text-theme-primary ">{{
                            dropdown.list[dropdown.selected].name }}
                        </span>
                        <svg v-if="false" class="  w-4 h-4 mr-1 text-theme-secondary " width="24" height="24"
                            viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="23" height="23" rx="5.5" stroke="currentColor" />
                        </svg>
                        <span class=" text-theme-secondary "
                            v-html="dropdown.list[dropdown.selected].members[dropdown.member].icon"></span>
                    </span>

                    <span class="">
                        <svg class=" mt-0.5 w-3 h-3 text-theme-tertiary " xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24" fill="currentColor">
                            <path fill-rule="evenodd"
                                d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                                clip-rule="evenodd" />
                        </svg>
                    </span>
                </span>
            </span>
            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class=" border border-theme-lux absolute min-w-[220px] min-h-[205px] right-[2px] z-50  flex flex-col p-0 py-1  bg-columns rounded-box z-[1] shadow">
                <div class="w-full z-50">
                    <div class="overflow-y-auto px-1 py-1 ">
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <span
                                class=" w-full  border-theme-lux cursor-pointer flex items-center px-2 py-1  font-semibold text-[12px] text-theme-secondary ">
                                <span class=" text-theme-tertiary "> {{ item.name }} </span>
                                <span class=" flex space-x-1 ml-2 ">
                                    <template v-for="(member, memindex) in item.members" :key="memindex">
                                        <span @click="[
                                            callback( index, memindex, member.visibleMember ),
                                            parentObject.dropdownComponent = false,
                                            dropdown.member = memindex,
                                            dropdown.selected = index]"
                                            :class="dropdown.member == memindex && dropdown.selected == index ? ' bg-violet-500 ' : ''"
                                            class=" flex justify-center hover:bg-theme-hover p-1.5 rounded-md  ">
                                            <svg v-if="false" class="  w-5 h-5  " width="24" height="24"
                                                viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="0.5" y="0.5" width="23" height="23" rx="5.5"
                                                    stroke="currentColor" />
                                            </svg>
                                            <span
                                                :class="dropdown.member == memindex && dropdown.selected == index ? ' text-gray-200 ' : 'text-theme-secondary'"
                                                class=" ml-0.5  " v-html="member.icon"></span>
                                        </span>
                                    </template>
                                </span>
                            </span>
                        </template>
                    </div>
                    <hr v-if="dropdown.note !== '' && typeof dropdown.note !== 'undefined'"
                        class="py-0.5 mt-4 text-gray-100" />
                    <span v-if="dropdown.note !== '' && typeof dropdown.note !== 'undefined'"
                        class="w-full cursor-pointer flex px-2 py-1.5 font-medium text-[10px] text-gray-500">
                        {{ dropdown.note }}
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>
<script>

import { ChartsLayout } from "@/lib/data/chart.layout"
export default {
    props: {
        callback: {
            type: Function,
            required: true
        },
        // dropdown: {
        //     type: Object,
        //     required: true
        // },
        // content: {
        //     type: String,
        //     required: true
        // }
    },
    data() {
        return {
            searchQuery: '',
            showMessage: false,
            parentObject: {
                dropdownComponent: false
            },
            dropdown: ChartsLayout,


            /*

            {
                selected: 0,
                member: 0,
                list: [
                    {
                        name: '1',
                        members: [
                            {
                                name: '1',
                                icon: `<svg class="  w-4 h-4 mr-1 text-theme-secondary " width="24" height="24" viewBox="0 0 24 24" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="23" height="23" rx="5.5" stroke="currentColor" />
                        </svg>`

                            },

                        ]
                    },
                    {
                        name: '2',
                        members: [
                            {

                                name: '2.1',
                                icon: ``
                            },
                            {
                                name: '2.2',
                                icon: ``
                            },
                        ]
                    }
                ]
            }

            */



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

        console.log(this.dropdown)
    },
    methods: {


    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>