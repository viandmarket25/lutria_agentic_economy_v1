<template>

        <div class="relative   ">
        <div ref="CONFM" :class="confirmObject.dropdownComponent ? ` z-50  flex justify-center   border ` : ``" class=" w-full dropdown relative z-40 ">
            <span tabindex="0" role="button" ref="closeCONFM" id="article-type-dropdowm" type="button"
                :class="confirmObject.dropdownComponent ? ' shadow-sm ' : ' '" 
                class=" w-full cursor-pointer  px-0 inline-flex items-center gap-x-2 text-xs font-medium 
                rounded-lg 
                 text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                <span class=" flex flex-grow ">
                  
                    <span
                        class="w-[120px]  cursor-pointer px-0.5  text-[12px]   text-theme-tertiary focus:outline-none focus:ring-1 focus:ring-accent flex justify-start items-center">
                      
                    </span>
                </span>
            </span>

            <div tabindex="0" v-if="confirmObject.dropdownComponent"
                class=" border border-theme-lux absolute w-[350px] min-h-[170px] z-50  flex flex-col p-0 py-1  bg-theme-secondary rounded-box z-[1] shadow">
                <div class="w-full z-50">
                
                    <div class="overflow-y-auto px-0 py-3">
           
                    </div>
                   
                </div>
            </div>
        </div>
    </div>



    <div v-if="isVisible && false " class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center">
            <!-- Overlay -->
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
            <!-- Dialog -->
            <div class="relative transform overflow-hidden rounded-lg bg-theme-secondary border border-theme-lux shadow-xl transition-all sm:w-full sm:max-w-lg">
                <div class="px-4 pb-4 pt-5 sm:p-6">
                    <div class="text-center sm:text-left">
                        <h3 class="text-base font-semibold leading-6 text-theme-primary mb-2">
                            {{ title }}
                        </h3>
                        <div class="mt-2">
                            <p class="text-sm text-theme-tertiary">
                                {{ message }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 gap-2">
                    <button @click="onConfirm" 
                        class="inline-flex w-full justify-center rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-accent/90 sm:w-auto">
                        {{ confirmText }}
                    </button>
                    <button @click="onCancel" 
                        class="mt-3 inline-flex w-full justify-center rounded-md bg-theme-hover px-3 py-2 text-sm font-semibold text-theme-primary shadow-sm hover:bg-theme-hover/90 sm:mt-0 sm:w-auto">
                        {{ cancelText }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        isVisible: {
            type: Boolean,
            default: false
        },
        title: {
            type: String,
            default: 'Confirm Action'
        },
        message: {
            type: String,
            required: true
        },
        confirmText: {
            type: String,
            default: 'Confirm'
        },
        cancelText: {
            type: String,
            default: 'Cancel'
        },
        onConfirmCallback: {
            type: Function,
            required: true
        },
        onCancelCallback: {
            type: Function,
            required: true
        },

    },
    data() {
        return {
            searchQuery: '',
            showMessage: false,
            confirmObject: {
                dropdownComponent: true
            }
        };
    },
    mounted() {

        this.GlobalDropdownHandler(
            this.$refs.CONFM,
            this.$refs.closeCONFM,
            this.confirmObject,
            "dropdownComponent",
            {
                outside: true,
                trigger: true,
            }
        );
    },
    methods: {
        onConfirm() {
            this.onConfirmCallback();
        },
        onCancel() {
            this.onCancelCallback();
        }
    }
}
</script>
