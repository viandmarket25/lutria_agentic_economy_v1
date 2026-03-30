import { PublicKey } from "@solana/web3.js";
import ACCOUNTS from "../../../../sdk/getters/accounts.js";

export const get_agent_status = {
  name: "get_agent_status",
  description: "Get status and positions for an agent",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID" }
    },
    required: ["agent_id"]
  },
  handler: async ({ agent_id }, ctx) => {
    try {
      let agentWallet;
      
      // First try to get agent wallet from agent wallet manager
      agentWallet = ctx.agentWalletManager.getAgentWalletPublicKey(agent_id);
      
      // If not found locally, fetch from blockchain
      if (!agentWallet) {
        const accounts = new ACCOUNTS(ctx.connection);
        const agentInfo = await accounts.getAgentKeyById(agent_id);
        if (!agentInfo) {
          return {
            success: false,
            error: `Agent ${agent_id} not found`
          };
        }
        agentWallet = agentInfo.agentAddress;
      }

      // Get agent balance
      const balance = await ctx.connection.getBalance(new PublicKey(agentWallet));

      // Get positions
      const accounts = new ACCOUNTS(ctx.connection);
      const positions = await accounts.getPositions(agent_id) || [];

      return {
        success: true,
        agent_id,
        wallet: agentWallet,
        balance: balance / 1e9, // Convert lamports to SOL
        positions: positions
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
};
