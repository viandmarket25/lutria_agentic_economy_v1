<template>
  <div ref="BL" :class="dropdownStates.feeForm ? 'z-50' : ''" class="dropdown relative z-40">
    <div v-if="dropdownStates.feeForm" class="fixed inset-0 flex items-center justify-center">
      <div class="bg-columns min-h-[400px] w-[690px] border border-theme-lux overflow-hidden rounded-box shadow-md">
        <div class="p-3 border-b border-theme-lux">
          <h3 class="text-[12px] font-semibold text-theme-secondary">
            <svg class="w-4 h-4 text-purple-600 inline-flex mb-0.5" xmlns="http://www.w3.org/2000/svg" width="24"
                 height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="m22 2-5 10-5-5 10-5z"/>
            </svg>
            Update Fee Collectors - {{ vaultName }}
          </h3>
        </div>

        <div class="p-4 space-y-4">
          <!-- Current Fee Structure -->
          <div class="bg-theme-tertiary p-3 rounded-lg">
            <h4 class="text-[12px] font-medium text-theme-primary mb-2">Current Fee Structure</h4>
            <div class="grid grid-cols-2 gap-4 text-[11px]">
              <div>
                <span class="text-theme-muted">Management Fee:</span>
                <span class="font-medium text-theme-primary ml-2">{{ vault.managementFee }}%</span>
              </div>
              <div>
                <span class="text-theme-muted">Performance Fee:</span>
                <span class="font-medium text-theme-primary ml-2">{{ vault.performanceFee }}%</span>
              </div>
            </div>
          </div>

          <!-- Fee Collector Addresses -->
          <div class="space-y-3">
            <h4 class="text-[12px] font-medium text-theme-tertiary">Fee Collector Addresses</h4>
            
            <!-- Primary Fee Collector -->
            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">
                Primary Fee Collector (50% of fees)
                <span class="text-red-500">*</span>
              </label>
              <input v-model="feeCollectors.primary" type="text"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none font-mono"
                     placeholder="0x1234567890abcdef1234567890abcdef12345678">
              <p class="text-[10px] text-theme-muted">This address will receive 50% of all collected fees</p>
            </div>

            <!-- Secondary Fee Collector -->
            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">
                Secondary Fee Collector (30% of fees)
              </label>
              <input v-model="feeCollectors.secondary" type="text"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none font-mono"
                     placeholder="0x1234567890abcdef1234567890abcdef12345678">
              <p class="text-[10px] text-theme-muted">This address will receive 30% of all collected fees</p>
            </div>

            <!-- Tertiary Fee Collector -->
            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">
                Tertiary Fee Collector (20% of fees)
              </label>
              <input v-model="feeCollectors.tertiary" type="text"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none font-mono"
                     placeholder="0x1234567890abcdef1234567890abcdef12345678">
              <p class="text-[10px] text-theme-muted">This address will receive 20% of all collected fees</p>
            </div>
          </div>

          <!-- Fee Distribution Preview -->
          <div v-if="hasValidPrimary" class="bg-theme-tertiary p-3 rounded-lg">
            <h4 class="text-[12px] font-medium text-theme-primary mb-2">Fee Distribution Preview</h4>
            <div class="space-y-2 text-[11px]">
              <div class="flex justify-between items-center">
                <span class="font-mono">{{ feeCollectors.primary.slice(0, 6) }}...{{ feeCollectors.primary.slice(-4) }}</span>
                <span class="font-medium text-green-500">50%</span>
              </div>
              <div v-if="feeCollectors.secondary" class="flex justify-between items-center">
                <span class="font-mono">{{ feeCollectors.secondary.slice(0, 6) }}...{{ feeCollectors.secondary.slice(-4) }}</span>
                <span class="font-medium text-green-500">30%</span>
              </div>
              <div v-if="feeCollectors.tertiary" class="flex justify-between items-center">
                <span class="font-mono">{{ feeCollectors.tertiary.slice(0, 6) }}...{{ feeCollectors.tertiary.slice(-4) }}</span>
                <span class="font-medium text-green-500">20%</span>
              </div>
              <div v-if="remainingPercentage > 0" class="flex justify-between items-center border-t border-theme-lux pt-2">
                <span class="text-theme-muted">Remaining (stays in vault):</span>
                <span class="font-medium text-theme-primary">{{ remainingPercentage }}%</span>
              </div>
            </div>
          </div>

          <!-- Validation Messages -->
          <div v-if="validationErrors.length > 0" class="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
            <ul class="text-[11px] text-red-800 dark:text-red-200 space-y-1">
              <li v-for="error in validationErrors" :key="error">• {{ error }}</li>
            </ul>
          </div>
        </div>

        <div class="flex justify-end gap-2 p-3 border-t border-theme-lux">
          <button @click="closeForm"
                  class="px-3 py-1 text-[12px] font-medium text-theme-secondary hover:bg-[#f0f0f0] rounded">
            Cancel
          </button>
          <button @click="updateFeeCollectors" :disabled="loading || !isValid"
                  class="px-3 py-1 text-[12px] font-medium text-action-button bg-action-button hover:bg-[#555] rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="loading"
                  class="inline-block w-3 h-3 mr-1 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            {{ loading ? 'Updating...' : 'Update Fee Collectors' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UpdateFeeCollectors',
  props: {
    vault: {
      type: Object,
      required: true
    },
    callback: {
      type: Function,
      required: true
    }
  },
  data() {
    return {
      loading: false,
      dropdownStates: {
        feeForm: true
      },
      feeCollectors: {
        primary: '',
        secondary: '',
        tertiary: ''
      }
    }
  },
  computed: {
    vaultName() {
      return this.vault?.name || 'Unknown Vault';
    },
    hasValidPrimary() {
      return this.isValidAddress(this.feeCollectors.primary);
    },
    remainingPercentage() {
      let used = 0;
      if (this.feeCollectors.primary) used += 50;
      if (this.feeCollectors.secondary) used += 30;
      if (this.feeCollectors.tertiary) used += 20;
      return 100 - used;
    },
    validationErrors() {
      const errors = [];
      
      if (!this.feeCollectors.primary) {
        errors.push('Primary fee collector address is required');
      } else if (!this.isValidAddress(this.feeCollectors.primary)) {
        errors.push('Primary fee collector address is invalid');
      }
      
      if (this.feeCollectors.secondary && !this.isValidAddress(this.feeCollectors.secondary)) {
        errors.push('Secondary fee collector address is invalid');
      }
      
      if (this.feeCollectors.tertiary && !this.isValidAddress(this.feeCollectors.tertiary)) {
        errors.push('Tertiary fee collector address is invalid');
      }
      
      // Check for duplicate addresses
      const addresses = [this.feeCollectors.primary, this.feeCollectors.secondary, this.feeCollectors.tertiary]
        .filter(addr => addr && this.isValidAddress(addr));
      const uniqueAddresses = [...new Set(addresses)];
      
      if (addresses.length !== uniqueAddresses.length) {
        errors.push('Fee collector addresses must be unique');
      }
      
      return errors;
    },
    isValid() {
      return this.validationErrors.length === 0;
    }
  },
  mounted() {
    this.loadCurrentFeeCollectors();
  },
  methods: {
    closeForm() {
      this.dropdownStates.feeForm = false;
      this.$emit('close');
    },

    isValidAddress(address) {
      return address && 
             address.length === 42 && 
             address.startsWith('0x') &&
             /^0x[a-fA-F0-9]{40}$/.test(address);
    },

    loadCurrentFeeCollectors() {
      this.QSignal.retrieve('vaults/fee-collectors', {
        topic: 'vaults/fee-collectors',
        data: {
          vaultId: this.vault.id
        }
      }, (data) => {
        if (data.data.feeCollectors) {
          this.feeCollectors = {
            primary: data.data.feeCollectors.primary || '',
            secondary: data.data.feeCollectors.secondary || '',
            tertiary: data.data.feeCollectors.tertiary || ''
          };
        }
      });
    },

    updateFeeCollectors() {
      if (!this.isValid) return;
      
      this.loading = true;
      
      this.QSignal.retrieve('vaults/update-fee-collectors', {
        topic: 'vaults/update-fee-collectors',
        data: {
          vaultId: this.vault.id,
          feeCollectors: {
            primary: this.feeCollectors.primary,
            secondary: this.feeCollectors.secondary || null,
            tertiary: this.feeCollectors.tertiary || null
          }
        }
      }, (data) => {
        this.loading = false;
        this.closeForm();
        this.callback();
        this.emitter.emit('alert', {
          type: 'success',
          message: 'Fee collectors updated successfully'
        });
      });
    }
  }
}
</script>