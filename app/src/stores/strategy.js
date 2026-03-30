import { defineStore } from "pinia";
import axios from "axios";

export const strategyStore = defineStore("strategyStateStore", {
  state: () => ({
    //:::::::
    strategy: ``,
  }),
  actions: {
    setStrategy(code) {
      this.strategy = code;
    },
  },
  persist: true,
});
