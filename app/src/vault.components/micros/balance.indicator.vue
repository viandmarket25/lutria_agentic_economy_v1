<template>
  <div class="z-50 border-theme-lux text-theme-primary px-3 py-0.5 flex items-center space-x-4 text-xs">
    <!-- Wallet Connection Section -->
    <div class="min-w-[70px] flex items-center gap-x-[3px] mb-0 h-[22px]">
      <!-- Connect Wallet Button (shown when not connected) -->
      <button 
        v-if="!isConnected"
        @click="showWalletModal = true"
        class="h-full py-0.5 px-3 bg-action-button hover:opacity-80 text-action-button text-[11px] font-medium rounded-md transition-all duration-200 hover:shadow-lg"
      >
        Connect Wallet
      </button>

      <!-- Connected State -->
      <div v-if="isConnected" class="flex items-center space-x-2">
        <!-- Wallet Address -->
        <div 
          @click="copyAddress"
          class="flex items-center cursor-pointer group"
          :title="`Click to copy: ${account}`"
        >
          <div class="w-2 h-2 rounded-full bg-green-500 mr-1.5"></div>
          <span class="font-medium text-green-500 group-hover:text-green-400 transition-colors">
            {{ truncateAddress(account) }}
          </span>
          <svg class="w-3 h-3 ml-1 text-theme-tertiary group-hover:text-theme-secondary transition-colors" 
               xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
        </div>

        <!-- Action Buttons -->
        <button @click="showDepositModal" class="h-full py-0.5 px-2 bg-action-button hover:opacity-80 text-action-button text-[11px] font-medium rounded-md transition-all duration-200 hover:shadow-lg">
          Deposit 
          <svg class="w-[10px] h-[10px] inline-flex -mt-[2px] ml-[8px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M3.97 3.97a.75.75 0 0 1 1.06 0l13.72 13.72V8.25a.75.75 0 0 1 1.5 0V19.5a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1 0-1.5h9.44L3.97 5.03a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
          </svg>
        </button>

        <button @click="showWithdrawModal" class="h-full py-0.5 px-2 bg-green-600 hover:opacity-80 text-white text-[11px] font-medium rounded-md transition-all duration-200 hover:shadow-lg">
          Withdraw 
          <svg class="w-[10px] h-[10px] inline-flex -mt-[2px] ml-[6px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Wallet Selection Modal -->
    <div v-if="showWalletModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-theme-primary rounded-lg p-6 w-80 max-w-full">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">Connect Wallet</h3>
          <button @click="showWalletModal = false" class="text-theme-tertiary hover:text-theme-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="space-y-3">
          <!-- MetaMask -->
          <button 
            @click="connectInjected('metamask')"
            class="w-full flex items-center p-3 border border-theme-secondary rounded-lg hover:bg-theme-secondary hover:bg-opacity-10 transition-colors"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" class="w-8 h-8 mr-3" alt="MetaMask">
            <span class="font-medium">MetaMask</span>
          </button>
          
          <!-- WalletConnect -->
          <button 
            @click="connectWalletConnect"
            class="w-full flex items-center p-3 border border-theme-secondary rounded-lg hover:bg-theme-secondary hover:bg-opacity-10 transition-colors"
          >
            <img src="https://avatars.githubusercontent.com/u/37784886?s=200&v=4" class="w-8 h-8 mr-3 rounded-full" alt="WalletConnect">
            <span class="font-medium">WalletConnect</span>
          </button>
          
          <!-- Coinbase Wallet -->
          <button 
            @click="connectInjected('coinbase')"
            class="w-full flex items-center p-3 border border-theme-secondary rounded-lg hover:bg-theme-secondary hover:bg-opacity-10 transition-colors"
          >
            <img src="https://altcoinsbox.com/wp-content/uploads/2023/04/coinbase-wallet-logo.png" class="w-8 h-8 mr-3" alt="Coinbase Wallet">
            <span class="font-medium">Coinbase Wallet</span>
          </button>
          
          <!-- Other options can be added here -->
        </div>
      </div>
    </div>

    <!-- Balance Display -->
    <div v-if="isConnected" class="flex items-center space-x-1 font-semibold text-violet-400">
      <svg class="w-4 h-4 text-theme-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3" />
      </svg>
      <span>{{ balanceLabel }} <span class="text-theme-tertiary font-normal"> + 0.45 </span><span class="text-theme-tertiary font-normal"> {{ currency }}</span></span>
    </div>
  </div>
</template>

<script>



// import WalletConnect from "@walletconnect/client";
// import QRCodeModal from "@walletconnect/qrcode-modal";
// import Web3 from "web3";

const WalletConnect ={}
const QRCodeModal ={}
const Web3  ={}


export default {
  name: "WalletSummaryPanel",
  props: {
    balance: {
      type: Number,
      required: true,
      default: 1000
    },
    currency: {
      type: String,
      default: "USDC"
    }
  },
  data() {
    return {
      isConnected: false,
      account: "",
      connector: null,
      web3: null,
      showWalletModal: false,
      isConnecting: false
    };
  },
  computed: {
    balanceLabel() {
      return `${this.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
    }
  },
  methods: {
    // Open wallet selection modal
    openWalletModal() {
      this.showWalletModal = true;
    },

    // Handle injected providers (MetaMask, Coinbase, etc.)
    async connectInjected(walletType) {
      this.isConnecting = true;
      this.showWalletModal = false;
      
      try {
        if (window.ethereum) {
          // Request account access
          const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
          
          // Some wallets like Coinbase inject their own providers
          if (walletType === 'coinbase' && window.ethereum.isCoinbaseWallet) {
            this.handleConnection(accounts[0], 'coinbase');
          } 
          // MetaMask detection
          else if (walletType === 'metamask' && window.ethereum.isMetaMask) {
            this.handleConnection(accounts[0], 'metamask');
          } else {
            this.handleConnection(accounts[0], 'injected');
          }
        } else {
          alert(`${walletType === 'metamask' ? 'MetaMask' : 'Wallet'} not detected! Please install it first.`);
          this.isConnecting = false;
        }
      } catch (error) {
        console.error("Connection error:", error);
        this.isConnecting = false;
      }
    },

    // Handle WalletConnect connection
    async connectWalletConnect() {
      this.isConnecting = true;
      this.showWalletModal = false;
      
      try {
        this.connector = new WalletConnect({
          bridge: "https://bridge.walletconnect.org",
          qrcodeModal: QRCodeModal,
        });

        if (!this.connector.connected) {
          await this.connector.createSession();
        }

        this.connector.on("connect", (error, payload) => {
          if (error) {
            this.isConnecting = false;
            throw error;
          }
          const { accounts } = payload.params[0];
          this.handleConnection(accounts[0], 'walletconnect');
        });

        this.connector.on("disconnect", () => {
          this.resetWallet();
        });
      } catch (error) {
        console.error("WalletConnect error:", error);
        this.isConnecting = false;
      }
    },

    // Common connection handler
    handleConnection(account, walletType) {
      this.isConnected = true;
      this.isConnecting = false;
      this.account = account;
      
      // Initialize Web3 based on connection type
      if (walletType === 'walletconnect') {
        this.web3 = new Web3(this.connector);
      } else {
        this.web3 = new Web3(window.ethereum);
      }
      
      console.log(`Connected with ${walletType}:`, account);
      this.createUserAccount(account);
      
      // Set up event listeners for account changes
      if (walletType !== 'walletconnect') {
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length === 0) {
            this.resetWallet();
          } else {
            this.account = accounts[0];
          }
        });
      }
    },

    createUserAccount(walletAddress) {
      console.log(`Creating/fetching account for ${walletAddress}`);
      // Implement your backend logic here
    },

    resetWallet() {
      this.isConnected = false;
      this.account = "";
      if (this.connector) {
        this.connector.killSession();
        this.connector = null;
      }
      this.web3 = null;
    },

    truncateAddress(address) {
      if (!address) return "";
      return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
    },

    copyAddress() {
      navigator.clipboard.writeText(this.account);
      // Show feedback (could use a toast library)
      console.log("Address copied to clipboard");
    },

    showDepositModal() {
      console.log("Show deposit modal");
    },

    showWithdrawModal() {
      console.log("Show withdraw modal");
    }
  },
  beforeUnmount() {
    if (this.connector) {
      this.connector.off("connect");
      this.connector.off("disconnect");
    }
    if (window.ethereum) {
      window.ethereum.removeAllListeners();
    }
  }
};
</script>

<style scoped>
/* Transition for modal */
.modal-enter-active, .modal-leave-active {
  transition: opacity 0.3s;
}
.modal-enter-from, .modal-leave-to {
  opacity: 0;
}

/* Wallet button hover effect */
.wallet-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}
</style>