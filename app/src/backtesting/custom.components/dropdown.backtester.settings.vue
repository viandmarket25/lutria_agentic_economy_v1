<template>
    <div class="relative flex ">
        <div ref="DRP" :class="parentObject.dropdownComponent ? ` z-50` : ``" class=" w-full dropdown relative z-40 ">
         
            <span tabindex="0" role="button" ref="closeDRP" id="layout-settings" type="button"
                class=" relative -top-[2px]  w-full cursor-pointer px-0 inline-flex items-center gap-x-0 text-xs font-medium rounded-lg text-gray-800 disabled:opacity-50 disabled:pointer-events-none">
                <span class="relative  flex ">
                    <span class="  hover:opacity-80  rounded-[4px] relative  flex flex-grow ">
                        <span
                            class="  px-0.5 font-medium min-w-[20px]  cursor-pointer   text-[12px]   text-theme-secondary focus:outline-none  flex justify-start items-center">
                            <span class=" px-0.5 py-0  text-[11px]  text-theme-secondary   ">
                                <svg class=" relative text-theme-tertiary w-4 h-4 inline-flex " width="40" height="40"
                                    viewBox="6 6 28 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                        d="M20 8C19.3126 8 18.6878 8.16986 18.0197 8.44611C17.3797 8.71079 16.6409 9.09945 15.7345 9.57626L12.6407 11.2038C11.6573 11.7211 10.8568 12.1422 10.2366 12.551C9.58953 12.9776 9.07363 13.4311 8.69629 14.0441C8.31905 14.657 8.15344 15.3105 8.07509 16.062C7.99997 16.7826 7.99998 17.6617 8 18.7423V21.2577C7.99998 22.3383 7.99997 23.2174 8.07509 23.938C8.15344 24.6895 8.31905 25.343 8.69629 25.9559C9.07363 26.5689 9.58953 27.0224 10.2366 27.449C10.8568 27.8578 11.6572 28.2789 12.6406 28.7962L15.7345 30.4237C16.6409 30.9005 17.3797 31.2892 18.0197 31.5539C18.6878 31.8301 19.3126 32 20 32C20.6874 32 21.3122 31.8301 21.9803 31.5539C22.6203 31.2892 23.3591 30.9005 24.2655 30.4237L27.3594 28.7961C28.3428 28.2788 29.1432 27.8578 29.7634 27.449C30.4105 27.0224 30.9264 26.5689 31.3037 25.9559C31.6809 25.343 31.8466 24.6895 31.9249 23.938C32 23.2174 32 22.3383 32 21.2577V18.7423C32 17.6617 32 16.7826 31.9249 16.062C31.8466 15.3105 31.6809 14.657 31.3037 14.0441C30.9264 13.4311 30.4105 12.9776 29.7634 12.551C29.1819 12.1678 28.4421 11.7737 27.5416 11.2997L27.3593 11.2038L24.2655 9.57626C23.3591 9.09944 22.6203 8.71079 21.9803 8.44611C21.3122 8.16986 20.6874 8 20 8ZM15.0255 20C15.0255 17.3545 17.2499 15.2051 20 15.2051C22.7501 15.2051 24.9745 17.3545 24.9745 20C24.9745 22.6455 22.7501 24.7949 20 24.7949C17.2499 24.7949 15.0255 22.6455 15.0255 20Z"
                                        fill="currentColor" />
                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                        d="M16.9455 20C16.9455 18.3688 18.3158 17.0513 20 17.0513C21.6842 17.0513 23.0545 18.3688 23.0545 20C23.0545 21.6312 21.6842 22.9487 20 22.9487C18.3158 22.9487 16.9455 21.6312 16.9455 20Z"
                                        fill="currentColor" />
                                </svg></span>
                        </span>
                    </span>
                </span>
            </span>

            <div tabindex="0" v-if="parentObject.dropdownComponent"
                class="  border-theme-lux absolute w-[290px] ml-[20px] -mt-[20px] min-h-[170px] z-50  flex flex-col p-0 py-1   bg-[#1a1c21] rounded z-[1] shadow">
                <div class="w-full z-50 pt-1.5 ">


                    <div v-for="(item, index) in displaySettings" :key="'disp-' + index"
                        class="flex items-center justify-between pl-3 px-1 py-1.5 hover:bg-theme-hover cursor-pointer"
                        @click="toggleSetting(item,index)">
                        <span class="text-[11.4px] text-theme-secondary">{{ item.label }}</span>

                        <span v-if="item.active" class=" flex justify-end ">
                            <svg class=" border border-theme-lux rounded-[6px]  text-theme-tertiary w-5 h-5 inline-flex mr-0.5 "
                                viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M24.4453 7.07844C23.2956 6.99999 21.8695 7 20.0375 7H19.9625C18.1305 7 16.7044 6.99999 15.5547 7.07844C14.3881 7.15803 13.4331 7.32172 12.5558 7.68508C10.3506 8.59853 8.59853 10.3506 7.68508 12.5558C7.32172 13.4331 7.15803 14.3881 7.07844 15.5547C6.99999 16.7044 7 18.1305 7 19.9625V20.0375C7 21.8695 6.99999 23.2956 7.07844 24.4453C7.15803 25.6119 7.32172 26.5669 7.68508 27.4442C8.59853 29.6494 10.3506 31.4015 12.5558 32.3149C13.4331 32.6783 14.3881 32.842 15.5547 32.9216C16.7044 33 18.1304 33 19.9624 33H20.0376C21.8696 33 23.2956 33 24.4453 32.9216C25.6119 32.842 26.5669 32.6783 27.4442 32.3149C29.6494 31.4015 31.4015 29.6494 32.3149 27.4442C32.6783 26.5669 32.842 25.6119 32.9216 24.4453C33 23.2956 33 21.8696 33 20.0376V19.9624C33 18.1304 33 16.7044 32.9216 15.5547C32.842 14.3881 32.6783 13.4331 32.3149 12.5558C31.4015 10.3506 29.6494 8.59853 27.4442 7.68508C26.5669 7.32172 25.6119 7.15803 24.4453 7.07844ZM26.6807 15.2675C27.0853 15.6434 27.1085 16.2762 26.7325 16.6807L18.3689 25.6807C18.1797 25.8843 17.9143 26 17.6364 26C17.3584 26 17.093 25.8843 16.9038 25.6807L13.2675 21.7677C12.8915 21.3631 12.9147 20.7304 13.3193 20.3544C13.7238 19.9785 14.3566 20.0017 14.7325 20.4062L17.6364 23.531L25.2675 15.3193C25.6434 14.9147 26.2762 14.8915 26.6807 15.2675Z"
                                    fill="currentColor" />
                            </svg>
                        </span>
                        <span v-if="!item.active" class=" flex justify-end ">
                            <svg class=" border border-theme-lux rounded-[6px]  text-transparent w-5 h-5 inline-flex mr-0.5 "
                                viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M24.4453 7.07844C23.2956 6.99999 21.8695 7 20.0375 7H19.9625C18.1305 7 16.7044 6.99999 15.5547 7.07844C14.3881 7.15803 13.4331 7.32172 12.5558 7.68508C10.3506 8.59853 8.59853 10.3506 7.68508 12.5558C7.32172 13.4331 7.15803 14.3881 7.07844 15.5547C6.99999 16.7044 7 18.1305 7 19.9625V20.0375C7 21.8695 6.99999 23.2956 7.07844 24.4453C7.15803 25.6119 7.32172 26.5669 7.68508 27.4442C8.59853 29.6494 10.3506 31.4015 12.5558 32.3149C13.4331 32.6783 14.3881 32.842 15.5547 32.9216C16.7044 33 18.1304 33 19.9624 33H20.0376C21.8696 33 23.2956 33 24.4453 32.9216C25.6119 32.842 26.5669 32.6783 27.4442 32.3149C29.6494 31.4015 31.4015 29.6494 32.3149 27.4442C32.6783 26.5669 32.842 25.6119 32.9216 24.4453C33 23.2956 33 21.8696 33 20.0376V19.9624C33 18.1304 33 16.7044 32.9216 15.5547C32.842 14.3881 32.6783 13.4331 32.3149 12.5558C31.4015 10.3506 29.6494 8.59853 27.4442 7.68508C26.5669 7.32172 25.6119 7.15803 24.4453 7.07844ZM26.6807 15.2675C27.0853 15.6434 27.1085 16.2762 26.7325 16.6807L18.3689 25.6807C18.1797 25.8843 17.9143 26 17.6364 26C17.3584 26 17.093 25.8843 16.9038 25.6807L13.2675 21.7677C12.8915 21.3631 12.9147 20.7304 13.3193 20.3544C13.7238 19.9785 14.3566 20.0017 14.7325 20.4062L17.6364 23.531L25.2675 15.3193C25.6434 14.9147 26.2762 14.8915 26.6807 15.2675Z"
                                    fill="currentColor" />
                            </svg>
                        </span>
                    </div>

                    <div class="px-3 py-1.5 hover:bg-theme-hover cursor-pointer border-t border-theme-lux mt-1">
                        <span class="text-xs return-b opacity-70 ">Return to Default</span>
                    </div>

                    <div class="px-3 pt-1 pb-0.5 text-[10px] text-theme-tertiary text-right">
                        safilara v0.1-2025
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
        displaySettings:{
            type: Object,
            required: true
        },
    },
    data() {
        return {
            searchQuery: '',
            showMessage: false,
            parentObject: {
                dropdownComponent: false
            },
            settings: [
                { label: 'Volume Profile', key: 'volumeProfile', active: true },
                { label: 'Whale Orders', key: 'whaleOrders', active: false },
                { label: 'Enable Sound', key: 'sound', active: true },
                { label: 'Show DOM', key: 'dom', active: false },
                { label: 'Liquidation Levels', key: 'liquidations', active: true }
            ],
            options: [
                { label: 'Settings', key: 'settings' },
                { label: 'Layout Presets', key: 'presets' }
            ],


            tradingSettings: [
                // { label: 'Skip Open Order Confirmation', key: 'skipOpenConfirm', active: false },
                // { label: 'Skip Close Position Confirmation', key: 'skipCloseConfirm', active: false },
                // { label: 'Opt Out of Spot Dusting', key: 'optOutDusting', active: true },
                // { label: 'Persist Trading Connection', key: 'persistConnection', active: true }
            ],
            xdisplaySettings: [
                { label: 'Display History', key: 't-history', active: true },
                { label: 'Display RRR', key: 't-rrr', active: true },
                // { label: 'Display Supple & Demand zones', key: 'supplyDemand', active: false },
                // { label: 'Display Ask & Bid Footprint', key: 'askbidFootprint', active: false },
                // { label: 'Show Imbalance', key: 'askbidFootprint', active: false },
                // { label: 'Show High Volume Areas', key: 'highva', active: false },
                // { label: 'Display POC', key: 'poc', active: true },
                // { label: 'Display Whale orders', key: 'whales', active: false },

                // { label: 'Disable Playing Sound For Fills', key: 'disableFillSounds', active: false },
                // { label: 'Animate Order Book', key: 'animateOrderBook', active: true },
                // { label: 'Order Book Set Size on Click', key: 'orderBookClickSize', active: false },
                // { label: 'Show Buys and Sells on Chart', key: 'showTradesOnChart', active: true },
                // { label: 'Hide PNL', key: 'hidePNL', active: false },
                // { label: 'Show All Warnings', key: 'showAllWarnings', active: true }
            ]



        };
    },
    mounted() {

        this.GlobalDropdownHandler(
            this.$refs.DRP,
            this.$refs.closeDRP,
            this.parentObject,
            "dropdownComponent",
            {
                outside: false,
                trigger: true,
            }
        );
    },
    methods: {
        toggleSetting(item,index){
          //  this.displaySettings[index].active = ! this.displaySettings[index].active
            this.callback(item,index )

        }


    }
}
</script>

<style scoped>
/* Optional additional styles */

.return-b {
    color: rgba(255, 147, 0, 1);
}
</style>