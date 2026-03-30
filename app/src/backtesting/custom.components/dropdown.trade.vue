<template>
    <div class="relative  ">
        <div ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``" class=" w-full dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeDRP" id="article-type-dropdowm" type="button"
                :class="parentObject.dropdownComponent ? 'border border-gray-200 shadow-sm ' : ' '" 
                class=" h-7 border border-theme-lux w-full cursor-pointer  px-3 inline-flex items-center gap-x-2 text-xs font-medium 
                rounded-lg  bg-theme-tertiary
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span class=" flex flex-grow ">
                    <span v-if="dropdown.title"
                        class=" flex-grow absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                     {{ dropdown.title }}
                    </span>
                    <span
                        class="w-full cursor-pointer p-1 pr-10 pl-24 text-[13px]  bg-theme-tertiary  text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent flex justify-between items-center">
                        <span>{{ dropdown.list[dropdown.selected].name }}</span>
                        <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-secondary"
                            viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 9l-7 7-7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </span>
                </span>
            </span>

            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class=" border border-theme-lux absolute w-full min-h-[70px] z-50  flex flex-col p-1 py-1  bg-theme-tertiary rounded-lg z-[1] shadow">
                <div class="w-full z-50">
                    <div v-if="dropdown.useSearch" class="w-full px-0 my-0.5 mb-1 text-gray-900 text-[13px]">
                        <input placeholder="Search..." id="search" name="search" type="text" autocomplete="off"
                            class=" px-2 text-theme-secondary border border-theme-lux bg-columns block w-full rounded-lg py-0.5 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6 focus:ring-2 focus:ring-gray-600 outline-none"
                            style="padding-left: 10px; padding-right: 10px" v-model="searchQuery" />
                    </div>
                    <div class="overflow-y-auto px-1 py-2">
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <span v-if="item.name.toLowerCase().includes(searchQuery.toLowerCase())"
                                @click="[callback(item, index ), parentObject.dropdownComponent = false, dropdown.selected = index]"
                                class="cursor-pointer flex px-2 py-1 rounded-md hover:bg-theme-hover font-medium text-[12px] text-theme-secondary ">
                                {{ item.name }}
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
export default {
    props: {
        callback: {
            type: Function,
            required: true
        },
        dropdown: {
            type: Object,
            required: true
        },
        content: {
            type: String,
            required: true
        },
        onSelected: {
            type: Function,
            required: true
        },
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


    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>