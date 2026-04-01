import * as web3 from "@solana/web3.js";
const { Transaction, Connection, PublicKey, SystemProgram } = web3
import { getAssociatedTokenAddress, TOKEN_PROGRAM_ID as SPL_TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from "@solana/spl-token";
import agentic_vault_sdk from "@lutria/agentic-vault-sdk";

const DEFAULT_RPC =
    import.meta.env.VITE_SOLANA_RPC ||
    "https://api.devnet.solana.com";
const DEFAULT_USDC_MINT =
    import.meta.env.VITE_USDC_MINT ||
    "USDCoctVLVnvTXBEuP9s8hntucdJokbo17RwHuNXemT";
const DEFAULT_TOKEN_PROGRAM_ID =
    import.meta.env.VITE_TOKEN_PROGRAM_ID ||
    SPL_TOKEN_PROGRAM_ID.toBase58();

const toU64 = (amount, decimals = 6) => {
    if (amount === null || amount === undefined || amount === "") return 0n;
    const raw = String(amount).replace(/,/g, "");
    const [whole = "0", frac = ""] = raw.split(".");
    const fracPadded = (frac + "0".repeat(decimals)).slice(0, decimals);
    const base = 10n ** BigInt(decimals);
    return BigInt(whole || "0") * base + BigInt(fracPadded || "0");
};

const fromU64 = (value, decimals = 6) => {
    if (value === null || value === undefined) return 0;
    const raw = typeof value === "bigint" ? value : BigInt(value);
    const base = 10n ** BigInt(decimals);
    const whole = raw / base;
    const frac = raw % base;
    const fracStr = frac.toString().padStart(decimals, "0").replace(/0+$/, "");
    return Number(fracStr ? `${whole.toString()}.${fracStr}` : whole.toString());
};

class LocalAdapter {

    constructor() {
        //this.WalletProvider = null;
        this.connected = null;
        this.publicKey = null;
        this.connection = null;
        this.provider = null;
        this.account = null;
        this.vault = null;
        //this.walletConnector = new WalletConnector();
        this.config = {
            rpcUrl: DEFAULT_RPC,
            usdcMint: DEFAULT_USDC_MINT,
            tokenProgramId: DEFAULT_TOKEN_PROGRAM_ID,
        };
        this.ctx = {
            connection: null,
            wallet: null,
            _accounts: {
                getFormattedPools: async () => [],
            },
        };
    }

    init = async (WalletConnector) => {
        // ----------- check connector
        //console.log(WalletConnector)
        this.walletConnector = WalletConnector;
        if (this.walletConnector.connected) {
            this.connection = new Connection(this.config.rpcUrl, "confirmed");
            this.publicKey = new PublicKey(this.walletConnector.publicKey);
            this.usdcMint = new PublicKey(this.config.usdcMint);
            this.tokenProgramId = new PublicKey(this.config.tokenProgramId);
            this.ctx = {
                connection: this.connection,
                wallet: {
                    payer: {
                        publicKey: this.publicKey,
                    },
                    publicKey: this.publicKey,
                },
                _accounts: {
                    getFormattedPools: async () => [],
                },
            };

        } else {

        }
    }

    ensureConnected = () => {
        if (!this.walletConnector?.connected || !this.publicKey || !this.connection) {
            throw new Error("Wallet not connected.");
        }
    }

    signAndSend = async (ix) => {
        try {
            // 1. Build fresh transaction
            const tx = new Transaction().add(ix);
            const { blockhash, lastValidBlockHeight } = await this.connection.getLatestBlockhash();
            tx.recentBlockhash = blockhash;
            tx.lastValidBlockHeight = lastValidBlockHeight;
            tx.feePayer = this.publicKey;
            // 2. Sign with wallet
            const signedTx = await this.walletConnector.WalletProvider.signTransaction(tx);
            // 3. Send raw transaction (signedTx is already a Transaction object)
            const txid = await this.connection.sendRawTransaction(
                signedTx.serialize(), { skipPreflight: false }
            );
            // 4. Confirm with new-style API
            const confirmation = await this.connection.confirmTransaction({
                signature: txid,
                blockhash,
                lastValidBlockHeight
            },
                "confirmed"
            );
            return confirmation;
        } catch (err) {
            if (err.message?.includes('already been processed')) {
                return { status: 'processed' }
            }
            console.error("Transaction error:", err);
            throw err;
        }
    };

    parseAgentId = (vaultId) => {
        if (typeof vaultId === "number") return vaultId;
        if (typeof vaultId === "bigint") return Number(vaultId);
        const raw = String(vaultId);
        const digits = raw.match(/\d+/g);
        if (digits && digits.length) return Number(digits.join(""));
        const parsed = Number(raw);
        if (!Number.isNaN(parsed)) return parsed;
        throw new Error(`Invalid agent id: ${vaultId}`);
    }

    getAgentAccounts = async (vaultId) => {
        const agentId = this.parseAgentId(vaultId);
        const [agentPda] = agentic_vault_sdk.pdas.Agent.pda({ agent_id: agentId });
        const [agentUsdcPda] = await agentic_vault_sdk.pdas.derive_agent_usdc_account({
            agent_account: agentPda,
            usdc_mint_account: this.usdcMint,
        });
        return { agentId, agentPda, agentUsdcPda };
    }

    getVault = async (vaultId) => {
        this.ensureConnected();
        const { agentPda } = await this.getAgentAccounts(vaultId);
        const account = await agentic_vault_sdk.accounts.agent.fetchAgent(this.connection, agentPda);
        return { pubkey: agentPda, account };
    }

    getUserVaultBalance = async (vaultId) => {
        const vault = await this.getVault(vaultId);
        if (!vault?.account) {
            return { shares: 0, userUsdc: 0 };
        }
        const available = vault.account.available_assets ?? 0n;
        const total = vault.account.total_assets ?? 0n;
        return {
            shares: fromU64(total),
            userUsdc: fromU64(available),
        };
    }

    getSplTokenBalance = async () => {
        this.ensureConnected();
        const tokenAccounts = await this.connection.getParsedTokenAccountsByOwner(
            this.publicKey,
            { mint: this.usdcMint }
        );
        const uiAmount = tokenAccounts.value.reduce((sum, acct) => {
            const parsed = acct.account.data.parsed?.info?.tokenAmount;
            return sum + (parsed?.uiAmount || 0);
        }, 0);
        return { uiAmount };
    }

    deposit = async (vaultId, amount) => {
        this.ensureConnected();
        const { agentPda, agentUsdcPda } = await this.getAgentAccounts(vaultId);
        const vault = await this.getVault(vaultId);
        const depositorUsdcAccount = await getAssociatedTokenAddress(
            this.usdcMint,
            this.publicKey,
            false,
            this.tokenProgramId,
            ASSOCIATED_TOKEN_PROGRAM_ID
        );
        const ix = await agentic_vault_sdk.instructions.deposit(
            {
                agent_account: agentPda,
                agent_usdc_account: agentUsdcPda,
                owner_account: vault.account?.owner || this.publicKey,
                usdc_mint_account: this.usdcMint,
                system_program: SystemProgram.programId,
                token_program: this.tokenProgramId,
                depositor_account: this.publicKey,
                depositor_usdc_account: depositorUsdcAccount,
            },
            {
                amount: toU64(amount),
            }
        );
        return await this.signAndSend(ix);
    }

    // Withdraw
    withdraw = async (vaultId, amount) => {
        if (!amount) return;
        this.ensureConnected();
        const { agentPda, agentUsdcPda } = await this.getAgentAccounts(vaultId);
        const vault = await this.getVault(vaultId);
        const receiverUsdcAccount = await getAssociatedTokenAddress(
            this.usdcMint,
            this.publicKey,
            false,
            this.tokenProgramId,
            ASSOCIATED_TOKEN_PROGRAM_ID
        );
        const ix = await agentic_vault_sdk.instructions.withdraw(
            {
                agent_account: agentPda,
                agent_usdc_account: agentUsdcPda,
                owner_account: vault.account?.owner || this.publicKey,
                usdc_mint_account: this.usdcMint,
                system_program: SystemProgram.programId,
                token_program: this.tokenProgramId,
                receiver_account: this.publicKey,
                receiver_usdc_account: receiverUsdcAccount,
            },
            {
                amount: toU64(amount),
            }
        );
        return await this.signAndSend(ix);
    };

}


export const useProgram = async () => {
    return new Promise(async (resolve) => {
        // ---------------- adapter
        const localAdapter = new LocalAdapter();
        resolve({
            localAdapter: localAdapter,
        });
    })
}
