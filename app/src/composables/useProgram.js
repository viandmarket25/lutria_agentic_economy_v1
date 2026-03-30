import { ref } from "vue";
import { ComputeBudgetProgram, Transaction, Connection, clusterApiUrl, PublicKey } from "@solana/web3.js";
import * as anchor from '@coral-xyz/anchor'
// import idl from "@/data/idl.json"; // your Anchor IDL
// import vaults from "@/data/vaults.json"; // vaults with pdas
// import pdas from "@/data/pdas.json"
// import vtWalletAdapter from "@/libs/vault";
/*
//console.log('pdas', pdas)
// RPC + Program ID
const RPC_URL = "https://devnet.helius-rpc.com/?api-key=c4b926d8-f05d-4ef2-be1e-36d57a9f5639"; // or mainnet RPC
const PROGRAM_ID = new PublicKey(pdas.metadata.programId);
// Vault PDA (replace with your program’s PDA)
const VAULT_PDA = new PublicKey(pdas.addresses.vault);
//import WalletConnector from "@/libs/wallet.connectors"
*/


// import ACCOUNTS from '@/libs/lutria_agent_sdk_v1/getters/accounts'
// import CONSTANTS from '@/libs/lutria_agent_sdk_v1/constants'
// import PDAS from '@/libs/lutria_agent_sdk_v1/utils/z__pdas.js' //'@/utils/z__pdas.js';
// import { send } from '@/libs/lutria_agent_sdk_v1/scripts/send.js' //'./send.js';
// import { claim } from '@/libs/lutria_agent_sdk_v1/scripts/claim.js' //'./claim.js';
// import UTILS from '@/libs/lutria_agent_sdk_v1/utils/utils.js' //'@/utils/utils.js';
// import { createTransaction, execute } from "@/libs/lutria_agent_sdk_v1/utils/execute.transaction.js";
// import transferMetadata from "@/libs/lutria_agent_sdk_v1/utils/metadata.js";

// import * as cryptoBrowser from 'crypto-browserify';
// console.log(cryptoBrowser)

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
    }

    init = async (WalletConnector) => {
        // ----------- check connector
        //console.log(WalletConnector)
        this.walletConnector = WalletConnector;
        if (this.walletConnector.connected) {
            this.connection = new Connection(CONSTANTS.DEVNET_RPC, 'confirmed');
            //console.log('connection ===', this.connection, this.walletConnector.WalletProvider);
            this.provider = new anchor.AnchorProvider(this.connection, this.walletConnector.WalletProvider, {
                preflightCommitment: 'processed',
            })
            this.publicKey = new PublicKey(this.walletConnector.publicKey);;
            this.program = new anchor.Program(idl, this.provider);
            this.ProgramInstance = new vtWalletAdapter(this.program, this.provider);
            //console.log('Anchor provider ready:', this.provider)
            //console.log('Program instance:', this.program)
            // this.connection = await this.GLOBAL_PROGRAM_INSTANCE.useProgram.localAdapter.connection
            this.pdas = new PDAS(this.connection, null);
            this.accounts = new ACCOUNTS(this.connection, null);
            // ==================================================
            this.ctx = {
                connection: this.connection,
                wallet: {
                    payer: {
                        publicKey: this.publicKey
                    },
                    publicKey: this.publicKey
                },
                _accounts: this.accounts,
                pdas: this.pdas,
            }
            // ====================================================

        } else {

        }
    }

    toRawAmount = (uiAmount) => {
        uiAmount = uiAmount.toFixed(6);
        const decimals = 6;
        const [whole, frac = ""] = uiAmount.split(".");
        const fracPadded = frac.padEnd(decimals, "0").slice(0, decimals); // trim/pad fraction
        return new anchor.BN(whole + fracPadded);
    }

    signTransaction = async (ix) => {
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
            if (err.getLogs) {
                console.error("Program logs:", await err.getLogs());
            }
            console.error("Transaction error:", err);
            throw err;
        }
    };

    send = async (_denomination, address, mint) => {



        const ctx = this.ctx;
        // ==========
        const denomination = UTILS.decimal6(_denomination); // 1 usdc
        const pool = await this.accounts.getPool(denomination);
        //console.log(pool, await this.accounts.getPools())
        if (pool) {
            //console.log(`<< Pool >> `, pool.pda);
            const proof = UTILS.createRandomProof(crypto) // crypto.randomBytes(32);
            console.log('proof length: ', proof.length, proof);
            const recipientAddress = new PublicKey(address).toBuffer(); // ctx.claimerWallet.publicKey.toBuffer(); // In real scenario, this would be Clara's actual address
            console.log(address.length, recipientAddress, recipientAddress.length);
            console.log('proof hex length: ', UTILS.proofHex(proof).length);
            console.log(`proof (hex): ${UTILS.proofHex(proof)}`);
            console.log(`Recipient address: ${recipientAddress} `);
            console.log('proof buffer length', UTILS.proofBuffer(proof).length, UTILS.proofBuffer(proof))
            //return
            const commitmentHash = UTILS.hashSha256([proof, recipientAddress], crypto);
            // ============ metadata
            const metadata = transferMetadata(null);
            const senderPublicKey = UTILS.createRandomProof(crypto) // crypto.randomBytes(32);
            const receiverPublicKey = UTILS.createRandomProof(crypto) // crypto.randomBytes(32);
            const _send = await send(ctx, denomination, commitmentHash, metadata, senderPublicKey, receiverPublicKey);
            const tx = await createTransaction(CONSTANTS.VAULT_PROGRAM_ID_PK, _send.accounts, _send.data);
            // this.walletConnector.WalletProvider.
            const signature = await execute(
                this.connection,
                tx,
                ctx.wallet, [this.walletConnector.WalletProvider], true
            );
            console.log(`sig >>> ${signature}`);
        }
    }

    claim = async (_proof, _denomination, mint) => {
        //console.log(_proof, _proof.length, _denomination, mint);
        const ctx = this.ctx;
        const denomination = UTILS.decimal6(_denomination); // 1 usdc
        const pool = await this.accounts.getPool(denomination);
        if (pool) {
            console.log(pool);
            console.log(`using proof hex: ${_proof}`);
            const proof = UTILS.proofBuffer(_proof) // Buffer.from(proofHex, 'hex');
            console.log(`using proof: ${proof}`);
            const claimerAddress = new PublicKey(ctx.wallet.publicKey).toBuffer();
            console.log(`claimer: , ${claimerAddress} `)
            //return
            const _chash = UTILS.hashSha256([proof, claimerAddress], crypto);
            const _claim = await claim(ctx, denomination, _chash, proof);
            const tx = await createTransaction(CONSTANTS.VAULT_PROGRAM_ID_PK, _claim.accounts, _claim.data);
            const signature = await execute(
                this.connection,
                tx,
                ctx.wallet, [this.walletConnector.WalletProvider], true
            );
            console.log(`sig >>> ${signature}`);
        }
    }

    deposit = async (vaultId, amount) => {
        let vaultMetrics = await this.ProgramInstance.getVaultMetrics(vaultId);
        console.log('vault metrics before deposit ======== ', vaultMetrics)
        console.log(vaultId, amount)
        const usdcMint = new PublicKey(pdas.addresses.usdcMint);
        console.log()
        const sender = {
            publicKey: this.provider.wallet.publicKey,
            payer: { publicKey: this.provider.wallet.publicKey }, // this.publicKey.value
        }
        console.log('sender ==========', sender)
        amount = this.toRawAmount(amount);
        console.log(amount, this.toRawAmount, this)
        //return
        // -------------- instruction ( get ix from vault lib )
        const ix = await this.ProgramInstance.deposit(vaultId, amount, sender, usdcMint);
        console.log('transaction (instruction): ', ix);
        const confirmedTx = await this.signTransaction(ix);
        console.log(confirmedTx);
        vaultMetrics = await this.ProgramInstance.getVaultMetrics(vaultId);
        console.log('vault metrics after deposit ======== ', vaultMetrics)


        /*
        const tx = new Transaction();
        tx.add(ix);
        const { blockhash, lastValidBlockHeight } = await this.connection.getLatestBlockhash();
        console.log(blockhash)
        tx.recentBlockhash = blockhash;
        tx.lastValidBlockHeight = lastValidBlockHeight;
        tx.feePayer = this.publicKey;
        console.log(tx);
        const signature = await this.walletConnector.WalletProvider.signTransaction(tx);
        const txid = await this.connection.sendRawTransaction(
            signature.serialize(),
            {
                skipPreflight: false
            }
        );
        
        const confirmedTx = await this.connection.confirmTransaction(txid, "confirmed");
        */



    }

    // Withdraw
    withdraw = async (vaultId, amount) => {
        if (!amount) return;
        // Get current balances
        const usdcMint = new PublicKey(pdas.addresses.usdcMint);
        const initialUserSharesBalance = await this.ProgramInstance.getUserSharesBalance(vaultId, this.provider.wallet.publicKey);
        const initialVaultUsdcBalance = await this.ProgramInstance.getVaultUsdcBalance(vaultId, usdcMint);
        console.log("Initial user shares:", initialUserSharesBalance);
        console.log("Initial vault USDC:", initialVaultUsdcBalance);
        const receiver = {
            publicKey: this.provider.wallet.publicKey,
            payer: { publicKey: this.provider.wallet.publicKey }, // this.publicKey.value
        }
        const sharesToWithdraw = amount // sharesPercent // 5% try
        //console.log('user shares: \n', initialUserSharesBalance, 'shares to withdraw:c', sharesToWithdraw, 'amount in usdc: ', amount, 'shares/2: ', halfShares, 'shares %:', sharesPercent)
        //return;
        const ix = await this.ProgramInstance.withdraw(vaultId, sharesToWithdraw, receiver, usdcMint);
        //console.log(chalk.green("Withdrawal successful:"), ix);
        console.log('transaction (instruction): ', ix);
        const confirmedTx = await this.signTransaction(ix);
        console.log(confirmedTx);
        // Verify balances after withdrawal
        const finalUserSharesBalance = await this.ProgramInstance.getUserSharesBalance(vaultId, this.provider.wallet.publicKey);
        const finalVaultUsdcBalance = await this.ProgramInstance.getVaultUsdcBalance(vaultId, usdcMint);
        console.log("Final user shares:", finalUserSharesBalance);
        console.log("Final vault USDC:", finalVaultUsdcBalance);

    };

    getSplTokenBalance = async () => {
        return new Promise(async (resolve) => {
            const usdcBalance = await this.ProgramInstance.getSplTokenBalance(this.provider.wallet.publicKey, pdas.addresses.usdcMint);
            resolve(usdcBalance);
        })
    }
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