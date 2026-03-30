<template>
    <div class="fixed inset-0 flex items-center justify-center" v-if="confirmObject.dropdownComponent">
        <!-- Backdrop overlay -->
        <div v-if="false" class="absolute inset-0 bg-black/30"></div>
        
        <div ref="CONFM" class="relative">
            <div tabindex="0" 
                class="relative border border-theme-lux w-[290px] min-h-[170px] z-50 flex flex-col p-0 py-1 bg-theme-secondary rounded-box shadow-md">
                <div class="w-full z-50">
                    <div class="overflow-y-auto px-0 py-0">
                        <div class="px-4 py-1 pb-2 pt-3">
                            <div class="text-center sm:text-left">
                                <h3 class="text-[13px] font-medium leading-6 text-theme-primary mb-2">
                                    {{ title }}
                                </h3>
                                <div class="bg-theme-primary border-t border-theme-lux h-[2px] mb-0 flex justify-between items-center"></div>
                                <div class="mt-2">
                                    <p class="text-[12px] text-theme-tertiary">
                                        {{ message }}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="px-4 py-1 w-full flex justify-between space-x-3">
                            <button @click="onCancel" 
                                class="cursor-pointer inline-flex justify-center rounded-lg bg-theme-tertiary px-10 py-1.5 text-[12px] font-medium text-theme-primary">
                                {{ cancelText }}
                            </button>
                            <button @click="onConfirm" 
                                class="cursor-pointer inline-flex justify-center rounded-lg bg-red-500 px-10 py-1.5 text-[12px] font-medium text-white shadow-sm">
                                {{ confirmText }}
                            </button>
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
        /*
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
        */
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
