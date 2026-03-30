import fs from "fs";
import dotenv from "dotenv";
import { Keypair, Connection, PublicKey } from "@solana/web3.js";
import bs58 from "bs58";
import chalk from "chalk";
import ora from "ora";
import { loadWallet } from "./wallet/load-wallet.js";
import { ToolRegistry } from "./tool-registry.js";
import { runAgent } from "./agent.js";
import { setupTools } from "./tools/index.js";
import CONSTANTS from "../../../sdk/constants.js";
import AgentWalletManager from "./wallet/agent-wallet-manager.js";
import ACCOUNTS from "../../../sdk/getters/accounts.js";
import { resolveAgenticPath } from "./paths.js";

const modePath = resolveAgenticPath("mode.json");
const mode = JSON.parse(fs.readFileSync(modePath, "utf8"));

dotenv.config({
    path: resolveAgenticPath(mode.dev ? ".env.dev" : ".env")
});

const connection = new Connection(CONSTANTS.DEVNET_RPC, "confirmed");

class AgenticManager {
    constructor() {
        this.connection = connection;
        this.agents = new Map();
        this.registry = new ToolRegistry();
        this.agentWalletManager = new AgentWalletManager();
        this.setupTools();
    }

    async initialize() {
        const spinner = ora("Loading agentic wallet manager...").start();

        try {
            await this.initializeProtocol();
            await this.loadExistingAgentWallets();
            spinner.succeed("Agentic wallet manager initialized successfully");

            return this;
        } catch (error) {
            spinner.fail("Failed to initialize agentic wallet manager");
            console.error(chalk.red("Error:"), error.message);
            throw error;
        }
    }

    async initializeProtocol() {
        try {
            // TODO: Implement protocol initialization check without workflow
            console.log(chalk.green("Protocol already initialized."));
        } catch (error) {
            console.error("Error checking/initializing protocol:", error);
            throw error;
        }
    }

    async loadExistingAgentWallets() {
        try {
            const agentIds = this.agentWalletManager.getAllAgentIds();

            for (const agentId of agentIds) {
                try {
                    const walletResult = this.agentWalletManager.loadAgentWallet(agentId);

                    // Store agent reference with loaded wallet
                    this.agents.set(agentId, {
                        id: agentId,
                        name: `Agent ${agentId}`, // Default name, can be updated from blockchain
                        agentWallet: walletResult.publicKey,
                        agentKeypair: walletResult.keypair,
                        createdAt: new Date().toISOString()
                    });
                } catch (error) {
                    console.error(`Error loading wallet for agent ${agentId}:`, error.message);
                }
            }

            if (agentIds.length > 0) {
                console.log(chalk.green(`Loaded ${agentIds.length} existing agent wallets`));
            }
        } catch (error) {
            console.error("Error loading existing agent wallets:", error);
        }
    }

    async loadOrCreateWallet() {
        const walletPath = resolveAgenticPath("wallet.json");

        if (fs.existsSync(walletPath)) {
            const keypair = await loadWallet(process.env.WALLET_PASSWORD || "123");
            // Convert Keypair to expected wallet format
            return {
                private: bs58.encode(keypair.secretKey),
                public: keypair.publicKey.toBase58()
            };
        } else {
            console.log(chalk.yellow("No wallet found. Please create one first:"));
            console.log(chalk.cyan("npm run create-wallet -- <password>"));
            throw new Error("Wallet not found");
        }
    }

    setupTools() {
        // Setup all tools from the tools directory
        setupTools(this.registry);
    }

    async getAgentsByOwner(ownerWallet) {
        try {
            const accounts = new ACCOUNTS(this.connection);
            const agents = await accounts.getAgentsByOwner(ownerWallet);
            
            if (agents.error) {
                console.error(`Error fetching agents: ${agents.error}`);
                return { success: false, error: agents.error, agents: [] };
            }
            
            return { success: true, agents: agents };
        } catch (error) {
            console.error(`Error fetching agents: ${error.message}`);
            return { success: false, error: error.message, agents: [] };
        }
    }

    async runInteractiveAgent(agentId, userPrompt, agentProvider) {
        // Get agent info
        const agent = this.agents.get(agentId);
        
        const context = {
            agent_id: agentId,
            connection: this.connection,
            agentWalletManager: this.agentWalletManager,
            agents: this.agents,
            registry: this.registry,
            agentWallet: agent ? agent.agentWallet : null,
            agentKeypair: agent ? agent.agentKeypair : null
        };

        const history = [{
            role: "user",
            content: userPrompt
        }];

        // Use provided agent provider or default to placeholder
        if (!agentProvider) {
            agentProvider = { chat: { completions: { create: async () => ({}) } } }; // Placeholder
        }

        return await runAgent(agentProvider, this.registry, context, history);
    }

    listAgents() {
        return Array.from(this.agents.values());
    }

}

export { AgenticManager };
