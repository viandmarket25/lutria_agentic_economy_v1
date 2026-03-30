<template>
    <div class="relative  ">
        <div ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``" class=" w-full dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeDRP" id="article-type-dropdowm" type="button"
                :class="parentObject.dropdownComponent ? '  ' : ' '" class=" w-full cursor-pointer  px-0 inline-flex items-center gap-x-2 text-xs font-medium 
                rounded-lg 
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span class=" bg-theme-tertiary hover:opacity-80 mr-0.5 rounded-[4px]  relative  flex flex-grow ">
                    <svg v-if="false" class=" ml-0 top-[0px] mr-0 relative w-6 h-6 text-theme-primary" width="40" height="40"
                        viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M26 26.0319C27.8514 24.2286 29 21.7156 29 18.9361C29 13.4486 24.5228 9 19 9C13.4772 9 9 13.4486 9 18.9361C9 24.4237 13.4772 28.8722 19 28.8722C21.7255 28.8722 24.1962 27.7889 26 26.0319ZM26 26.0319L31 31"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                    <span
                        class=" px-2 font-medium min-w-[40px] max-w-[220px] cursor-pointer   text-[12px]   text-theme-secondary  flex justify-start items-center">
                        <span class=" py-0.5  text-[11px]  text-theme-secondary ">
                            {{ dropdown.list[dropdown.selected].name.substring(0, 35) }}.USD  UNPERP.FUN</span>
                    </span>
                </span>
            </span>

            <!---- fixed  inset-0  flex items-center justify-center   
            @click=" parentObject.dropdownComponent=false"  
            -->

            <div tabindex="0" v-if="parentObject.dropdownComponent" class=" z-50 absolute  ">
                <div
                    class="   flex justify-center  px-0.5 bg-columns h-[380px] w-[690px] border  border-theme-layout overflow-hidden  rounded-lg shadow-md  ">
                    <div
                        class="   border-theme-lux absolute  w-[680px]   h-[390px] z-50  flex flex-col p-0 py-1.5  rounded-box  ">
                        <div class="flex flex-col h-full">
                            <div v-if="dropdown.useSearch" class="w-full px-0.5 mb-0.5 mb-1 text-gray-900 text-[13px]">
                                <input placeholder="Search..." id="search" name="search" type="text" autocomplete="off"
                                    class=" mt-0.5 px-2 text-theme-secondary border border-theme-lux bg-transparent  block w-full rounded-lg py-0.5 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6 focus:ring-[1.6px] focus:ring-gray-600 outline-none"
                                    style="padding-left: 10px; padding-right: 10px" v-model="searchQuery" />
                            </div>
                            <!-- Market Type Filters bg-action-button bg-theme-tertiary -->
                            <div class=" border-b border-theme-lux px-2 mt-1.5 flex space-x-1 overflow-x-auto scrollbar-hide">
                                <button v-for="type in marketTypes" :key="type" @click="selectedType = type" :class="[
                                    'px-3 py-[2px] text-[12.6px]  whitespace-nowrap',
                                    selectedType === type
                                        ? ' text-theme-primary border-b border-theme-layout-primary  '
                                        : ' text-theme-tertiary hover:bg-theme-lux'
                                ]">
                                    {{ type.charAt(0).toUpperCase() + type.slice(1) }}
                                </button>
                            </div>
                        </div>
                        
                        <div class="  w-full z-50">
                            <div
                                class="  px-1 border-theme-lux  rounded h-[380px] w-[690px] overflow-y-scroll  w-full overflow-y-auto px-0 py-3 ">
                                <template v-for="(item, index) in dropdown.list" :key="index">
                                    <!--       :class="index == dropdown.selected ? 'bg-theme-tertiary' : ''" -->
                                    <span
                                        class="  rounded  cursor-pointer flex  items-start space-x-2 text-[10px]  hover:bg-theme-hover  "
                                        v-if="item.name.toLowerCase().includes(searchQuery.toLowerCase()) && (selectedType == 'all coins' || item.type == selectedType)"
                                        @click="[callback(item, index), parentObject.dropdownComponent = false, dropdown.selected = index]">

                                        <span class=" pr-2 w-full flex justify-between items-center ">

                                            <span class=" w-full flex justify-start items-center ">

                                                <span
                                                    class="  w-[120px] cursor-pointer flex px-2 py-[3px] rounded  font-medium text-[12px] text-theme-primary ">
                                                    <svg class=" relative top-[0.8px] w-3.5 h-3.5 mr-1 " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" >
  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
</svg>

                                                    {{ item.name }}
                                                     <template>
                                                    <span :class="[
                                                        'inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold',
                                                        item.group === 'perp'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : 'bg-green-100 text-green-700'
                                                    ]">
                                                     {{ item.group === 'perp' ? 'Perp' : 'Spot' }}
                                                    </span>
                                                </template>
                                                </span>
                                               

                                                <div v-if="false" class="  flex items-center justify-between space-x-2">
                                                    <div class="text-left justify-start flex flex-col">
                                                        <span class="text-[12px] text-theme-secondary "> {{
                                                            item.fullName }}</span>

                                                    </div>
                                                </div>
                                            </span>
                                            <span class=" w-full flex justify-end items-center ">
                                                <div class="  flex items-center justify-between space-x-2">
                                                    <div class="text-left justify-start flex flex-col">
                                                        <span class="text-[12px] text-theme-secondary ">{{ item.price
                                                        }}</span>
                                                    </div>
                                                </div>
                                                <div class=" ml-4 flex items-center space-x-2 text-[10px]">
                                                    <div class="text-right text-[11px] ">
                                                        <span
                                                            :class="item.change >= 0 ? 'text-[#48A9A6]' : 'text-[#C1666B]'">
                                                            {{ item.change >= 0 ? '+' : '' }}{{ item.change }}%
                                                        </span>
                                                    </div>
                                                </div>
                                            </span>
                                        </span>
                                    </span>
                                </template>
                            </div>
                            <!--- -
                                    <div v-if="false && dropdown.note !== '' && typeof dropdown.note !== 'undefined'" class=" mt-1  bg-divider  h-[1px] w-full  ">
                                                </div>
                                <span v-if="dropdown.note !== '' && typeof dropdown.note !== 'undefined'"
                                    class="w-full cursor-pointer flex px-2 py-1.5 font-medium text-[10px] text-gray-500">
                                    {{ dropdown.note }}
                                </span>
                            -->
                        </div>
                        
                    </div>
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
            },
            search: '',
            selectedType: 'all coins',
            marketTypes: ['all coins', 'dex', 'ai', 'defi', 'meme'],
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