<template>
    <div class="relative  ">
        <div ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``" class=" w-full dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeDRP" id="article-type-dropdowm" type="button"
                :class="parentObject.dropdownComponent ? '  ' : ' '" class=" w-full cursor-pointer  px-0 inline-flex items-center gap-x-2 text-xs font-medium 
                rounded-lg 
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span class=" relative -bottom-[3px] flex flex-grow ">

                    <svg class=" ml-2 top-[0px] mr-1 relative w-4 h-4 text-theme-secondary"
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                    <span
                        class=" font-medium min-w-[70px] max-w-[220px] cursor-pointer px-0.5  text-[12px]   text-theme-secondary focus:outline-none focus:ring-1 focus:ring-accent flex justify-start items-center">

                        <span class=" ml-2 text-[12px] font-semibold text-theme-primary ">
                            {{ dropdown.list[dropdown.selected].name.substring(0, 35) }}</span>
                    </span>
                </span>
            </span>

            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class=" border border-theme-layout absolute w-[550px] min-h-[670px] z-50  flex flex-col p-0 py-1  bg-theme-secondary rounded-lg z-[1] shadow">
                <div class="w-full z-50">
                    <div v-if="dropdown.useSearch" class="w-full px-1 mb-0.5 mb-1 text-gray-900 text-[13px]">
                        <input placeholder="Search..." id="search" name="search" type="text" autocomplete="off"
                            class=" px-2 text-theme-secondary border border-theme-lux bg-columns block w-full rounded-lg py-0.5 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6 focus:ring-2 focus:ring-gray-600 outline-none"
                            style="padding-left: 10px; padding-right: 10px" v-model="searchQuery" />
                    </div>
                    <div class="overflow-y-auto px-0 py-3">
                        <template v-for="(item, index) in dropdown.list" :key="index">
                            <span
                                class="  cursor-pointer flex  items-start space-x-2 text-[10px]  hover:bg-theme-hover  "
                                :class="index == dropdown.selected ? 'bg-theme-tertiary' : ''"
                                v-if="item.name.toLowerCase().includes(searchQuery.toLowerCase())"
                                @click="[callback(item, index), parentObject.dropdownComponent = false, dropdown.selected = index]">
                                <span class=" w-full flex justify-between items-center ">
                                    <span class=" flex justify-between items-center ">
                                        <span
                                            class="cursor-pointer flex px-2 py-1.5 rounded  font-semibold text-[12px] text-theme-primary ">
                                            {{ item.name }}
                                        </span>
                                        <div class="  flex items-center space-x-2">

                                            <span class="text-[11px] text-theme-tertiary">{{ item.type }}</span>
                                            <span class="text-[11px] text-accent">{{ item.performance }}%</span>
                                        </div>
                                        <div class=" ml-2 flex items-center space-x-2 text-[10px]">
                                            <span class="text-zinc-400">Trades <span
                                                    class="text-theme-secondary font-medium">{{ item.totalTrades
                                                    }}</span></span>
                                            <span class="text-zinc-500">•</span>
                                            <span class="text-zinc-400">Win Rate <span
                                                    class="text-theme-secondary font-medium">{{ item.winRate
                                                    }}%</span></span>
                                            <span class="text-zinc-500">•</span>
                                            <span class="text-zinc-400">Active Since <span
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