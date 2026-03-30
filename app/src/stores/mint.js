// stores/mintStore.js
import { defineStore } from 'pinia';

export const useMintStore = defineStore('mintStore', {
  state: () => ({
    tokens: [], // Store multiple meme coin tokens
  }),
  getters: {
    getTokenByMint: (state) => (mint) => state.tokens.find(token => token.mint === mint),
  },
  actions: {
    addToken(token) {
      // Ensure the token doesn't already exist
      const existingToken = this.tokens.find(t => t.mint === token.mint);
      if (!existingToken) {
        this.tokens.push(token);
      }
    },
    updateToken(mint, newData) {
      const index = this.tokens.findIndex(token => token.mint === mint);
      if (index !== -1) {
        this.tokens[index] = { ...this.tokens[index], ...newData };
      }
    },
    removeToken(mint) {
      this.tokens = this.tokens.filter(token => token.mint !== mint);
    },
    clearTokens() {
      this.tokens = [];
    },
  },
  persist: true,
});