import { defineStore } from "pinia";
import axios from "axios";

export const walletStore = defineStore("walletStateStore", {
  state: () => ({
    //:::::::
    wallet: null,
    walletProvider: null,

  }),
  actions: {
    async disconnectWallet() {
      this.wallet = null;
    },
    async setWallet(wallet) {
      return new Promise((resolve, reject) => {
        this.wallet = {
          ...wallet,
          publicKey: wallet.publicKey
        };
        resolve(this.wallet);
      });
    },
    async setWalletProvider(walletProvider) {
      return new Promise((resolve, reject) => {
        this.walletProvider = walletProvider;
        resolve(this.walletProvider);
      });
    }

  },
  persist: true,
});
