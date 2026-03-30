<template>
    <div class="relative">
        <div ref="DRP" :class="parentObject.dropdownComponent ? 'z-50' : ''" class="dropdown relative z-40">
            <span tabindex="0" role="button" ref="closeDRP"
                :class="parentObject.dropdownComponent ? 'border-theme-hover bg-theme-hover' : ''"
                class="h-7 w-7 bg-theme-primary  border-theme-lux cursor-pointer flex items-center justify-center rounded-lg  transition-colors">


                <svg class="  text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "
                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>

            </span>
            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class="border border-theme-lux absolute right-0 min-w-[160px] z-50 flex flex-col p-1 bg-theme-tertiary rounded-xl shadow-lg">
                <div class="w-full z-50">
                    <div v-if="dropdown.useSearch" class="w-full px-2 my-2 mb-3">
                        <input placeholder="Search..." type="text"
                            class="w-full px-2 py-1 text-sm bg-theme-secondary border border-theme-lux rounded-md"
                            v-model="searchQuery" />
                    </div>
                    <div class="py-1">
                        <!--   -->
                        <template v-for="(item, index) in filteredItems" :key="index">
                            <button @click="selectItem(item, index)"
                                class="w-full hover:border border-theme-lux text-theme-primary font-medium text-left px-1 py-1.5 text-[12px] hover:bg-theme-hover rounded-md transition-colors">
                                <span v-html="item.icon" class="mr-1"></span> {{ item.name }}
                            </button>
                        </template>
                    </div>
                    <div v-if="dropdown.note" class="pt-1 mt-1 border-t border-theme-lux">
                        <span class="block px-3 py-1 text-xs text-theme-muted">
                            {{ dropdown.note }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        algo: {
            type: Object,
            required: true
        },
        callback: {
            type: Function,
            required: true
        },
        setAlgoVersion: {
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
            this.setAlgoVersion(this.algo);
            console.log('version', this.algo);
            this.parentObject.dropdownComponent = false;
            this.dropdown.selected = index;
        }
    }
}
</script>

<style scoped>
/* Optional additional styles */
</style>