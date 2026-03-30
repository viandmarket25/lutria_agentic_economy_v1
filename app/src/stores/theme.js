import { defineStore } from "pinia";
import axios from "axios";

export const themeStore = defineStore("themeStateStore", {
  state: () => ({
    //:::::::
    theme: ``,

  }),
  actions: {
    setTheme(theme) {
      theme = 'light'
      return new Promise((resolve, reject) => {
        this.theme = theme;
        resolve(this.theme);
      });
    },

  },
  persist: true,
});
