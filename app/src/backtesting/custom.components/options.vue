<template>
    <div class="relative">
        <div ref="DRP" :class="parentObject.dropdownComponent ? 'z-50' : ''" class="dropdown relative z-40">
            <span tabindex="0" role="button" ref="closeDRP"
                :class="parentObject.dropdownComponent ? 'border-theme-hover bg-theme-hover' : ''"
                class="h-7 w-7  cursor-pointer flex items-center justify-center rounded-lg hover:bg-theme-hover transition-colors">


                <svg class="  text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "
                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>

            </span>
            <div tabindex="0" v-if="parentObject.dropdownComponent"
            :class="  sidePanel.margin?' min-w-[160px] -right-[60px]':' -right-3 '"
                class=" z-50 border-[1.6px] border-theme-layout absolute  min-w-[130px] max-w-[230px]   z-50 flex flex-col p-1 bg-theme-secondary rounded-md shadow-lg">
                <div class="w-full z-50">
                  
                    <div class="py-[1px]">
                        <!--   -->
                        <template v-for="(item, index) in filteredItems" :key="index">
                            <button @click="selectItem(item, index)"
                                class="w-full hover:border border-theme-lux text-theme-secondary font-medium text-left px-0.5 py-[2px] text-[11px] hover:bg-theme-hover rounded transition-colors">
                                <span v-html="item.icon" class="mr-1"></span> {{ item.name }}
                            </button>
                        </template>
                    </div>
               
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        sidePanel: {
            type: Object,
            required: false,
        },
        algo: {
            type: Object,
            required: false,
        },
        callback: {
            type: Function,
            required: true
        },
        setAlgo: {
            type: Function,
            required: false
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
    computed: {
        filteredItems() {
            if (!this.searchQuery) return this.dropdown.list;
            return this.dropdown.list.filter(item =>
                item.name.toLowerCase().includes(this.searchQuery.toLowerCase())
            );
        }
    },
    methods: {
        selectItem(item, index) {
            this.callback(item, this.algo);
            this.setAlgo(this.algo);
            this.parentObject.dropdownComponent = false;
            this.dropdown.selected = index;
        }
    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>