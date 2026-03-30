import fs from "fs";
import path from "path";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";
import { encrypt, decrypt } from "./keystore.js";

// Try multiple locations for agent-wallets.json
const possibleWalletPaths = [
  // Main agentic directory
  path.resolve(path.dirname(import.meta.url.replace('file://', '')), "../../agent-wallets.json"),
  // API server directory
  path.resolve(path.dirname(import.meta.url.replace('file://', '')), "../../api-server/agent-wallets.json"),
  // Current working directory
  path.resolve(process.cwd(), "agent-wallets.json")
];

class AgentWalletManager {
  constructor() {
    this.agentWallets = new Map();
    this.loadAgentWallets();
  }

  // Load all agent wallets from file
  loadAgentWallets() {
    try {
      let totalWallets = 0;
      
      // Load wallets from all possible paths
      for (const walletPath of possibleWalletPaths) {
        if (fs.existsSync(walletPath)) {
          console.log(`Loading agent wallets from: ${walletPath}`);
          const fileContent = fs.readFileSync(walletPath, "utf8");
          const walletsData = JSON.parse(fileContent);
          
          for (const [agentId, walletData] of Object.entries(walletsData)) {
            const agentIdInt = parseInt(agentId);
            if (!this.agentWallets.has(agentIdInt)) {
              this.agentWallets.set(agentIdInt, walletData);
              totalWallets++;
            }
          }
        }
      }
      
      if (totalWallets > 0) {
        console.log(`Loaded ${totalWallets} agent wallets`);
        // Log the agent IDs loaded
        console.log(`Agent IDs loaded: ${Array.from(this.agentWallets.keys()).join(', ')}`);
      } else {
        console.log("No agent wallets files found, starting fresh");
      }
    } catch (error) {
      console.error("Error loading agent wallets:", error);
    }
  }

  // Save all agent wallets to file
  saveAgentWallets() {
    try {
      const walletsData = {};
      for (const [agentId, walletData] of this.agentWallets) {
        walletsData[agentId] = walletData;
      }
      
      // Save to the main agentic directory
      const savePath = path.resolve(path.dirname(import.meta.url.replace('file://', '')), "../../agent-wallets.json");
      fs.writeFileSync(savePath, JSON.stringify(walletsData, null, 2));
      console.log(`Saved ${this.agentWallets.size} agent wallets to: ${savePath}`);
    } catch (error) {
      console.error("Error saving agent wallets:", error);
    }
  }

  // Create and save a new agent wallet
  createAgentWallet(agentId, password = process.env.WALLET_PASSWORD || "123") {
    try {
      // Generate new keypair for the agent
      const agentKeypair = Keypair.generate();
      const secretKey = bs58.encode(agentKeypair.secretKey);
      
      // Encrypt the secret key
      const encryptedWallet = encrypt(secretKey, password);
      
      // Store wallet data
      const walletData = {
        publicKey: agentKeypair.publicKey.toBase58(),
        encryptedSecret: encryptedWallet,
        createdAt: new Date().toISOString()
      };
      
      this.agentWallets.set(agentId, walletData);
      this.saveAgentWallets();
      
      return {
        agentId,
        publicKey: walletData.publicKey,
        keypair: agentKeypair
      };
    } catch (error) {
      console.error("Error creating agent wallet:", error);
      throw error;
    }
  }

  // Load an agent wallet by ID
  loadAgentWallet(agentId, password = process.env.WALLET_PASSWORD || "123") {
    try {
      const walletData = this.agentWallets.get(agentId);
      if (!walletData) {
        throw new Error(`No wallet found for agent ${agentId}`);
      }
      
      // Decrypt the secret key
      const decryptedSecret = decrypt(walletData.encryptedSecret, password);
      const keypair = Keypair.fromSecretKey(bs58.decode(decryptedSecret));
      
      return {
        agentId,
        publicKey: walletData.publicKey,
        keypair
      };
    } catch (error) {
      console.error("Error loading agent wallet:", error);
      throw error;
    }
  }

  // Get agent wallet public key (no decryption needed)
  getAgentWalletPublicKey(agentId) {
    const walletData = this.agentWallets.get(agentId);
    return walletData ? walletData.publicKey : null;
  }

  // Check if agent wallet exists
  hasAgentWallet(agentId) {
    return this.agentWallets.has(agentId);
  }

  // Get all agent wallet IDs
  getAllAgentIds() {
    return Array.from(this.agentWallets.keys());
  }

  // Get all agent wallet public keys
  getAllAgentPublicKeys() {
    const result = {};
    for (const [agentId, walletData] of this.agentWallets) {
      result[agentId] = walletData.publicKey;
    }
    return result;
  }
}

export default AgentWalletManager;