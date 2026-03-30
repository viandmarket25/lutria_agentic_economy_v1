<template>
    <div class="relative  ">
        <div ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``" class=" dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeDRP" id="article-type-dropdowm" type="button"
                :class="parentObject.dropdownComponent ? 'border border-gray-200 shadow-sm ' : ' '" class=" h-7 border border-theme-lux w-full cursor-pointer  px-3 inline-flex items-center gap-x-2 text-xs font-medium 
                rounded-lg  bg-theme-tertiary
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">

                <span class=" flex ">
                    <span class=" flex ">
                        <span class=" text-theme-secondary " v-html="dropdown.icon"></span>
                        <span class=" text-[12px] text-theme-primary ">{{ dropdown.list[dropdown.selected].name }}
                        </span>
                    </span>
                    <span class="">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                            <path fill-rule="evenodd"
                                d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                                clip-rule="evenodd" />
                        </svg>
                    </span>
                </span>
            </span>
            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class=" border border-theme-lux absolute min-w-[190px] min-h-[70px] z-50  flex flex-col p-2 py-1  bg-theme-tertiary rounded-box z-[1] shadow">
                <div class="w-full z-50">
                    <div v-if="dropdown.useSearch" class="w-full px-2 my-2 mb-5 text-gray-900 text-[13px]">
                        <input placeholder="Search language ..." id="search" name="search" type="text"
                            autocomplete="off"
                            class="border-2 border-gray-300 bg-[#f4f4f4] block w-full rounded-lg py-1 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6 focus:ring-2 focus:ring-gray-600 outline-none"
                            style="padding-left: 10px; padding-right: 10px" v-model="searchQuery" />
                    </div>
                    <div class="overflow-y-auto px-1 py-4">
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <span
                                @click="[callback(item), parentObject.dropdownComponent = false, dropdown.selected = index]"
                                class="cursor-pointer flex px-2 py-1.5 rounded-md hover:bg-theme-hover font-semibold text-[12px] text-theme-secondary ">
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
            type: Object,
            required: true
        },
        dropdown: {
            type: Object,
            required: true
        },
        content: {
            type: String,
            required: true
        }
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