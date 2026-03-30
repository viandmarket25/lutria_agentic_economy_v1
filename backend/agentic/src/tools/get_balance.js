import { PublicKey } from "@solana/web3.js";
import ACCOUNTS from "../../../../sdk/getters/accounts.js";

export const get_balance = {
  name: "get_balance",
  description: "Get SOL balance",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID (optional)" }
    },
    required: []
  },
  handler: async ({ agent_id }, ctx) => {
    const connection = ctx.connection;
    
    if (!agent_id) {
      return {
        success: false,
        error: "agent_id is required"
      };
    }
    
    try {
      let agentWallet;
      
      // First try to get agent wallet from agent wallet manager
      agentWallet = ctx.agentWalletManager.getAgentWalletPublicKey(agent_id);
      
      // If not found locally, fetch from blockchain
      if (!agentWallet) {
        const accounts = new ACCOUNTS(connection);
        const agentInfo = await accounts.getAgentKeyById(agent_id);
        if (!agentInfo) {
          return {
            success: false,
            error: `Agent ${agent_id} not found`
          };
        }
        agentWallet = agentInfo.agentAddress;
      }
      
      const balance = await connection.getBalance(new PublicKey(agentWallet));
      return { 
        success: true,
        sol: balance / 1e9 
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
};
