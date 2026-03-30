<template>
  <div ref="BL" :class="dropdownStates.allocateForm ? 'z-50' : ''" class="dropdown relative z-40">
    <div v-if="dropdownStates.allocateForm" class="fixed inset-0 flex items-center justify-center">
      <div class="bg-columns min-h-[500px] w-[690px] border border-theme-lux overflow-hidden rounded-box shadow-md">
        <div class="p-3 border-b border-theme-lux">
          <h3 class="text-[12px] font-semibold text-theme-secondary">
            <svg class="w-4 h-4 text-blue-600 inline-flex mb-0.5" xmlns="http://www.w3.org/2000/svg" width="24"
                 height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            Allocate Funds - {{ vaultName }}
          </h3>
        </div>

        <div class="p-4 space-y-4">
          <!-- Current Depositors Table -->
          <div v-if="depositors.length > 0">
            <h4 class="text-[12px] font-medium text-theme-tertiary mb-2">Current Depositors</h4>
            <div class="overflow-x-auto max-h-[200px] border border-theme-lux rounded-lg">
              <table class="w-full text-xs">
                <thead class="bg-theme-tertiary">
                  <tr>
                    <th class="px-3 py-2 text-left font-normal text-theme-muted">Address</th>
                    <th class="px-3 py-2 text-left font-normal text-theme-muted">Amount</th>
                    <th class="px-3 py-2 text-left font-normal text-theme-muted">Share %</th>
                    <th class="px-3 py-2 text-left font-normal text-theme-muted">Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="depositor in depositors" :key="depositor.id" class="border-b border-theme-lux">
                    <td class="px-3 py-2">
                      <div class="flex items-center gap-2">
                        <div class="w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                          <span class="text-white text-[10px] font-bold">{{ depositor.address.slice(2, 4).toUpperCase() }}</span>
                        </div>
                        <div>
                          <div class="font-mono text-[11px]">{{ depositor.address.slice(0, 6) }}...{{ depositor.address.slice(-4) }}</div>
                          <div class="text-[10px] opacity-50">{{ depositor.ens || 'No ENS' }}</div>
                        </div>
                      </div>
                    </td>
                    <td class="px-3 py-2 font-medium">${{ depositor.amount.toLocaleString() }}</td>
                    <td class="px-3 py-2">{{ depositor.sharePercent }}%</td>
                    <td class="px-3 py-2 text-[11px]">{{ formatDate(depositor.joinDate) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Add New Depositor -->
          <div class="space-y-3">
            <h4 class="text-[12px] font-medium text-theme-tertiary">Add New Depositor</h4>
            
            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">Wallet Address</label>
              <input v-model="newDepositor.address" type="text"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none font-mono"
                     placeholder="0x1234567890abcdef1234567890abcdef12345678">
            </div>

            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">Deposit Amount (USD)</label>
              <input v-model="newDepositor.amount" type="number"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                     placeholder="1000">
            </div>

            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-theme-tertiary">ENS Name (Optional)</label>
              <input v-model="newDepositor.ens" type="text"
                     class="w-full h-[30px] px-2 text-[12px] bg-theme-tertiary border border-theme-lux rounded-md focus:ring-2 focus:ring-gray-600 outline-none"
                     placeholder="vitalik.eth">
            </div>

            <button @click="addDepositor" :disabled="!isValidDepositor"
                    class="w-full h-[30px] text-[12px] font-medium text-action-button bg-action-button hover:bg-[#555] rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
              Add Depositor
            </button>
          </div>

          <!-- Summary -->
          <div v-if="depositors.length > 0" class="bg-theme-tertiary p-3 rounded-lg">
            <h4 class="text-[12px] font-medium text-theme-primary mb-2">Summary</h4>
            <div class="grid grid-cols-2 gap-4 text-[11px]">
              <div>
                <span class="text-theme-muted">Total Depositors:</span>
                <span class="font-medium text-theme-primary ml-2">{{ depositors.length }}</span>
              </div>
              <div>
                <span class="text-theme-muted">Total Amount:</span>
                <span class="font-medium text-theme-primary ml-2">${{ totalAmount.toLocaleString() }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 p-3 border-t border-theme-lux">
          <button @click="closeForm"
                  class="px-3 py-1 text-[12px] font-medium text-theme-secondary hover:bg-[#f0f0f0] rounded">
            Close
          </button>
          <button @click="saveAllocations" :disabled="loading || depositors.length === 0"
                  class="px-3 py-1 text-[12px] font-medium text-action-button bg-action-button hover:bg-[#555] rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="loading"
                  class="inline-block w-3 h-3 mr-1 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            {{ loading ? 'Saving...' : 'Save Allocations' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AllocateFunds',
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
        allocateForm: true
      },
      depositors: [],
      newDepositor: {
        address: '',
        amount: '',
        ens: ''
      }
    }
  },
  computed: {
    vaultName() {
      return this.vault?.name || 'Unknown Vault';
    },
    isValidDepositor() {
      return this.newDepositor.address && 
             this.newDepositor.amount > 0 &&
             this.newDepositor.address.length === 42 &&
             this.newDepositor.address.startsWith('0x');
    },
    totalAmount() {
      return this.depositors.reduce((sum, depositor) => sum + depositor.amount, 0);
    }
  },
  mounted() {
    this.loadDepositors();
  },
  methods: {
    closeForm() {
      this.dropdownStates.allocateForm = false;
      this.$emit('close');
    },

    loadDepositors() {
      this.QSignal.retrieve('vaults/depositors', {
        topic: 'vaults/depositors',
        data: {
          vaultId: this.vault.id
        }
      }, (data) => {
        this.depositors = data.data.depositors || [];
        this.calculateShares();
      });
    },

    addDepositor() {
      if (!this.isValidDepositor) return;

      const depositor = {
        id: Date.now(),
        address: this.newDepositor.address,
        amount: parseFloat(this.newDepositor.amount),
        ens: this.newDepositor.ens || null,
        joinDate: new Date().toISOString(),
        sharePercent: 0
      };

      this.depositors.push(depositor);
      this.calculateShares();
      
      // Reset form
      this.newDepositor = {
        address: '',
        amount: '',
        ens: ''
      };
    },

    calculateShares() {
      const total = this.totalAmount;
      this.depositors.forEach(depositor => {
        depositor.sharePercent = total > 0 ? ((depositor.amount / total) * 100).toFixed(2) : 0;
      });
    },

    saveAllocations() {
      this.loading = true;
      
      this.QSignal.retrieve('vaults/allocate', {
        topic: 'vaults/allocate',
        data: {
          vaultId: this.vault.id,
          depositors: this.depositors
        }
      }, (data) => {
        this.loading = false;
        this.closeForm();
        this.callback();
        this.emitter.emit('alert', {
          type: 'success',
          message: 'Fund allocations saved successfully'
        });
      });
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  }
}
</script>