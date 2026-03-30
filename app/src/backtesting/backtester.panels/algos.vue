<template>
    <div class="relative ">
        <div class="  border-theme-lux  w-full min-h-[670px]   flex flex-col p-0 py-1   z-[1] ">
            <div class="w-full ">

                <div v-if="dropdown.useSearch"
                    class="w-full space-x-2  flex px-1 mb-0.5 mb-0 text-gray-900 text-[13px]">
                    <input placeholder="Search algo..." id="search" name="search" type="text" autocomplete="off"
                        class=" px-2 text-theme-secondary border border-theme-lux bg-columns block w-full rounded  text-gray-900 
                            placeholder:text-gray-400 text-[11px] sm:leading-6 focus:ring-2 focus:ring-gray-600 outline-none" style="padding-left: 10px; padding-right: 10px" v-model="searchQuery" />
                    <span v-if="false">
                        <svg class=" hover:opacity-70  text-theme-secondary w-4 h-4 inline-flex mr-1 "
                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                        </svg>
                    </span>
                    <CreateStrategy :callback="reloadAlgos" />


                </div>
                <div class="   z-10 min-h-full  px-0 py-2">
                    <!-- Empty State -->
                    <div v-if="filteredAlgos.length === 0 && !loading"
                        class="flex flex-col items-center justify-center py-8 text-center">
                        <svg class="w-12 h-12 text-theme-tertiary mb-3" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        <p class="text-theme-muted text-[11px] mb-3">No algos found</p>
                        <CreateStrategy :callback="reloadStrategies" />
                    </div>

                    <!-- Loading State -->
                    <div v-if="loading" class="space-y-2 py-2">
                        <div v-for="i in 3" :key="i" class="animate-pulse">
                            <div class="flex items-center space-x-2 px-2 py-2">
                                <div class="h-4 bg-theme-tertiary rounded flex-1"></div>
                                <div class="h-4 w-12 bg-theme-tertiary rounded"></div>
                            </div>
                        </div>
                    </div>

                       <!-- Confirm Dialog -->
                    <ConfirmDialog v-if="showConfirmDialog" :is-visible="showConfirmDialog" title="Delete Algo"
                        message="Are you sure you want to delete this algo? This action cannot be undone."
                        confirm-text="Delete" cancel-text="Cancel" 
                        :on-confirm-callback="() => {
                            deleteStrategy( selectedAlgo.id )
                        }" 
                        :on-cancel-callback="() => {
                            showConfirmDialog = false
                        }" />

                    <template v-for="(algo, index) in filteredAlgos" :key="index">
                        <span class="  min-h-full  cursor-pointer flex  items-start space-x-2 text-[10px]  hover:bg-theme-hover  "
                            :class="index == dropdown.selected ? 'bg-theme-tertiary' : ''"
                            @click="handleAlgoClick(algo, index, $event)">
                            <span class=" w-full flex justify-between items-center ">

                                <span class=" flex justify-between items-center ">

                                    <span
                                        class="cursor-pointer flex px-2 py-[5px] rounded  text-[11px] text-theme-primary ">
                                        {{ algo.name }}
                                    </span>

                                </span>
                                <span class="  flex justify-end items-center space-x-1">

                                    <!-- Options menu -->
                                    <div @mouseenter="setOptionsHovered(true)" @mouseleave="setOptionsHovered(false)">
                                      
                                      <!---  <Options :callback="(action, algo) => handleAlgoAction(action, algo)"
                                            :dropdown="algoOptions" :content="item.name"
                                            :setAlgo="(algo) => selectedAlgo = algo" :algo="item" />-->
                                              <Options :callback="(item, algoP) => {
                                                selectedAlgo = algoP;
                                                handleAlgoAction(item, algoP);
                                            }" :dropdown="algoOptions" :content="algo.name" 
                                            :setAlgo="( algoP )=>{
                                                selectedAlgo = algoP
                                            }"  :algo="algo"
                                            :sidePanel="{
                                                margin: true
                                            }" />
                                    </div>


                                </span>
                            </span>
                        </span>
                    </template>
                </div>

            </div>
        </div>
    </div>
</template>

<script>

import ConfirmDialog from "@/backtesting/custom.components/confirm-dialog.vue";
import CreateStrategy from "@/backtesting/backtester.panels/create-strategy.vue";
import Options from "@/backtesting/custom.components/options.vue";

export default {
    components: {
        ConfirmDialog ,
        CreateStrategy,
        Options
    },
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
            showConfirmDialog: false,
            searchQuery: '',
            showMessage: false,
            selectedAlgo: null,
            algos: [],
            loading: false,
            isOptionsHovered: false,
            parentObject: {
                dropdownComponent: false
            },
            algoOptions: {
                icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                        <path d="M19.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                        <path d="M4.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                    </svg>`,
                selected: 0,
                useSearch: false,
                note: "",
                list: [
                    {
                        name: "Select", action: "select", icon: `<svg class="relative -top-[1px] text-blue-400 cursor-pointer inline-flex w-5 h-5" width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M31.1311 18.4272C31.1294 18.3235 31.1274 18.222 31.1252 18.1223L31.125 18.115C31.1273 18.2171 31.1293 18.3211 31.1311 18.4272Z" fill="currentColor" />
<path d="M31.1429 20.9198V20.8933L31.1428 20.523C31.1427 19.8824 31.1416 19.2991 31.1357 18.7664C31.1344 18.651 31.1329 18.5379 31.1311 18.4272C31.1293 18.3211 31.1273 18.2171 31.125 18.115C31.1144 17.6367 31.0973 17.2007 31.07 16.8008C30.9961 15.7175 30.8441 14.8307 30.5067 14.0161C30.2035 13.2842 29.8009 12.6061 29.3151 11.9981L25.2995 16.0137C24.9368 16.3764 24.3489 16.3764 23.9863 16.0137C23.6236 15.6511 23.6236 15.0632 23.9863 14.7005L28.0019 10.6849C27.3939 10.1991 26.7158 9.79643 25.9839 9.49327C25.1693 9.15586 24.2825 9.00387 23.1992 8.92996C22.7958 8.90243 22.3557 8.8853 21.8724 8.87465L21.7742 8.87259C21.0011 8.85714 20.1113 8.85714 19.0802 8.85714H19.0366C17.3354 8.85714 16.0113 8.85714 14.9436 8.92998C13.8604 9.00389 12.9736 9.15588 12.159 9.49329C10.1113 10.3415 8.48435 11.9684 7.63615 14.0161C7.29874 14.8307 7.14675 15.7175 7.07284 16.8008C6.99999 17.8684 7 19.1926 7 20.8937V20.9634C7 22.6646 6.99999 23.9887 7.07284 25.0564C7.14675 26.1396 7.29874 27.0264 7.63615 27.841C8.48435 29.8887 10.1113 31.5156 12.159 32.3638C12.9736 32.7013 13.8604 32.8533 14.9436 32.9272C16.0113 33 17.3354 33 19.0366 33H19.1063C20.8074 33 22.1316 33 23.1992 32.9272C24.2825 32.8533 25.1693 32.7013 25.9839 32.3638C28.0316 31.5156 29.6585 29.8887 30.5067 27.841C30.8441 27.0264 30.9961 26.1396 31.07 25.0564C31.1429 23.9887 31.1429 22.6646 31.1429 20.9634V20.9198Z" fill="currentColor" />
<path d="M27.4286 7.92857C27.4286 7.41574 27.8443 7 28.3571 7H32.0714C32.5843 7 33 7.41574 33 7.92857V11.6429C33 12.1557 32.5843 12.5714 32.0714 12.5714C31.5586 12.5714 31.1429 12.1557 31.1429 11.6429V10.1703L29.9717 11.3415C29.6091 11.7041 29.0212 11.7041 28.6585 11.3415C28.2959 10.9788 28.2959 10.3909 28.6585 10.0283L29.8297 8.85714H28.3571C27.8443 8.85714 27.4286 8.44141 27.4286 7.92857Z" fill="currentColor" />
</svg>` },
                    {
                        name: "Edit", action: "edit", icon: `<svg class="relative -top-[1px] text-theme-tertiary cursor-pointer inline-flex w-5 h-5" width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M25.3324 18.6044L21.3957 14.6676L19.9815 13.2534L11.4057 21.8292L11.3088 21.9259C10.848 22.3851 10.429 22.8027 10.2064 23.3506C9.98383 23.8985 9.99294 24.49 10.003 25.1403L10.005 25.2773L10.0302 27.1179L10.0309 27.1702C10.0362 27.5594 10.0413 27.9437 10.0881 28.2619C10.1412 28.623 10.2647 29.0396 10.6126 29.3875C10.9605 29.7354 11.3771 29.8589 11.7382 29.912C12.0563 29.9587 12.4405 29.9639 12.8296 29.9691L12.8822 29.9698L14.7227 29.9951L14.8595 29.9971C15.51 30.0071 16.1015 30.0162 16.6495 29.7936C17.1974 29.5711 17.615 29.1521 18.0741 28.6913L18.1708 28.5944L26.7467 20.0186L25.3324 18.6044Z" fill="currentColor"/>
<path d="M21.4211 27.9952C20.8688 27.9952 20.4211 28.4429 20.4211 28.9952C20.4211 29.5474 20.8688 29.9952 21.4211 29.9952L29.0001 29.9952C29.5523 29.9952 30.0001 29.5474 30.0001 28.9952C30.0001 28.4429 29.5523 27.9952 29.0001 27.9952L21.4211 27.9952Z" fill="currentColor"/>
<path d="M22.8103 13.2538L26.7462 17.1897L28.1606 18.6041C28.6254 18.1367 29.0274 17.7189 29.3221 17.3326C29.7053 16.8303 30.0001 16.2657 30.0001 15.5673C30.0001 14.869 29.7053 14.3043 29.3221 13.8021C28.9658 13.3351 28.4526 12.8219 27.8613 12.2308L27.7693 12.1387C27.1781 11.5475 26.665 11.0343 26.1979 10.6779C25.6957 10.2948 25.1311 10 24.4327 10C23.7344 10 23.1697 10.2948 22.6675 10.6779C22.2812 10.9727 21.8634 11.3747 21.396 11.8394L22.8103 13.2538Z" fill="currentColor"/>
</svg>` },
                    {
                        name: "Duplicate", action: "duplicate", icon: `<svg class="relative -top-[1px] text-theme-tertiary cursor-pointer inline-flex w-5 h-5" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M9 15C9 10.5817 12.5817 7 17 7H22C22.5523 7 23 7.44772 23 8C23 8.55228 22.5523 9 22 9H17C13.6863 9 11 11.6863 11 15V24C11 24.5523 10.5523 25 10 25C9.44772 25 9 24.5523 9 24V15Z" fill="currentColor"/>
<path d="M25.7954 10.7586C24.996 10.6923 24.0068 10.6923 22.7712 10.6923H20.8651C19.6296 10.6923 18.6404 10.6923 17.841 10.7586C17.0199 10.8267 16.3107 10.9699 15.6587 11.3072C14.6141 11.8476 13.7676 12.7085 13.238 13.7638C12.9084 14.4206 12.7683 15.1351 12.7015 15.9653C12.6363 16.7752 12.6364 17.778 12.6364 19.0341V24.6582C12.6364 25.9143 12.6363 26.9171 12.7015 27.727C12.7683 28.5572 12.9084 29.2717 13.238 29.9285C13.7676 30.9838 14.6141 31.8447 15.6587 32.3851C16.3107 32.7224 17.0199 32.8656 17.841 32.9337C18.6404 33 19.6296 33 20.8652 33H22.7712C24.0068 33 24.996 33 25.7954 32.9337C26.6164 32.8656 27.3257 32.7224 27.9776 32.3851C29.0223 31.8447 29.8688 30.9838 30.3984 29.9285C30.7279 29.2717 30.868 28.5572 30.9348 27.727C31 26.9171 31 25.9144 31 24.6583V19.034C31 17.7779 31 16.7752 30.9348 15.9653C30.868 15.1351 30.7279 14.4206 30.3984 13.7638C29.8688 12.7085 29.0223 11.8476 27.9776 11.3072C27.3257 10.9699 26.6164 10.8267 25.7954 10.7586Z" fill="currentColor"/>
</svg>` },
                    {
                        name: "Delete", action: "delete", icon: `<svg class="relative -top-[1px] text-red-400 cursor-pointer inline-flex w-5 h-5" width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.5 7.00012L20.3649 7.00007C19.6097 6.99962 19.0392 6.99928 18.5441 7.1327C17.2088 7.49253 16.1693 8.5403 15.8131 9.87726C15.681 10.3731 15.6813 10.9446 15.6818 11.7054L15.6818 11.8401V12.2801H10C9.44772 12.2801 9 12.7278 9 13.2801C9 13.8324 9.44772 14.2801 10 14.2801H11.0513L12.2769 26.6062C12.3707 27.5497 12.4468 28.315 12.5574 28.9343C12.6717 29.5744 12.8346 30.1356 13.1422 30.6505C13.6317 31.4699 14.3523 32.1261 15.2135 32.5353C15.7552 32.7927 16.3285 32.9002 16.9744 32.9509C17.5988 33 18.3641 33 19.3065 33H21.6935C22.6359 33 23.4012 33 24.0256 32.9509C24.6715 32.9002 25.2448 32.7927 25.7865 32.5353C26.6477 32.1261 27.3683 31.4699 27.8578 30.6505C28.1654 30.1356 28.3283 29.5744 28.4426 28.9343C28.5532 28.315 28.6293 27.5496 28.7231 26.6061L29.9487 14.2801H31C31.5523 14.2801 32 13.8324 32 13.2801C32 12.7278 31.5523 12.2801 31 12.2801H25.3182V11.8401L25.3182 11.7054C25.3187 10.9446 25.319 10.3731 25.1869 9.87726C24.8307 8.5403 23.7912 7.49253 22.4559 7.1327C21.9608 6.99928 21.3903 6.99962 20.6351 7.00007L20.5 7.00012ZM17.6818 12.2801H23.3182V11.8401C23.3182 10.8833 23.3097 10.6 23.2543 10.3922C23.0809 9.74139 22.5767 9.23658 21.9355 9.0638C21.7314 9.00879 21.4524 9.00011 20.5 9.00011C19.5476 9.00011 19.2686 9.00879 19.0645 9.0638C18.4233 9.23658 17.9191 9.74139 17.7457 10.3922C17.6903 10.6 17.6818 10.8833 17.6818 11.8401V12.2801ZM17.0601 16.605C17.6097 16.5503 18.0995 16.9516 18.1542 17.5011L19.1087 27.1011C19.1634 27.6507 18.7622 28.1405 18.2126 28.1951C17.663 28.2498 17.1732 27.8486 17.1185 27.299L16.164 17.699C16.1094 17.1494 16.5106 16.6596 17.0601 16.605ZM23.9399 16.605C24.4894 16.6596 24.8906 17.1494 24.836 17.699L23.8815 27.299C23.8268 27.8486 23.337 28.2498 22.7874 28.1951C22.2378 28.1405 21.8366 27.6507 21.8913 27.1011L22.8458 17.5011C22.9005 16.9516 23.3903 16.5503 23.9399 16.605Z" fill="currentColor"/>
</svg>` },
                ]
            }
        };
    },
    computed: {
        filteredAlgos() {
            // Use dropdown.list if it exists and has items, otherwise use algos from API
            const allAlgos = (this.dropdown.list && this.dropdown.list.length > 0)
                ? this.dropdown.list
                : this.algos;

            if (!this.searchQuery) return allAlgos;

            return allAlgos.filter(algo =>
                algo.name.toLowerCase().includes(this.searchQuery.toLowerCase())
            );
        }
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

        // Only load algos if dropdown.list is empty
        if (!this.dropdown.list || this.dropdown.list.length === 0) {
            this.loadAlgos();
        }
    },
    methods: {
          deleteStrategy(id) {

            this.QSignal.retrieve('strategies/delete', {
                topic: 'strategies/delete',
                data: {
                    text: '',
                    strategyId: id,
                    //config: JSON.stringify(this.config),
                },
            }, (data) => {
                //console.log(data) // data.data

                //this.commitObject.dropdownComponent = false

                this.showConfirmDialog = false
                this.reloadStrategies();
                this.emitter.emit('alert', {
                    type: 'success',
                    message: 'Algo deleted successfully'
                })

            })


        },
        handleAlgoClick(item, index, event) {
            // Check if the click target is within the options component
            const optionsElement = event.target.closest('.dropdown');
            if (optionsElement) {
                return; // Don't select algo if clicking on options
            }
            
            // Don't select algo if options are being hovered
            if (this.isOptionsHovered) {
                return;
            }
            this.selectAlgo(item, index);
        },

        setOptionsHovered(hovered) {
            if (hovered) {
                this.isOptionsHovered = true;
            } else {
                // Add a small delay when leaving to prevent accidental clicks
                setTimeout(() => {
                    this.isOptionsHovered = false;
                }, 100);
            }
        },

        selectAlgo(item, index) {
            if (this.callback) {
                this.callback(item, index);
            }
            this.parentObject.dropdownComponent = false;
            this.dropdown.selected = index;
        },

        handleAlgoAction(action, algo) {
            switch (action.action) {
                case 'select':
                    this.selectAlgo(algo, this.filteredAlgos.indexOf(algo));
                    break;
                case 'edit':
                    this.editAlgo(algo);
                    break;
                case 'duplicate':
                    this.duplicateAlgo(algo);
                    break;
                case 'delete':
                    this.showConfirmDialog = true;
                    break;
            }
        },

        editAlgo(algo) {
            console.log('Edit algo:', algo.name);
            this.emitter.emit('alert', {
                type: 'info',
                message: `Editing ${algo.name} - Feature coming soon`
            });
        },

        duplicateAlgo(algo) {
            this.loading = true;
            this.QSignal.retrieve('strategies/duplicate', {
                topic: 'strategies/duplicate',
                data: {
                    strategyId: algo.id,
                    newName: `${algo.name} (Copy)`
                },
            }, (data) => {
                this.loading = false;
                this.loadAlgos();
                this.emitter.emit('alert', {
                    type: 'success',
                    message: `${algo.name} duplicated successfully`
                });
            });
        },

        reloadStrategies() {
            this.loading = true
            this.QSignal.retrieve('strategies', {
                topic: 'strategies',
                data: {
                    text: '🔻 ea signals',
                    config: JSON.stringify(this.config),
                },
            }, (data) => {
                //console.log(data)
                const strategies = data.data.strategies.map((strategy) => {
                    return {
                        ...strategy
                    }
                })
                console.log('stategies: ', strategies)
                //this.algos = concat( this.alogos, strategies )
                this.algos = strategies
                this.loading = false
            })
        },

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