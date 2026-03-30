import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress, getAccount } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute } from '../utils/execute.transaction.js';
import BN from 'bn.js';
import * as UTILS from '../utils/utils.js';
import PDAS from '../utils/z__pdas.js';
import { safeBigNumberToString, safeBigNumberToNumber, toMicroUsdc, fromMicroUsdc, toPriceX64, fromPriceX64 } from "../utils/utils.js";
const connection = new Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
const USDC_MINT = new PublicKey(CONSTANTS.USDC_MINT);

class ACCOUNTS {
    constructor(connection) {
        this.connection = connection;
        this.pdas = new PDAS(this.connection);
        this.VAULT_LEN = 586;
        this.USER_LEN = 138;
        this.AGENT_LEN = 171; // Based on Agent struct in Rust
        this.POSITION_LEN = 208;
        this.ORDER_LEN = 222;
        this.TRADE_LEN = 208;
        this.PERP_LEN = 123;
        this.MARKET_LEN = 267;
    }

    /**
     * Parse agent account data
     * @param {Buffer} data - The raw account data
     * @returns {Object} - Parsed agent data
     */
    parseAgentData(data) {
        const r = reader(data);
        const owner = r.pubkey();
        const agentId = r.u64();
        const totalAssets = r.u64();
        const availableAssets = r.u64();
        const allocatedAssets = r.u64();
        const bump = r.u8();
        const agentAddress = r.pubkey();
        const name = r.bytes(32);
        const isActive = r.bool();
        const strategyId = r.u64();
        const exchange = r.u8();
        const created_at = r.i64();
        const last_activity = r.i64();
        const total_performance_fees = r.u64();
        const total_management_fees = r.u64();
        const createdAtStr = new Date(Number(created_at) * 1000).toString();
        const lastActivityStr = new Date(Number(last_activity) * 1000).toString();

        const agent = {
            owner: owner.toBase58(),
            agentId: Number(agentId),
            totalAssets: Number(totalAssets),
            availableAssets: Number(availableAssets),
            allocatedAssets: Number(allocatedAssets),
            bump,
            agentAddress: agentAddress.toBase58(),
            name: name.toString().replace(/\0/g, ''), // Remove null bytes
            isActive,
            strategyId: Number(strategyId),
            exchange,
            created_at: Number(created_at),
            last_activity: Number(last_activity),
            total_performance_fees: Number(total_performance_fees),
            total_management_fees: Number(total_management_fees),
            created_at_str: createdAtStr,
            last_activity_str: lastActivityStr
        };
        const [agentPDA, agentBump] = this.pdas.findAgentPDA(agent.agentId, agent.owner);
        agent.key = agentPDA.toBase58();
        return agent;

    }

    /**
     * Get agent information
     * @param {number} agentId - The agent ID
     * @param {PublicKey} owner - The agent owner's public key
     * @returns {Promise<Object>} - Agent information
     */
    async getAgentInfo(agentId, owner) {
        try {
            // Derive agent PDA
            const [agentPda, agentBump] = this.pdas.findAgentPDA(agentId);
            // Get agent account info
            const agentAccountInfo = await this.connection.getAccountInfo(agentPda);
            if (!agentAccountInfo) {
                return { error: "Agent account not found" };
            }
            if (!agentAccountInfo.owner.equals(PROTOCOL_PROGRAM_ID)) {
                return { error: "Agent account not owned by agent program" };
            }
            const agentData = this.parseAgentData(agentAccountInfo.data);
            const [agentAtaPda, agentAtaBump] = this.pdas.findAgentUsdcAccountPDA(agentPda);
            const agentAtaAccountInfo = await this.connection.getAccountInfo(agentAtaPda);
            let agentAtaBalance = 0;
            if (agentAtaAccountInfo) {
                try {
                    const agentAtaTokenAccount = await getAccount(this.connection, agentAtaPda);
                    agentAtaBalance = Number(agentAtaTokenAccount.amount);
                } catch (error) {
                    console.log("Error getting agent ATA balance:", error.message);
                }
            }
            return {
                agentPda: agentPda.toBase58(),
                agentBump,
                agentAtaPda: agentAtaPda.toBase58(),
                agentAtaBump,
                agentAtaBalance,
                ...agentData
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    /**
     * Parse agent perp account data
     * @param {Buffer} data - The raw account data
     * @returns {Object} - Parsed agent perp data
     */
    parseAgentPerpData(data) {
        const r = reader(data);
        const agent = r.pubkey();
        const nextPositionId = r.u64();
        const nextOrderId = r.u64();
        const activePositions = r.u64();
        const totalPositions = r.u64();
        const pendingOrders = r.u64();
        const totalOrders = r.u64();
        const bump = r.u8();

        return {
            agent: agent.toBase58(),
            nextPositionId: Number(nextPositionId),
            nextOrderId: Number(nextOrderId),
            activePositions: Number(activePositions),
            totalPositions: Number(totalPositions),
            pendingOrders: Number(pendingOrders),
            totalOrders: Number(totalOrders),
            bump
        };
    }

    /**
     * Get agent perp information
     * @param {PublicKey} agentPda - The agent PDA
     * @returns {Promise<Object>} - Agent perp information
     */
    async getAgentPerpInfo(agentPda) {
        try {
            const [agentPerpPda, agentPerpBump] = this.pdas.findAgentPerpPDA(agentPda);
            const agentPerpAccountInfo = await this.connection.getAccountInfo(agentPerpPda);
            
            if (!agentPerpAccountInfo) {
                return { error: "Agent perp account not found" };
            }
            
            if (!agentPerpAccountInfo.owner.equals(PROTOCOL_PROGRAM_ID)) {
                return { error: "Agent perp account not owned by agent program" };
            }
            
            const agentPerpData = this.parseAgentPerpData(agentPerpAccountInfo.data);
            
            return {
                agentPerpPda: agentPerpPda.toBase58(),
                agentPerpBump,
                ...agentPerpData
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    /**
     * Get the next order ID from an agent perp account
     * @param {PublicKey} agentPerpPda - The agent perp PDA
     * @returns {Promise<number>} - The next order ID
     */
    async getNextOrderId(agentPerpPda) {
        try {
            const agentPerpData = await this.connection.getAccountInfo(agentPerpPda);
            if (!agentPerpData) {
                throw new Error("Agent perp account not found");
            }
            if (!agentPerpData.owner.equals(PROTOCOL_PROGRAM_ID)) {
                throw new Error("Agent perp account not owned by agent program");
            }
            const agentPerpInfo = this.parseAgentPerpData(agentPerpData.data);
            return agentPerpInfo.nextOrderId;
        } catch (error) {
            throw new Error(`Failed to get next order ID: ${error.message}`);
        }
    }

    /**
     * Parse agent market account data
     * @param {Buffer} data - The raw account data
     * @returns {Object} - Parsed agent market data
     */
    parseAgentMarketData(data) {
        const r = reader(data);
        const agent = r.pubkey();
        const marketId = r.u64();
        const marketIdLen = r.u8();
        const baseMint = r.pubkey();
        const quoteMint = r.pubkey();
        const poolState = r.pubkey();
        const poolAgentBase = r.pubkey();
        const poolAgentQuote = r.pubkey();
        const observationState = r.pubkey();
        const currentPrice = r.u128();
        const priceLastUpdated = r.i64();
        const isActive = r.bool();
        const initializedAt = r.i64();
        const bump = r.u8();
        return {
            agent: agent.toBase58(),
            marketId: Number(marketId),
            marketIdLen,
            baseMint: baseMint.toBase58(),
            quoteMint: quoteMint.toBase58(),
            poolState: poolState.toBase58(),
            poolAgentBase: poolAgentBase.toBase58(),
            poolAgentQuote: poolAgentQuote.toBase58(),
            observationState: observationState.toBase58(),
            currentPrice: Number(currentPrice),
            priceLastUpdated: Number(priceLastUpdated),
            isActive,
            initializedAt: Number(initializedAt),
            bump
        };
    }

    /**
     * Get agent markets
     * @param {PublicKey} agentPda - The agent PDA
     * @returns {Promise<Array>} - List of agent markets
     */
    async getAgentMarkets(agentPda) {
        try {
            // Get all program accounts
            const accounts = await this.connection.getProgramAccounts(PROTOCOL_PROGRAM_ID);
            const agentMarkets = [];
            for (const account of accounts) {
                // Check if account is the right size for a market account
                if (account.account.data.length === this.MARKET_LEN) {
                    const marketData = this.parseAgentMarketData(account.account.data);
                    // Check if this market belongs to the specified agent
                    if (marketData.agent === agentPda.toBase58()) {
                        agentMarkets.push({
                            marketPda: account.pubkey.toBase58(),
                            ...marketData
                        });
                    }
                }
            }
            
            // Sort markets by marketId
            agentMarkets.sort((a, b) => a.marketId - b.marketId);
            
            return agentMarkets;
        } catch (error) {
            return { error: error.message };
        }
    }

    /**
     * Get list of agents
     * @returns {Promise<Array>} - List of agents
     */

    async getAgents() {
        try {
            const accounts = await this.connection.getProgramAccounts(PROTOCOL_PROGRAM_ID);
            const agents = [];
            for (const _account of accounts) {
                if (_account.account.data.length === this.AGENT_LEN) {
                    const agentData = this.parseAgentData(_account.account.data);
                    agents.push({
                        agentPda: _account.pubkey.toBase58(),
                        ...agentData
                    });
                }
            }
            agents.sort((a, b) => a.created_at - b.created_at);
            return agents;
        } catch (error) {
            return { error: error.message };
        }
    }

    /**
     * Get agents owned by a specific wallet
     * @param {string} ownerWallet - The owner's wallet address
     * @returns {Promise<Array>} - List of agents owned by the wallet
     */
    async getAgentsByOwner(ownerWallet) {
        try {
            const accounts = await this.connection.getProgramAccounts(PROTOCOL_PROGRAM_ID);
            const agents = [];
            for (const _account of accounts) {
                if (_account.account.data.length === this.AGENT_LEN) {
                    const agentData = this.parseAgentData(_account.account.data);
                    if (agentData.owner === ownerWallet) {
                        agents.push({
                            agentPda: _account.pubkey.toBase58(),
                            ...agentData
                        });
                    }
                }
            }
            agents.sort((a, b) => a.created_at - b.created_at);
            return agents;
        } catch (error) {
            return { error: error.message };
        }
    }

    // ==============================
    /**
     * Parse protocol account data
     * @param {Buffer} data - The raw account data
     * @returns {Object} - Parsed protocol data
     */
    parseProtocolData(data) {
        const r = reader(data);
        const name = r.bytes(32);
        const owner = r.pubkey();
        const totalVaults = r.u64();
        const feeSol = r.u64();
        const professorAddress = r.pubkey();
        const tokyoAddress = r.pubkey();
        const denverAddress = r.pubkey();
        const version = r.u16();
        const bump = r.u8();
        return {
            name: name.toString().replace(/\0/g, ''), // Remove null bytes
            owner: owner.toBase58(),
            totalVaults: Number(totalVaults),
            feeSol: Number(feeSol),
            professorAddress: professorAddress.toBase58(),
            tokyoAddress: tokyoAddress.toBase58(),
            denverAddress: denverAddress.toBase58(),
            version: version,
            bump: bump
        };
    }

    /**
     * Get protocol information
     * @param {number} protocolVersion - The protocol version (default: 0)
     * @returns {Promise<Object>} - Protocol information
     */
    async getProtocol(protocolVersion = 0) {
        try {
            // Derive protocol PDA
            const [protocolPda, protocolBump] = this.pdas.findProtocolPDA(protocolVersion);
            // Get protocol account info
            const protocolAccountInfo = await this.connection.getAccountInfo(protocolPda);
            if (!protocolAccountInfo) {
                return { error: "Protocol account not found" };
            }
            // Check if account is owned by the vault program
            if (!protocolAccountInfo.owner.equals(PROTOCOL_PROGRAM_ID)) {
                return { error: "Protocol account not owned by vault program" };
            }
            // Parse protocol data
            const protocolData = this.parseProtocolData(protocolAccountInfo.data);

            return {
                protocolPda: protocolPda.toBase58(),
                protocolBump,
                ...protocolData
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    parsePerp(_perp) {
        const r = reader(_perp.account.data);
        const sub_account_slots = () => {
            let w = [];
            for (let i = 0; i < 10; i++) {
                w.push(r.bool());
            }
            return w;
        }

        const perp = {
            vault: r.pubkey(), // Reference to the main vault
            nextPositionId: r.u64(), // Next position ID for tracking
            nextOrderId: r.u64(), // Next order ID for tracking
            activePositions: r.u64(), // Currently open positions
            totalPositions: r.u64(), // Total positions ever opened
            pendingOrders: r.u64(), // Currently pending orders
            totalOrders: r.u64(), // Total orders ever created
            bump: r.u8(), // PDA bump
            subAccountSlots: sub_account_slots(), // [bool; 10], // Tracks which subaccount slots are in use (true = occupied)
            driftUserAccount: r.pubkey(), // The main Drift User account (subaccount 0)
        }

        return perp;

    }

    parsePosition(_position) {
        const r = reader(_position.account.data);
        const position = {
            agent: r.pubkey().toBase58(),
            positionId: Number(r.u64()),
            baseMint: r.pubkey().toBase58(),
            quoteMint: r.pubkey().toBase58(),
            baseAmount: r.u64(),
            quoteSpent: r.u64(),
            entryPriceX64: r.u64(),
            exitPriceX64: r.u64(), // Store exit price for P&L calculation
            openedAt: r.i64(),
            closedAt: r.i64(),
            isOpen: r.bool(),
            market_id: r.u8(),
            exchange: r.u8(),
            side: r.u8(),
            bump: r.u8(),
            subAccountId: r.u8(),
            driftUserAccount: r.pubkey().toBase58(),
            isSettled: r.bool(),
            isClosing: r.bool(),
        };
        const entryPrice = parseFloat(fromPriceX64(position.entryPriceX64).toFixed(4));
        const exitPrice = position.exitPriceX64 &&
            !position.isOpen ?
            parseFloat(fromPriceX64(position.exitPriceX64).toFixed(4)) : null;
        const amount = parseFloat(fromMicroUsdc(safeBigNumberToNumber(position.baseSpent)).toFixed(2));
        let pnl = null,
            pnlPercent = null;
        if (exitPrice && !pos.account.isOpen) {
            pnl = parseFloat(((exitPrice - entryPrice) * (amount / entryPrice)).toFixed(2));
            pnlPercent = parseFloat(((exitPrice - entryPrice) / entryPrice * 100).toFixed(2));
        }
        position.ui = {
            baseAmount: UTILS.fromDecimal9(position.baseAmount),
            quoteSpent: UTILS.fromDecimal6(position.quoteSpent),
        }
        position.id = safeBigNumberToNumber(position.positionId);
        position.pnl = pnl;
        position.pnlPercent = pnlPercent;
        position.openedAt = new Date(safeBigNumberToNumber(position.openedAt) * 1000).toISOString();
        position.closedAt = position.closedAt ? new Date(safeBigNumberToNumber(position.closedAt) * 1000).toISOString() : null
        return position;
    }

    parseOrder(_order) {
        const r = reader(_order.account.data);
        const order = {
            agent: r.pubkey().toBase58(),
            marketId: r.u64(),
            orderId: r.u64(),
            positionId: r.u64(), // For SL/TP orders linked to positions (0 if not linked)
            hasPositionId: r.bool(), // Whether position_id is valid
            orderType: r.u8(), // Use constants above
            orderSide: r.u8(), // Use constants above
            status: r.u8(), // Use constants above
            baseMint: r.pubkey().toBase58(),
            quoteMint: r.pubkey().toBase58(),
            size: r.u64(), // Amount to trade
            triggerPriceX64: r.u64(), // Price that triggers the order
            limitPriceX64: r.u64(), // Limit price for execution (0 for market orders)
            createdAt: Number(r.i64()),
            expiresAt: r.i64(), // 0 for no expiration
            executedAt: r.i64(), // When the order was executed (None if not executed)
            creator: r.pubkey().toBase58(), // Who created the order
            side: r.u8(),
            bump: r.u8(),
        };
        order.id = safeBigNumberToNumber(order.orderId);
        order.positionId = safeBigNumberToNumber(order.positionId);
        return order;
    }

    async getPerp(vaultId) {
        const vault = await this.getVaultKeyById(vaultId);
        if (vault) {
            if (typeof vault.key !== 'undefined') {
                const vkey = vault.key;
                const accounts = await this.connection.getProgramAccounts(CONSTANTS.PROTOCOL_PROGRAM_ID_PK);
                for (const _account of accounts) {
                    if (_account.account.data.length == this.PERP_LEN) {
                        const record = this.parsePerp(_account);
                        //console.log(record)
                        if (vkey == record.vault.toBase58()) {
                            return record;
                        }
                    }
                }
            }
        }
    }

    async findFreeSubaccountSlot(vaultId) {
        const perp = await this.getPerp(vaultId);
        for (let i = 0; i < perp.subAccountSlots.length; i++) {
            if (perp.subAccountSlots[i] == false) {
                return { subAccountId: i };
                // ========= free slot found, .
            }
        }
    }

    async getVaultKeyById(id) {
        // retrieve vaults, select the one with target id
        const accounts = await this.connection.getProgramAccounts(CONSTANTS.PROTOCOL_PROGRAM_ID_PK);
        for (const _account of accounts) {
            if (_account.account.data.length == this.VAULT_LEN) {
                const record = this.parseVault(_account);
                //console.log(record)
                if (record.vaultId == id) {
                    return record;
                }
            }
        }
    }

     async getAgentKeyById(id) {
        // retrieve vaults, select the one with target id
        const accounts = await this.connection.getProgramAccounts(CONSTANTS.PROTOCOL_PROGRAM_ID_PK);
        for (const _account of accounts) {
            if (_account.account.data.length == this.AGENT_LEN) {
                const record = this.parseAgentData(_account.account.data);
                //console.log('<< record >>',record, id)
                if (record.agentId == id) {
                    return record;
                }
            }
        }
    }
    /**
     * Get all positions with P&L calculations
     */

    async _retrievePositions(vaultId) {
        // if (!this.vault) throw new Error("Vault not loaded. Call loadVault() first.");
        // 277, 154
        try {
            const vault = await this.getAgentKeyById(vaultId);
            //console.log(vault)
            if (vault) {
                if (typeof vault.key !== 'undefined') {
                    const vkey = vault.key;
                    const accounts = await this.connection.getProgramAccounts(CONSTANTS.PROTOCOL_PROGRAM_ID_PK);
                    const filtered = [];
                    for (const _account of accounts) {
                        //console.log( _account.account )
                        if (_account.account.data.length == this.POSITION_LEN) {
                            const record = this.parsePosition(_account);
                            if (vkey == record.agent) {
                                filtered.push(record);
                            }
                        }
                    }
                    //console.log('===>\n', filtered);
                    return filtered;
                }
            }
        } catch (error) {
            console.log(error)
        }
    }

    async _retrieveOrders(vaultId) {
        // if (!this.vault) throw new Error("Vault not loaded. Call loadVault() first.");
        // 277, 154
        try {
            const vault = await this.getAgentKeyById(vaultId);
            //console.log('=====',vault)
            if (vault) {
                if (typeof vault.key !== 'undefined') {
                    const vkey = vault.key;
                    const accounts = await this.connection.getProgramAccounts(CONSTANTS.PROTOCOL_PROGRAM_ID_PK);
                    const filtered = [];
                    for (const _account of accounts) {
                        if (_account.account.data.length == this.ORDER_LEN) {
                            const record = this.parseOrder(_account);
                            //console.log( record)
                            if (vkey == record.agent) {
                                filtered.push(record);
                            }
                        }
                    }
                    // console.log('===>\n', filtered);
                    filtered.sort((a, b) => a.createdAt - b.createdAt);
                    return filtered;
                }
            }
        } catch (error) {
            console.log(error)
        }
    }

    async getPositions(vaultId) {
        const data = await this._retrievePositions(vaultId);
        const positions = [];
        //console.log('data', data)
        if (typeof data == 'undefined') return [];
        if (data.length > 0) {
            for (const position of data) {
                if (position.isOpen) {
                    // add open only 
                    // ================ add clean record
                    // ================ only for this vault
                    // ================ check if vault id matched position vault
                    positions.push(position);
                }
            }
            return positions;
        }
    }

    /***
     * Get completed trades (closed positions with P&L)
     ***/
    async getTrades(vaultId) {
        const data = await this._retrievePositions(vaultId);
        const trades = [];
        if (data.length > 0) {
            for (const trade of data) {
                if (!trade.isOpen) {
                    // add open only 
                    const openTime = new Date(trade.openedAt);
                    const closeTime = new Date(trade.closedAt);
                    const duration = closeTime - openTime;
                    trade.duration = {
                        milliseconds: duration,
                        formatted: duration < 60000 ? `${Math.round(duration / 1000)}s` : duration < 3600000 ? `${Math.round(duration / 60000)}m` : `${Math.round(duration / 3600000)}h`
                    };
                    trades.push(trade);
                }
            }
            return trades;
        }
        return [];
    }

    /**
     * Get all pending orders
     */

    async getOrders(vaultId) {
        const data = await this._retrieveOrders(vaultId);
        const orders = [];
        if (data.length > 0) {
            for (const order of data) {
                orders.push(order);
            }
            return orders;
        }
    }

    /**
     * Get P&L summary
     */
    async getPnL() {
        try {
            const vaultData = await this.vault.sdk.vault.getVault(this.vault.vaultId);
            const positions = await this.getPositions();
            const totalAssets = parseFloat(fromMicroUsdc(safeBigNumberToNumber(vaultData.totalAssets)).toFixed(2));
            const closedPositions = positions.success ? positions.data.closed : [];
            const realizedPnL = closedPositions.reduce((sum, pos) => sum + (pos.pnl || 0), 0);
            return {
                success: true,
                vaultId: this.vault.vaultId,
                timestamp: new Date().toISOString(),
                data: {
                    totalAssets: totalAssets,
                    realizedPnL: parseFloat(realizedPnL.toFixed(2)),
                    totalTrades: closedPositions.length,
                    winningTrades: closedPositions.filter(p => (p.pnl || 0) > 0).length,
                    winRate: closedPositions.length > 0 ? parseFloat((closedPositions.filter(p => (p.pnl || 0) > 0).length / closedPositions.length * 100).toFixed(2)) : 0
                }
            };
        } catch (error) {
            return { success: false, error: error.message, vaultId: (this.vault && this.vault.vaultId) || null, timestamp: new Date().toISOString() };
        }
    }

}

export default ACCOUNTS;
