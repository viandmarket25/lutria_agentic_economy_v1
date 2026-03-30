import { defineStore } from "pinia";
import axios from "axios";
// ---------- vaults with pdas
import { vaults } from "../data/vaults.json";
for (let i = 0; i < 2; i++) {
    //this.vaults.push([...this.vaults])
    //  for (const v of this.vaults) { this.vaults.push(v) }

    //  vaults.push(vaults)
    for (const v of vaults) {
        //    vaults.push(v)

    }
}

//console.log('vaults pdas====', vaults)
export const vaultStore = defineStore("vaultStateStore", {
    state: () => ({
        //:::::::
        vaults: vaults || [], // set vaults from file

    }),
    actions: {
        async setVaults(vaults) {
            return new Promise((resolve, reject) => {
                this.vaults = vaults;
                resolve(this.wallet);
            });
        },
    },
    persist: true,
});
