<template>
  <div ref="BL" :class="dropdownStates.returnForm ? 'z-50' : ''" class="dropdown relative z-40">
    <div v-if="dropdownStates.returnForm" class="fixed inset-0 flex items-center justify-center">
      <div class="bg-columns min-h-[400px] w-[690px] border border-theme-lux overflow-hidden rounded-box shadow-md">
        <div class="p-3 border-b border-theme-lux">
          <h3 class="text-[12px] font-semibold text-theme-secondary">
            <svg class="w-4 h-4 text-green-600 inline-flex mb-0.5" xmlns="http://www.w3.org/2000/svg" width="24"
                 height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
              <path d="M3 3v18h18"/>
              <path d="m19 9-5 5-4-4-3 3"/>
            </svg>
            Return Profit - {{ vaultName }}
          </h3>
        </div>

        <div class="p-4 space-y-4">
          <!-- Vault Performance Summary -->
          <div class="bg-theme-tertiary p-3 rounded-lg ">
            <h4 class="text-[12px] font-medium text-theme-primary mb-2">Vault Performance</h4>
            <div class="grid grid-cols-3 gap-4 text-[11px]">
              <div>
                <span class="text-theme-muted">Total Value:</span>
                <span class="font-medium text-theme-primary ml-2">${{ vaultStats.totalValue.toLocaleString() }}</span>
              </div>
              <div>
                <span class="text-theme-muted">Total Profit:</span>
                <span class="font-medium ml-2" :class="vaultStats.totalProfit >= 0 ? 'text-green-500' : 'text-red-500'">
                  ${{ vaultStats.totalProfit.toLocaleString() }}
                </span>
              </div>
              <div>
                <span class="text-theme-muted">ROI:</span>
                <span class="font-medium ml-2" :class="vaultStats.roi >= 0 ? 'text-green-500' : 'text-red-500'">
                  {{ vaultStats.roi >= 0 ? '+' : '' }}{{ vaultStats.roi.toFixed(2) }}%
                </span>
              </div>
            </div>
          </div>

          <!-- Return Options -->
          <div class="space-y-3">
            <h4 class="text-[12px] font-medium text-theme-tertiary">Return Options</h4>
            
            <div class="space-y-2">
              <label class="flex items-center space-x-2">
                <input type="radio" v-model="returnOption" value="partial" class="text-blue-600">
                <span class="text-[12px] text-theme-primary">Partial Return</span>
              </label>
              <label class="flex items-center space-x-2">
                <input type="radio" v-model="returnOption" value="full" class="text-blue-600">
                <span class="text-[12px] text-theme-primary">Full Return (Close Vault)</span>
              </label>
            </div>

            <!-- Partial Return Amount -->
            <div v-if="returnOption === 'partial'" class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">Return Amount (USD)</label>
              <input v-model="returnAmount" type="number"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                     :max="vaultStats.totalProfit"
                     placeholder="Enter amount to return">
              <p class="text-[10px] text-theme-muted">Maximum available: ${{ vaultStats.totalProfit.toLocaleString() }}</p>
            </div>

            <!-- Return Distribution Preview -->
            <div v-if="depositors.length > 0 && (returnOption === 'full' || (returnOption === 'partial' && returnAmount > 0))" 
                 class="bg-theme-tertiary p-3 rounded-lg">
              <h4 class="text-[12px] font-medium text-theme-primary mb-2">Distribution Preview</h4>
              <div class="space-y-1 max-h-[150px] overflow-y-auto">
                <div v-for="depositor in depositors" :key="depositor.id" 
                     class="flex justify-between items-center text-[11px] py-1">
                  <span class="font-mono">{{ depositor.address.slice(0, 6) }}...{{ depositor.address.slice(-4) }}</span>
                  <span class="font-medium text-green-500">
                    +${{ calculateReturn(depositor).toLocaleString() }}
                  </span>
                </div>
              </div>
              <div class="border-t border-theme-lux mt-2 pt-2">
                <div class="flex justify-between items-center text-[11px] font-medium">
                  <span>Total Distribution:</span>
                  <span class="text-green-500">+${{ totalDistribution.toLocaleString() }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Confirmation -->
          <div v-if="returnOption" class="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <p class="text-[11px] text-yellow-800 dark:text-yellow-200">
              <strong>Warning:</strong> 
              {{ returnOption === 'full' ? 'This will close the vault and return all funds to depositors.' : 'This will distribute profits to depositors based on their share percentage.' }}
              This action cannot be undone.
            </p>
          </div>
        </div>

        <div class="flex justify-end gap-2 p-3 border-t border-theme-lux">
          <button @click="closeForm"
                  class="px-3 py-1 text-[12px] font-medium text-theme-secondary hover:bg-[#f0f0f0] rounded">
            Cancel
          </button>
          <button @click="executeReturn" :disabled="loading || !canExecuteReturn"
                  class="px-3 py-1 text-[12px] font-medium text-white bg-green-600 hover:bg-green-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="loading"
                  class="inline-block w-3 h-3 mr-1 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            {{ loading ? 'Processing...' : (returnOption === 'full' ? 'Close Vault & Return' : 'Return Profit') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReturnProfit',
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
        returnForm: true
      },
      returnOption: '',
      returnAmount: '',
      depositors: [],
      vaultStats: {
        totalValue: 0,
        totalProfit: 0,
        roi: 0
      }
    }
  },
  computed: {
    vaultName() {
      return this.vault?.name || 'Unknown Vault';
    },
    canExecuteReturn() {
      if (this.returnOption === 'full') return true;
      if (this.returnOption === 'partial') {
        return this.returnAmount > 0 && this.returnAmount <= this.vaultStats.totalProfit;
      }
      return false;
    },
    totalDistribution() {
      if (this.returnOption === 'full') {
        return this.vaultStats.totalProfit;
      } else if (this.returnOption === 'partial') {
        return parseFloat(this.returnAmount) || 0;
      }
      return 0;
    }
  },
  mounted() {
    this.loadVaultData();
  },
  methods: {
    closeForm() {
      this.dropdownStates.returnForm = false;
      this.$emit('close');
    },

    loadVaultData() {
      // Load depositors
      this.QSignal.retrieve('vaults/depositors', {
        topic: 'vaults/depositors',
        data: {
          vaultId: this.vault.id
        }
      }, (data) => {
        this.depositors = data.data.depositors || [];
      });

      // Load vault performance
      this.QSignal.retrieve('vaults/performance', {
        topic: 'vaults/performance',
        data: {
          vaultId: this.vault.id
        }
      }, (data) => {
        this.vaultStats = {
          totalValue: data.data.totalValue || 0,
          totalProfit: data.data.totalProfit || 0,
          roi: data.data.roi || 0
        };
      });
    },

    calculateReturn(depositor) {
      const sharePercent = parseFloat(depositor.sharePercent) / 100;
      return this.totalDistribution * sharePercent;
    },

    executeReturn() {
      this.loading = true;
      
      const returnData = {
        vaultId: this.vault.id,
        returnType: this.returnOption,
        amount: this.returnOption === 'full' ? this.vaultStats.totalProfit : parseFloat(this.returnAmount),
        distributions: this.depositors.map(depositor => ({
          address: depositor.address,
          amount: this.calculateReturn(depositor)
        }))
      };

      this.QSignal.retrieve('vaults/return-profit', {
        topic: 'vaults/return-profit',
        data: returnData
      }, (data) => {
        this.loading = false;
        this.closeForm();
        this.callback();
        this.emitter.emit('alert', {
          type: 'success',
          message: `Profit ${this.returnOption === 'full' ? 'returned and vault closed' : 'distributed'} successfully`
        });
      });
    }
  }
}
</script>