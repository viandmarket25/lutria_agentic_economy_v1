<template>
    <div class="  ">
        <home />

    </div>
</template>
<script>

import home from "@/pages/home.vue";
import { useProgram } from "@/composables/useProgram";
export default {
    name: 'Vault',
    components: {

        home,
    },
    data() {
        return {
            loaded: false,
            VaultInstance: null,
            vaults: [
                { id: 1, name: "USDC Vault", apy: 8 },
                { id: 2, name: "SOL Vault", apy: 12 },
            ],
            selectedVault: null,
            amount: "",
            mode: "deposit", // "deposit" or "withdraw"
        }
    },
    computed: {

    },
    async mounted() {
        this.ProgramInstance = await useProgram();

        // this.loaded = true
        // await VaultInstance.connect();
        if (window.location.hostname.includes('app.lutria.xyz')) {
            if (this.WalletConnector.connected) {
                this.ProgramInstance.localAdapter.init(this.WalletConnector);
                // ------- global
                this.GLOBAL_PROGRAM_INSTANCE.useProgram = this.ProgramInstance;
                this.loaded = true
            } else {
                console.log('>>>>>> here connecting')
                await this.connect();
                this.loaded = true
            }

        } else {
            this.loaded = true

        }

    },
    methods: {

        async connect() {

            await this.WalletConnector.connectSolflare();
            //await this.WalletConnector.connectBackpack();
            //await this.WalletConnector.connectTrustWallet();
            // await this.WalletConnector.connectPhantom();
            //console.log(this.WalletConnector)
            if (this.WalletConnector.connected) {
                this.ProgramInstance.localAdapter.init(this.WalletConnector);
                // ------- global
                this.GLOBAL_PROGRAM_INSTANCE.useProgram = this.ProgramInstance;
            }
            // await this.ProgramInstance.localAdapter.connectPhantom();
            //console.log('this.ProgramInstance-----------', this.ProgramInstance)
        },
        async withdraw() {
            await this.ProgramInstance.localAdapter.withdraw('v88296266', 2)
        },
        async deposit() {
            //await this.ProgramInstance.localAdapter.collectManagementFees('v06182275')
            await this.ProgramInstance.localAdapter.deposit('v88296266', 2)

        },
    }

}
</script>

<style>
/* Simple, clean styles */
/* assets/wallet-adapter.css */
</style>