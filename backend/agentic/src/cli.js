#!/usr/bin/env node

import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { AgenticManager } from "./agentic-manager.js";
import chalk from "chalk";
import ora from "ora";
import inquirer from "inquirer";
import { safeJsonParse, renderHumanPayload } from "./chat-utils.js";
import { resolveAgenticPath } from "./paths.js";

const modePath = resolveAgenticPath("mode.json");
const mode = JSON.parse(fs.readFileSync(modePath, "utf8"));
dotenv.config({
  path: resolveAgenticPath(mode.dev ? ".env.dev" : ".env")
});

async function main() {
    const heading = chalk.gray(` 
 __________________________________________________________________
 
 
  
              ${chalk.red('AGINTIC .')}
              Autonomous, defi agents

              • Money in Agentic Program (PDA) 
              • Owner only actions ( Deposit, Withdraw )
              • Agent autgorized to trade treasury
   
   
  
 __________________________________________________________________
`)
    console.log(heading);

    try {
        // Initialize agentic manager with spinner
        const spinner = ora('Initializing agentic wallet manager...').start();
        const manager = await new AgenticManager().initialize();
        spinner.succeed('Agentic wallet manager initialized successfully');

        // Ask for user wallet
        const { userWallet } = await inquirer.prompt([{
            type: "input",
            name: "userWallet",
            message: "Enter your wallet address:",
            validate: input => input.length === 44 || "Please enter a valid Solana wallet address"
        }]);

        // Fetch agents owned by the user
        const spinner2 = ora('Fetching agents...').start();
        const result = await manager.getAgentsByOwner(userWallet);
        spinner2.succeed('Agents fetched successfully');

        if (!result.success) {
            console.log(chalk.yellow(`Network error: ${result.error}`));
            console.log(chalk.yellow("Please check your internet connection and try again."));
            process.exit(0);
        }

        const agents = result.agents;

        if (agents.length === 0) {
            console.log(chalk.yellow("No agents found for this wallet. Create one first through the UI wallet flow!"));
            process.exit(0);
        }

        console.log(chalk.green(`Found ${agents.length} agents for wallet ${userWallet}`));

        while (true) {
            const { action } = await inquirer.prompt([{
                type: "list",
                name: "action",
                message: "What would you like to do?",
                choices: [
                    { name: "List agents", value: "list" },
                    { name: "Select agent to manage", value: "select" },
                    { name: "Run AI agent", value: "ai" },
                    { name: "Autonomous Trading", value: "autonomous" },
                    { name: "Exit", value: "exit" }
                ]
            }]);

            switch (action) {
                case "list":
                    await listAgents(manager, userWallet);
                    break;
                case "select":
                    await selectAgent(manager, userWallet, agents);
                    break;
                case "ai":
                    await runAIAgent(manager);
                    break;
                case "autonomous":
                    await runAutonomousTrading(manager, userWallet, agents);
                    break;
                case "exit":
                    console.log(chalk.yellow("Goodbye!"));
                    process.exit(0);
            }

            console.log(""); // Empty line for readability
        }
    } catch (error) {
        console.error(chalk.red("Error:"), error.message);
        process.exit(1);
    }
}

async function listAgents(manager, userWallet) {
    const result = await manager.getAgentsByOwner(userWallet);

    if (!result.success) {
        console.log(chalk.yellow(`Network error: ${result.error}`));
        console.log(chalk.yellow("Please check your internet connection and try again."));
        return;
    }

    const agents = result.agents;

    if (agents.length === 0) {
        console.log(chalk.yellow("No agents found for this wallet. Create one first through the UI wallet flow!"));
        return;
    }

    console.log(chalk.blue.bold("\nYour Agents:"));
    agents.forEach(agent => {
        console.log(chalk.white(`  • ${agent.name} (ID: ${agent.agentId})`));
        console.log(chalk.gray(`    Owner: ${agent.owner}`));
        console.log(chalk.gray(`    Agentic EOA (delegate): ${agent.agentAddress}`));
        console.log(chalk.gray(`    Address (PDA): ${agent.agentPda}`));
        console.log(chalk.gray(`    Total Assets: ${(agent.totalAssets / 1e6).toFixed(2)} USDC`));
        console.log(chalk.gray(`    Created: ${agent.created_at_str}`));
    });
}

async function selectAgent(manager, userWallet, agents) {
    const { agentId } = await inquirer.prompt([{
        type: "list",
        name: "agentId",
        message: "Select agent to manage:",
        choices: agents.map(agent => ({
            name: `${agent.name} (ID: ${agent.agentId})`,
            value: agent.agentId
        }))
    }]);

    while (true) {
        const { action } = await inquirer.prompt([{
            type: "list",
            name: "action",
            message: "What would you like to do with this agent?",
            choices: [
                { name: "--- Query Actions ---", value: "separator1", disabled: true },
                { name: "Get balance", value: "balance" },
                { name: "Get token balances", value: "tokenBalances" },
                { name: "Get agent status", value: "status" },
                { name: "--- Other ---", value: "separator3", disabled: true },
                { name: "Back to main menu", value: "back" }
            ]
        }]);

        switch (action) {
            case "balance":
                await getAgentBalance(manager, agentId);
                break;
            case "tokenBalances":
                await getAgentTokenBalances(manager, agentId);
                break;
            case "status":
                await getAgentStatus(manager, agentId);
                break;
            case "back":
                return;
        }

        console.log(""); // Empty line for readability
    }
}

async function getAgentBalance(manager, agentId) {
    try {
        const spinner = ora('Fetching agent balance...').start();
        const result = await manager.registry.execute("get_balance", { agent_id: agentId }, {
            connection: manager.connection,
            agents: manager.agents,
            agentWalletManager: manager.agentWalletManager
        });
        
        if (result.success === false) {
            spinner.fail(`Error: ${result.error}`);
            return;
        }
        
        spinner.succeed('Balance fetched successfully');
        console.log(chalk.green(`Agent ${agentId} balance: ${result.sol} SOL`));
    } catch (error) {
        console.log(chalk.red(`Error: ${error.message}`));
    }
}

async function getAgentTokenBalances(manager, agentId) {
    try {
        const spinner = ora('Fetching agent token balances...').start();
        const result = await manager.registry.execute("get_token_balances", { agent_id: agentId }, {
            connection: manager.connection,
            agents: manager.agents,
            agentWalletManager: manager.agentWalletManager
        });
        
        if (result.success === false) {
            spinner.fail(`Error: ${result.error}`);
            return;
        }
        
        spinner.succeed('Token balances fetched successfully');
        console.log(chalk.blue.bold(`\nAgent ${agentId} Token Balances:`));
        if (result.length === 0) {
            console.log(chalk.yellow("No token balances found"));
        } else {
            result.forEach(token => {
                console.log(chalk.white(`  • Mint: ${token.mint}`));
                console.log(chalk.gray(`    Amount: ${token.amount}`));
                console.log(chalk.gray(`    Token Account: ${token.tokenAccount}`));
            });
        }
    } catch (error) {
        console.log(chalk.red(`Error: ${error.message}`));
    }
}

async function getAgentStatus(manager, agentId) {
    try {
        const spinner = ora('Fetching agent status...').start();
        const result = await manager.registry.execute("get_agent_status", { agent_id: agentId }, {
            connection: manager.connection,
            agents: manager.agents,
            agentWalletManager: manager.agentWalletManager
        });
        
        if (result.success === false) {
            spinner.fail(`Error: ${result.error}`);
            return;
        }
        
        spinner.succeed('Agent status fetched successfully');
        console.log(chalk.blue.bold(`\nAgent ${agentId} Status:`));
        console.log(chalk.white(`  Wallet: ${result.wallet}`));
        console.log(chalk.white(`  Balance: ${result.balance} SOL`));
        
        if (result.positions && result.positions.length > 0) {
            console.log(chalk.green(`\n  Active Positions:`));
            result.positions.forEach(pos => {
                console.log(chalk.white(`    • Market: ${pos.market_id}, Size: ${pos.size}`));
            });
        }
    } catch (error) {
        console.log(chalk.red(`Error: ${error.message}`));
    }
}

async function runAIAgent(manager) {
    const { userWallet } = await inquirer.prompt([{
        type: "input",
        name: "userWallet",
        message: "Enter your wallet address:",
        validate: input => input.length === 44 || "Please enter a valid Solana wallet address"
    }]);

    const result = await manager.getAgentsByOwner(userWallet);

    if (!result.success) {
        console.log(chalk.yellow(`Network error: ${result.error}`));
        console.log(chalk.yellow("Please check your internet connection and try again."));
        return;
    }

    const agents = result.agents;

    if (agents.length === 0) {
        console.log(chalk.yellow("No agents found for this wallet. Create one first through the UI wallet flow!"));
        return;
    }

    const { agentId, prompt } = await inquirer.prompt([{
            type: "list",
            name: "agentId",
            message: "Select agent:",
            choices: agents.map(agent => ({
                name: `${agent.name} (ID: ${agent.agentId})`,
                value: agent.agentId
            }))
        },
        {
            type: "input",
            name: "prompt",
            message: "Enter trading instruction for AI agent:",
            validate: input => input.length > 0 || "Prompt cannot be empty"
        }
    ]);

    console.log(chalk.blue("AI Agent processing your request..."));

    try {
        // Check if Groq API key is set
        if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key') {
            console.log(chalk.yellow("Groq API key not configured"));
            console.log(chalk.gray("Please update your .env file with a valid Groq API key"));
            return;
        }

        // Initialize Groq client
        const { Groq } = await import('groq-sdk');
        const groq = new Groq({
            apiKey: process.env.GROQ_API_KEY
        });

        // Create agent provider using Groq
        const agentProvider = {
            chat: {
                completions: {
                    create: async (options) => {
                        // Map options to Groq API format
                        return await groq.chat.completions.create({
                            ...options,
                            model: options.model || "llama3-8b-8192"
                        });
                    }
                }
            }
        };

        // Get agent info
        const agent = manager.agents.get(agentId);
        
        const context = {
            agent_id: agentId,
            connection: manager.connection,
            agentWalletManager: manager.agentWalletManager,
            agents: manager.agents,
            registry: manager.registry,
            agentWallet: agent ? agent.agentWallet : null,
            agentKeypair: agent ? agent.agentKeypair : null
        };

        const history = [{
            role: "user",
            content: prompt
        }];

        // Run the agent
        const { message, toolResults } = await manager.runInteractiveAgent(agentId, prompt, agentProvider);

        if (message?.content) {
            // Check if content is already an object or a string
            let payload;
            if (typeof message.content === 'object') {
                payload = message.content;
            } else {
                const trimmed = message.content.trim();
                const parsed = safeJsonParse(trimmed);
                if (parsed.error) {
                    console.log(chalk.red("assistant (invalid JSON):"));
                    console.log(chalk.dim(trimmed));
                    return;
                }
                payload = parsed.value;
            }
            renderHumanPayload(payload, toolResults);
        }

        if (toolResults && toolResults.length > 0) {
            console.log(chalk.blue("\nTool results:"));
            toolResults.forEach((result, index) => {
                console.log(chalk.white(` ${index + 1}. ${result.name}: ${JSON.stringify(result.result)}`));
            });
        }

    } catch (error) {
        console.log(chalk.red(`Error running AI agent: ${error.message}`));
        if (error.message.includes('403') || error.message.includes('Forbidden')) {
            console.log(chalk.gray("The Groq API key is invalid or expired. Please update it in your .env file."));
        } else if (error.message.includes('API key')) {
            console.log(chalk.gray("Please check your Groq API key in the .env file."));
        } else {
            console.log(chalk.gray("Please check your internet connection and try again."));
        }
    }
}

async function runAutonomousTrading(manager, userWallet, agents) {
    // Select agent
    const { agentId } = await inquirer.prompt([{
        type: "list",
        name: "agentId",
        message: "Select agent for autonomous trading:",
        choices: agents.map(agent => ({
            name: `${agent.name} (ID: ${agent.agentId})`,
            value: agent.agentId
        }))
    }]);

    // Find the selected agent in the agents array
    const selectedAgent = agents.find(agent => agent.agentId === agentId);
    if (selectedAgent) {
        // Add the agent to the manager's agents map if it's not already there
        if (!manager.agents.has(agentId)) {
            // Try to load the agent wallet, create if it doesn't exist
            try {
                let walletResult;
                if (manager.agentWalletManager.hasAgentWallet(agentId)) {
                    // Load existing wallet
                    walletResult = manager.agentWalletManager.loadAgentWallet(agentId);
                    console.log(chalk.green(`Loaded wallet for agent ${agentId}`));
                } else {
                    // Create new wallet
                    walletResult = manager.agentWalletManager.createAgentWallet(agentId);
                    console.log(chalk.green(`Created new wallet for agent ${agentId}`));
                }
                
                manager.agents.set(agentId, {
                    id: agentId,
                    name: selectedAgent.name,
                    agentWallet: walletResult.publicKey,
                    agentKeypair: walletResult.keypair,
                    createdAt: new Date().toISOString()
                });
            } catch (error) {
                console.log(chalk.red(`Error loading/creating wallet for agent ${agentId}: ${error.message}`));
                console.log(chalk.yellow(`Trades may fail if wallet is not properly loaded`));
            }
        }
    }

    // Get trading parameters
    const { asset, checkInterval, strategy } = await inquirer.prompt([
        {
            type: "input",
            name: "asset",
            message: "Enter asset to trade (e.g., SOL):",
            default: "SOL"
        },
        {
            type: "number",
            name: "checkInterval",
            message: "Enter price check interval (seconds):",
            default: 30,
            validate: input => input > 0 || "Please enter a valid interval"
        },
        {
            type: "list",
            name: "strategy",
            message: "Select trading strategy:",
            choices: [
                {
                    name: "If price is 80 or below, buy",
                    value: "if price <= 80, buy"
                }
            ]
        }
    ]);

    console.log(chalk.blue(`\nStarting autonomous trading for agent ${agentId}`));
    console.log(chalk.gray(`Asset: ${asset}`));
    console.log(chalk.gray(`Check interval: ${checkInterval} seconds`));
    console.log(chalk.gray(`Strategy: ${strategy}`));
    console.log(chalk.yellow(`\nPress Ctrl+C to stop autonomous trading`));
    console.log(chalk.gray(`\nAgent will continuously check prices and make trading decisions`));
    console.log(chalk.gray(`No human intervention required once started`));

    let isRunning = true;

    // Handle graceful shutdown
    process.on('SIGINT', () => {
        console.log(chalk.yellow("\nStopping autonomous trading..."));
        isRunning = false;
    });

    try {
        // Check if Groq API key is set
        if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key') {
            console.log(chalk.yellow("Groq API key not configured"));
            console.log(chalk.gray("Please update your .env file with a valid Groq API key"));
            return;
        }

        // Initialize Groq client
        const { Groq } = await import('groq-sdk');
        const groq = new Groq({
            apiKey: process.env.GROQ_API_KEY
        });

        // Create agent provider using Groq
        const agentProvider = {
            chat: {
                completions: {
                    create: async (options) => {
                        return await groq.chat.completions.create({
                            ...options,
                            model: options.model || "llama3-8b-8192"
                        });
                    }
                }
            }
        };

        // Main trading loop
        while (isRunning) {
            console.log(chalk.gray(`\n[${new Date().toLocaleTimeString()}] Checking ${asset} price...`));
            
            // Get current price using the get_current_price tool
            let currentPrice;
            try {
                currentPrice = await manager.registry.execute("get_current_price", { market_id: 1 }, {
                    connection: manager.connection,
                    agents: manager.agents,
                    agentWalletManager: manager.agentWalletManager
                });
                console.log(chalk.white(`Current ${asset} price: ${currentPrice}`));
            } catch (error) {
                console.log(chalk.red(`Error getting price: ${error.message}`));
                // Use mock price as fallback
                currentPrice = 75 + Math.random() * 10;
                console.log(chalk.yellow(`Using fallback price: ${currentPrice}`));
            }
            
            // Construct prompt for agent
            const prompt = `Current ${asset} price: ${currentPrice}\n\nTrading strategy: ${strategy}\n\nBased on the current price and the trading strategy, should I buy, sell, or hold?\n\nRespond with just one word: buy, sell, or hold`;

            // Get agent decision
            console.log(chalk.blue("Agent analyzing..."));
            const { message } = await manager.runInteractiveAgent(agentId, prompt, agentProvider);

            // Process agent response
            if (message?.content) {
                let decision = null;
                
                // Check if content is a string or object
                if (typeof message.content === 'string') {
                    // Try to parse as JSON
                    try {
                        const parsed = JSON.parse(message.content);
                        if (parsed.data && parsed.data.decision) {
                            decision = parsed.data.decision.toLowerCase().trim();
                        }
                    } catch (e) {
                        // If not JSON, treat as plain string
                        decision = message.content.toLowerCase().trim();
                    }
                } else if (typeof message.content === 'object') {
                    // If already an object, check for decision
                    if (message.content.data && message.content.data.decision) {
                        decision = message.content.data.decision.toLowerCase().trim();
                    }
                }
                
                console.log(chalk.green(`Agent decided: ${JSON.stringify(message.content)}`));
                
                // Execute trade if decision is buy or sell
                if (decision === 'buy') {
                    console.log(chalk.blue(`Executing buy trade...`));
                    try {
                        const result = await manager.registry.execute("buy", {
                            agent_id: parseInt(agentId),
                            market_id: 1, // SOL market
                            amount: 1 // 1 USDC
                        }, {
                            connection: manager.connection,
                            agents: manager.agents,
                            agentWalletManager: manager.agentWalletManager
                        });
                        if (result.success) {
                            console.log(chalk.green(`Buy successful: ${result.transaction}`));
                        } else {
                            console.log(chalk.red(`Buy failed: ${result.error}`));
                        }
                    } catch (error) {
                        console.log(chalk.red(`Error executing buy: ${error.message}`));
                    }
                } else if (decision === 'sell') {
                    console.log(chalk.blue(`Executing sell trade...`));
                    // TODO: Implement sell functionality
                    console.log(chalk.yellow(`Sell functionality not yet implemented`));
                } else if (decision === 'hold') {
                    console.log(chalk.gray(`Holding position`));
                } else {
                    console.log(chalk.yellow(`Invalid decision: ${JSON.stringify(message.content)}`));
                }
            }
            
            // Wait for next check
            console.log(chalk.gray(`Waiting ${checkInterval} seconds for next check...`));
            await new Promise(resolve => setTimeout(resolve, checkInterval * 1000));
        }
    } catch (error) {
        console.log(chalk.red(`Error in autonomous trading: ${error.message}`));
    }

    console.log(chalk.blue("Autonomous trading stopped"));
}

// Mock function to get asset price (used as fallback)
async function getAssetPrice(asset) {
    // For demo purposes, return a random price around 80
    return 75 + Math.random() * 10;
}

// Handle graceful shutdown
process.on("SIGINT", () => {
    console.log(chalk.yellow("\nReceived shutdown signal. Goodbye!"));
    process.exit(0);
});

main().catch(error => {
    console.error(chalk.red("Fatal error:"), error);
    process.exit(1);
});
