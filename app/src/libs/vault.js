/**
 * 
 * 
 * VAULT LIBRARY
 * 
 */


import * as anchor from '@coral-xyz/anchor'
import { Transaction, PublicKey, SystemProgram, SYSVAR_RENT_PUBKEY } from '@solana/web3.js'
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddressSync, createAssociatedTokenAccountInstruction } from '@solana/spl-token'
import BNLib from 'bn.js'
import { Buffer } from 'buffer'



class vtWalletAdapter {
    constructor(program, provider) {
        this.program = program;
        this.provider = provider;
    }

    AnchorNumber(value) {
        return new anchor.BN(value);
    }
    // Find PDA for vault account
    findVaultPDA(vaultId) {
        const vaultIdBytes = Buffer.from(vaultId, 'utf8');
        return PublicKey.findProgramAddressSync(
            [Buffer.from('vault'), vaultIdBytes],
            this.program.programId
        );
    }

    // Find PDA for vault USDC account
    findVaultUsdcAccountPDA(vaultKey) {
        return PublicKey.findProgramAddressSync(
            [Buffer.from('vault_usdc'), vaultKey.toBuffer()],
            this.program.programId
        );
    }

    // Find PDA for user account (internal shares tracking)
    findUserAccountPDA(vaultPDA, userPublicKey) {
        return PublicKey.findProgramAddressSync(
            [Buffer.from('user'), vaultPDA.toBuffer(), userPublicKey.toBuffer()],
            this.program.programId
        );
    }

    // Get associated token address
    getAssociatedTokenAddress(walletAddress, mintAddress) {
        console.log(walletAddress, mintAddress)
        return getAssociatedTokenAddressSync(
            mintAddress,
            walletAddress,
            false,
            TOKEN_PROGRAM_ID,
            ASSOCIATED_TOKEN_PROGRAM_ID
        );
    }


    // Deposit USDC into vault (internal shares tracking)
    async deposit(vaultId, amount, user, usdcMint) {
        console.time('s')
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);
        // Handle both Keypair and Wallet types
        const userPublicKey = user.publicKey || user.payer?.publicKey;
        // Get user token accounts
        const userUsdcAccount = this.getAssociatedTokenAddress(userPublicKey, usdcMint);
        const [userAccountPDA] = this.findUserAccountPDA(vaultPDA, userPublicKey);
        console.timeEnd('s')
        console.log('============================ depositing')
        console.log(vaultPDA, vaultUsdcAccountPDA, userAccountPDA, userUsdcAccount)

        return await this.program.methods
            .deposit(new anchor.BN(amount))
            .accounts({
                vault: vaultPDA,
                usdcMint: usdcMint,
                vaultUsdcAccount: vaultUsdcAccountPDA,
                userUsdcAccount: userUsdcAccount,
                userAccount: userAccountPDA,
                user: userPublicKey,
                systemProgram: anchor.web3.SystemProgram.programId,
                tokenProgram: TOKEN_PROGRAM_ID,
            })
            .instruction();
        //.rpc();
    }

    // Withdraw from vault (internal shares tracking)
    async withdraw(vaultId, shares, user, usdcMint) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);
        // Handle both Keypair and Wallet types
        const userPublicKey = user.publicKey || user.payer?.publicKey;
        // Get user token accounts
        const userUsdcAccount = this.getAssociatedTokenAddress(userPublicKey, usdcMint);
        const [userAccountPDA] = this.findUserAccountPDA(vaultPDA, userPublicKey);
        const signers = user.payer ? [] : [user]; // If it's a wallet, don't add to signers
        return await this.program.methods
            .withdraw(new anchor.BN(shares))
            .accounts({
                vault: vaultPDA,
                usdcMint: usdcMint,
                vaultUsdcAccount: vaultUsdcAccountPDA,
                userUsdcAccount: userUsdcAccount,
                userAccount: userAccountPDA,
                user: userPublicKey,
                tokenProgram: TOKEN_PROGRAM_ID,
            })
            .instruction();
        //.rpc();
    }

    // Allocate funds to trader
    async allocate(vaultId, amount, owner, traderAccount) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);
        // Handle both Keypair and Wallet types
        const ownerPublicKey = owner.publicKey || owner.payer?.publicKey;
        const signers = owner.payer ? [] : [owner]; // If it's a wallet, don't add to signers
        return await this.program.methods
            .allocate(new anchor.BN(amount))
            .accounts({
                vault: vaultPDA,
                vaultUsdcAccount: vaultUsdcAccountPDA,
                traderAccount: traderAccount,
                owner: ownerPublicKey,
                tokenProgram: TOKEN_PROGRAM_ID,
            })
            .rpc();
    }

    // Return profit/loss from trader
    async returnProfit(vaultId, amountReturned, originalAllocation, isLoss, trader, owner, traderAccount) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);
        // Handle both Keypair and Wallet types
        const traderPublicKey = trader.publicKey || trader.payer?.publicKey;
        const ownerPublicKey = owner.publicKey || owner.payer?.publicKey;

        // Build signers array - only add keypairs, not wallet providers
        const signers = [];
        if (!trader.payer) signers.push(trader); // Add trader if it's a keypair
        if (!owner.payer) signers.push(owner);   // Add owner if it's a keypair
        return await this.program.methods
            .returnProfit(new anchor.BN(amountReturned), new anchor.BN(originalAllocation), isLoss)
            .accounts({
                vault: vaultPDA,
                vaultUsdcAccount: vaultUsdcAccountPDA,
                traderAccount: traderAccount,
                trader: traderPublicKey,
                owner: ownerPublicKey,
                tokenProgram: TOKEN_PROGRAM_ID,
            })
            .rpc();
    }

    // Collect management fees
    async collectManagementFees(vaultId) {
        const [vaultPDA] = this.findVaultPDA(vaultId);

        return await this.program.methods
            .collectManagementFee()
            .accounts({
                vault: vaultPDA,
            })
            .rpc();
    }

    // Withdraw accumulated fees
    async withdrawFees(vaultId, amount, owner, usdcMint) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);

        // Handle both Keypair and Wallet types
        const ownerPublicKey = owner.publicKey || owner.payer?.publicKey;
        const signers = owner.payer ? [] : [owner]; // If it's a wallet, don't add to signers
        // Get owner's USDC account
        const ownerUsdcAccount = this.getAssociatedTokenAddress(ownerPublicKey, usdcMint);
        return await this.program.methods
            .withdrawFees(new anchor.BN(amount))
            .accounts({
                vault: vaultPDA,
                vaultUsdcAccount: vaultUsdcAccountPDA,
                ownerUsdcAccount: ownerUsdcAccount,
                owner: ownerPublicKey,
                tokenProgram: TOKEN_PROGRAM_ID,
            })
            .rpc();
    }

    // Get vault data
    async getVault(vaultId) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        return await this.program.account.vault.fetch(vaultPDA);
    }

    async getSplTokenBalance(ownerAddress, mintAddress) {
        const owner = new PublicKey(ownerAddress);
        const mint = new PublicKey(mintAddress);
        // Use parsed RPC so we get uiAmount & decimals
        const resp = await this.provider.connection.getParsedTokenAccountsByOwner(owner, { mint });
        // If no token accounts for that mint -> balance 0
        if (!resp.value || resp.value.length === 0) {
            return { rawAmount: "0", uiAmount: 0, decimals: null };
        }
        // There can be multiple token accounts for same mint; sum them up
        let totalRaw = BigInt(0);
        let decimals = null;
        let uiAmount = 0;
        for (const { account } of resp.value) {
            const parsed = account.data?.parsed;
            if (parsed && parsed.info && parsed.info.tokenAmount) {
                const info = parsed.info.tokenAmount;
                // raw amount as string (raw integer)
                const amountRawStr = info.amount; // string
                totalRaw += BigInt(amountRawStr);
                // decimals (same for all accounts of same mint) and uiAmount
                decimals = info.decimals;
                // uiAmount can be null if too large; use uiAmountString if present
                if (info.uiAmount != null) {
                    uiAmount += info.uiAmount;
                } else if (info.uiAmountString) {
                    uiAmount += parseFloat(info.uiAmountString);
                }
            }
        }

        return {
            rawAmount: totalRaw.toString(),          // integer amount in token's smallest unit
            uiAmount: Number.isFinite(uiAmount) ? uiAmount : null, // human amount (sum of uiAmounts)
            decimals,                                // token decimals (may be null)
        };
    }
    // Get vault USDC account balance
    async getVaultUsdcBalance(vaultId, usdcMint) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);

        try {
            const accountInfo = await this.provider.connection.getTokenAccountBalance(vaultUsdcAccountPDA);
            return accountInfo.value.uiAmount;
        } catch (error) {
            console.log('Vault USDC account not found:', error.message);
            return 0;
        }
    }

    // Get user's share balance from internal tracking
    async getUserSharesBalance(vaultId, userPublicKey) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [userAccountPDA] = this.findUserAccountPDA(vaultPDA, userPublicKey);

        try {
            const userAccount = await this.program.account.userAccount.fetch(userAccountPDA);
            return userAccount.shares.toNumber() / 1000000; // Convert from micro-shares to shares
        } catch (error) {
            // Account doesn't exist, return 0
            return 0;
        }
    }

    // Helper to create token account if it doesn't exist
    async ensureTokenAccount(mint, owner, payer) {
        const associatedTokenAddress = this.getAssociatedTokenAddress(owner, mint);

        try {
            // Check if account exists
            await this.provider.connection.getTokenAccountBalance(associatedTokenAddress);
            console.log('Token account already exists:', associatedTokenAddress.toString());
            return associatedTokenAddress;
        } catch (error) {
            console.log('Creating token account:', associatedTokenAddress.toString());
            // Create the associated token account
            const payerPublicKey = payer.publicKey || payer.payer?.publicKey;
            const signers = payer.payer ? [] : [payer]; // If it's a wallet, don't add to signers

            const transaction = new anchor.web3.Transaction().add(
                createAssociatedTokenAccountInstruction(
                    payerPublicKey,
                    associatedTokenAddress,
                    owner,
                    mint,
                    TOKEN_PROGRAM_ID,
                    ASSOCIATED_TOKEN_PROGRAM_ID
                )
            );

            await this.provider.sendAndConfirm(transaction, signers);
            return associatedTokenAddress;
        }
    }

    // Get NAV per share
    async getNavPerShare(vaultId) {
        const [vaultPDA] = this.findVaultPDA(vaultId);

        try {
            const result = await this.program.methods
                .getNavPerShare()
                .accounts({
                    vault: vaultPDA,
                })
                .view();

            return result / 1000000; // Convert to USDC (6 decimals)
        } catch (error) {
            // Fallback calculation if view function not available
            const vaultData = await this.getVault(vaultId);
            if (vaultData.totalShares.toNumber() === 0) {
                return 0.001; // 0.001 USDC per share initially (1000 shares per USDC)
            }
            return vaultData.totalAssets.toNumber() / vaultData.totalShares.toNumber() * 1e6; // Convert to USDC
        }
    }

    // Update withdrawal addresses for cold wallets
    async updateWithdrawalAddresses(vaultId, owner, professor = null, tokyo = null, denver = null) {
        const [vaultPDA] = this.findVaultPDA(vaultId);

        // Handle both Keypair and Wallet types
        const ownerPublicKey = owner.publicKey || owner.payer?.publicKey;
        const signers = owner.payer ? [] : [owner];

        return await this.program.methods
            .updateWithdrawalAddresses(professor, tokyo, denver)
            .accounts({
                vault: vaultPDA,
                owner: ownerPublicKey,
            })
            .rpc();
    }

    // Withdraw fees to specific named address (professor, tokyo, or denver)
    async withdrawFeesToAddress(vaultId, amount, walletName, targetUsdcAccount, owner) {
        const [vaultPDA] = this.findVaultPDA(vaultId);
        const [vaultUsdcAccountPDA] = this.findVaultUsdcAccountPDA(vaultPDA);

        // Handle both Keypair and Wallet types
        const ownerPublicKey = owner.publicKey || owner.payer?.publicKey;
        const signers = owner.payer ? [] : [owner];
        return await this.program.methods
            .withdrawFeesToAddress(new anchor.BN(amount), walletName)
            .accounts({
                vault: vaultPDA,
                vaultUsdcAccount: vaultUsdcAccountPDA,
                targetUsdcAccount: targetUsdcAccount,
                owner: ownerPublicKey,
                tokenProgram: TOKEN_PROGRAM_ID,
            })
            .rpc();
    }

    // Calculate share value in USDC for a given number of shares
    async calculateShareValue(vaultId, shares) {
        const navPerShare = await this.getNavPerShare(vaultId);
        return shares * navPerShare;
    }

    // Calculate how many shares a USDC amount would buy at current price
    async calculateSharesForUSDC(vaultId, usdcAmount) {
        const navPerShare = await this.getNavPerShare(vaultId);
        if (navPerShare === 0) return 0;
        return usdcAmount / navPerShare;
    }

    // Get vault performance metrics
    async getVaultMetrics(vaultId) {
        const vaultData = await this.getVault(vaultId);
        const navPerShare = await this.getNavPerShare(vaultId);

        return {
            totalAssets: vaultData.totalAssets.toNumber() / 1000000, // Convert to USDC
            availableAssets: vaultData.availableAssets.toNumber() / 1000000,
            allocatedAssets: vaultData.allocatedAssets.toNumber() / 1000000,
            totalShares: vaultData.totalShares.toNumber() / 1000000, // Convert to full shares
            navPerShare: navPerShare,
            depositCap: vaultData.depositCap.toNumber() / 1000000,
            utilizationRate: (vaultData.allocatedAssets.toNumber() / vaultData.totalAssets.toNumber()) * 100,
            performanceFee: vaultData.performanceFeeBps / 100, // Convert bps to percentage
            managementFee: vaultData.managementFeeBps / 100,
            totalPerformanceFees: vaultData.totalPerformanceFees.toNumber() / 1000000,
            totalManagementFees: vaultData.totalManagementFees.toNumber() / 1000000,
            professorAddress: vaultData.professorAddress.toString(),
            tokyoAddress: vaultData.tokyoAddress.toString(),
            denverAddress: vaultData.denverAddress.toString(),
        };
    }

    // Get user position details
    async getUserPosition(vaultId, userPublicKey) {
        const userShares = await this.getUserSharesBalance(vaultId, userPublicKey);
        const shareValue = await this.calculateShareValue(vaultId, userShares);
        const navPerShare = await this.getNavPerShare(vaultId);

        return {
            shares: userShares,
            value: shareValue,
            navPerShare: navPerShare,
        };
    }

    // Check if user has sufficient shares for withdrawal
    async canWithdraw(vaultId, userPublicKey, sharesToWithdraw) {
        const userShares = await this.getUserSharesBalance(vaultId, userPublicKey);
        return userShares >= sharesToWithdraw;
    }

    // Check if vault has sufficient liquidity for withdrawal
    async hasLiquidity(vaultId, usdcAmount) {
        const vaultData = await this.getVault(vaultId);
        return vaultData.availableAssets.toNumber() >= usdcAmount;
    }

    // Get withdrawal addresses
    async getWithdrawalAddresses(vaultId) {
        const vaultData = await this.getVault(vaultId);
        return {
            professor: vaultData.professorAddress.toString(),
            tokyo: vaultData.tokyoAddress.toString(),
            denver: vaultData.denverAddress.toString(),
        };
    }

    // Update vault owner (transfer ownership)
    // async updateOwner(vaultId, newOwner, currentOwner) {
    //     const [vaultPDA] = this.findVaultPDA(vaultId);
    //     // Handle both Keypair and Wallet types
    //     const currentOwnerPublicKey = currentOwner.publicKey || currentOwner.payer?.publicKey;
    //     const signers = currentOwner.payer ? [] : [currentOwner];
    //     return await this.program.methods
    //         .updateOwner(newOwner)
    //         .accounts({
    //             vault: vaultPDA,
    //             currentOwner: currentOwnerPublicKey,
    //         })
    //         .rpc();
    // }
}

export default vtWalletAdapter;