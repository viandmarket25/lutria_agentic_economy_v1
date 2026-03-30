<template>
    <div class="relative ">
        <div class="  border-theme-lux  w-full min-h-[670px]   flex flex-col p-0 py-1   z-[1] ">
            <div class="w-full ">

                <div v-if="dropdown.useSearch"
                    class="w-full space-x-2  flex px-1 mb-0.5 mb-0 text-gray-900 text-[13px]">
                    <input placeholder="Search vault..." id="search" name="search" type="text" autocomplete="off"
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
                    <CreateVault :callback="reloadVaults" />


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
                        <p class="text-theme-muted text-[11px] mb-3">No vaults found</p>
                        <CreateVault :callback="reloadVaults" />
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
                    <ConfirmDialog v-if="showConfirmDialog" :is-visible="showConfirmDialog" title="Retire Vault"
                        message="Are you sure you want to retire this vault? This action cannot be undone."
                        confirm-text="Retire" cancel-text="Cancel" 
                        :on-confirm-callback="() => {
                            retireVault( selectedAlgo.id )
                        }" 
                        :on-cancel-callback="() => {
                            showConfirmDialog = false
                        }" />

                    <!-- Vault Management Modals -->
                    <AllocateFunds v-if="showAllocateFunds" 
                                   :vault="selectedAlgo" 
                                   :callback="reloadVaults"
                                   @close="showAllocateFunds = false" />
                    
                    <ReturnProfit v-if="showReturnProfit" 
                                  :vault="selectedAlgo" 
                                  :callback="reloadVaults"
                                  @close="showReturnProfit = false" />
                    
                    <UpdateFeeCollectors v-if="showUpdateFees" 
                                         :vault="selectedAlgo" 
                                         :callback="reloadVaults"
                                         @close="showUpdateFees = false" />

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
import CreateVault from "@/backtesting/backtester.panels/create-vault.vue";
import AllocateFunds from "@/backtesting/backtester.panels/allocate-funds.vue";
import ReturnProfit from "@/backtesting/backtester.panels/return-profit.vue";
import UpdateFeeCollectors from "@/backtesting/backtester.panels/update-fee-collectors.vue";
import Options from "@/backtesting/custom.components/options.vue";

export default {
    components: {
        ConfirmDialog,
        CreateVault,
        AllocateFunds,
        ReturnProfit,
        UpdateFeeCollectors,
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
            showAllocateFunds: false,
            showReturnProfit: false,
            showUpdateFees: false,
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
                        name: "Allocate funds", action: "allocate", icon: `<svg class="relative -top-[1px] text-blue-400 cursor-pointer inline-flex w-5 h-5" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
</svg>` },
   {
                        name: "Return profit", action: "return", icon: `<svg class="relative -top-[1px] text-green-400 cursor-pointer inline-flex w-5 h-5" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M3 3v18h18"/>
<path d="m19 9-5 5-4-4-3 3"/>
</svg>` },
   {
                        name: "Withdraw funds", action: "withdraw", icon: `<svg class="relative -top-[1px] text-orange-400 cursor-pointer inline-flex w-5 h-5" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M21 16V8a2 2 0 0 0-2-2h-5l3 3m0-6-3 3"/>
<path d="M21 21.5V16"/>
<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1"/>
<path d="M4 22s1-1 4-1 5 2 8 2 4-1 4-1"/>
</svg>` },
   {
                        name: "Update Fee Collectors", action: "fees", icon: `<svg class="relative -top-[1px] text-purple-400 cursor-pointer inline-flex w-5 h-5" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
<circle cx="9" cy="7" r="4"/>
<path d="m22 2-5 10-5-5 10-5z"/>
</svg>` },
                    {
                        name: "Retire", action: "delete", icon: `<svg class="relative -top-[1px] text-red-400 cursor-pointer inline-flex w-5 h-5" width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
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
        // if (!this.dropdown.list || this.dropdown.list.length === 0) {
        //     this.loadAlgos();
        // }
    },
    methods: {
  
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

        handleAlgoAction(action, vault) {
            this.selectedAlgo = vault;
            switch (action.action) {
                case 'select':
                    this.selectAlgo(vault, this.filteredAlgos.indexOf(vault));
                    break;
                case 'allocate':
                    this.showAllocateFunds = true;
                    break;
                case 'return':
                    this.showReturnProfit = true;
                    break;
                case 'withdraw':
                    this.withdrawFunds(vault);
                    break;
                case 'fees':
                    this.showUpdateFees = true;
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

        withdrawFunds(vault) {
            this.emitter.emit('alert', {
                type: 'info',
                message: `Withdraw funds from ${vault.name} - Feature coming soon`
            });
        },

        retireVault(id) {
            this.QSignal.retrieve('vaults/retire', {
                topic: 'vaults/retire',
                data: {
                    vaultId: id,
                },
            }, (data) => {
                this.showConfirmDialog = false;
                this.reloadVaults();
                this.emitter.emit('alert', {
                    type: 'success',
                    message: 'Vault retired successfully'
                });
            });
        },

        reloadVaults() {
            this.loading = true;
            this.QSignal.retrieve('vaults', {
                topic: 'vaults',
                data: {
                    text: '🔻 vault management',
                    config: JSON.stringify(this.config || {}),
                },
            }, (data) => {
                const vaults = data.data.vaults.map((vault) => {
                    return {
                        ...vault
                    }
                });
                console.log('vaults: ', vaults);
                this.algos = vaults;
                this.loading = false;
            });
        },

        loadAlgos() {
            this.reloadVaults();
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