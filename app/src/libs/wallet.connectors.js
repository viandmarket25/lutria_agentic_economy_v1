import bs58 from "bs58";

class WalletConnector {
    constructor() {
        this.WalletProvider = null;
        this.connected = null;
        this.publicKey = null;
        this.connectors = {
            connector: null,
            account: {
                tokens: [],
                sol: 0,
                address: '',
            }
        }
    }

    setAccount() {
        // Later you can fetch balance, tokens, etc.
    }

    setConnection = (connector) => {
        this.connectors.connector = connector;
        this.connected = true;
    }

    async disconnect() {
        // -----------
        await this.WalletProvider.disconnect();
    }
    // ------------------------
    connectPhantom = async () => {
        return new Promise(async (resolve) => {
            // -----------------------------
            const wprovider = 'phantom';
            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
            if (!isMobile && window.solana?.isPhantom) {
                this.WalletProvider = window.phantom.solana; // window.solana;
                const resp = await this.WalletProvider.connect();
                // const resp = await this.WalletProvider.connect({ onlyIfTrusted: false });
                this.publicKey = resp.publicKey.toString();
                this.setConnection(wprovider);

            } else if (isMobile) {
                this.WalletProvider = window.solana;
                const resp = await this.WalletProvider.connect({ onlyIfTrusted: false });
                this.publicKey = resp.publicKey.toString();
                this.setConnection(wprovider);
                // const dappUrl = encodeURIComponent(window.location.href);
                // window.location.href = `https://phantom.app/ul/v1/connect?app_url=${dappUrl}&redirect_link=${dappUrl}`;
            } else {
                alert('Phantom not installed!');
            }
            const record = {
                publicKey: this.publicKey,
                WalletProvider: this.WalletProvider,
                connected: this.connected,
                wprovider: wprovider
            };
            console.log('record: ', record)
            resolve(record)
            // ------------------------------
        })
    }

    // -------------------------
    connectSolflare = async () => {
        return new Promise(async (resolve) => {
            // -----------------------------
            const wprovider = 'solflare';
            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
            if (!isMobile && window.solflare) {
                this.WalletProvider = window.solflare;
                const resp = await this.WalletProvider.connect({ onlyIfTrusted: false });
                if (this.WalletProvider.isConnected) {
                    this.publicKey = this.WalletProvider.publicKey.toString();
                    this.setConnection(wprovider);
                }
            } else if (isMobile) {
                this.WalletProvider = window.solflare;
                const resp = await this.WalletProvider.connect({ onlyIfTrusted: false });
                if (this.WalletProvider.isConnected) {
                    this.publicKey = this.WalletProvider.publicKey.toString();
                    this.setConnection(wprovider);
                }
                // const dappUrl = encodeURIComponent("https://your-dapp.com"); // replace with your hosted app
                // const redirectUrl = encodeURIComponent(window.location.href);
                //  window.location.href = `https://solflare.com/ul/v1/connect?app_url=${dappUrl}&redirect_link=${redirectUrl}`;
            } else {
                //  alert('Solflare not installed!');
            }
            const record = {
                publicKey: this.publicKey,
                WalletProvider: this.WalletProvider,
                connected: this.connected,
                wprovider: wprovider
            };
            //console.log('record: ', record)
            resolve(record)
            // ------------------------------
        })
    }

    // ------------------------
    connectTrustWallet = async () => {
        return new Promise(async (resolve) => {
            // -----------------------------
            const wprovider = 'trustwallet';
            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
            if (!isMobile && window.trustwallet?.solana) {
                this.WalletProvider = window.trustwallet.solana;
                const resp = await this.WalletProvider.connect();
                if (resp.publicKey) {
                    this.publicKey = resp.publicKey.toString();
                    this.setConnection(wprovider);
                }
            } else if (isMobile) {
                const dappUrl = encodeURIComponent("https://your-dapp.com"); // replace with your hosted app
                const redirectUrl = encodeURIComponent(window.location.href);
                window.location.href = `https://link.trustwallet.com/open_url?coin_id=501&url=${dappUrl}`;
            } else {
                alert('TrustWallet not installed!');
            }
            resolve({
                publicKey: this.publicKey,
                WalletProvider: this.WalletProvider,
                connected: this.connected,
                wprovider: wprovider,
            })
            // ------------------------------
        })
    }

    // -------------------------
    connectBackpack = async () => {
        if (window.backpack) {
            const wprovider = 'backpack';
            this.WalletProvider = window.backpack.solana;
            const resp = await this.WalletProvider.connect();
            if (this.WalletProvider.isConnected) {
                this.publicKey = this.WalletProvider.publicKey.toString();
                this.setConnection('backpack');
            }
        } else {
            alert('Backpack not installed!');
        }
    }

    // ------------------------
    // Handle redirect after deep link
    initFromRedirect() {
        const params = new URLSearchParams(window.location.search);
        if (params.has("public_key")) {
            this.publicKey = params.get("public_key");
            this.setConnection('mobile-wallet');
        }
    }
}

export default WalletConnector;