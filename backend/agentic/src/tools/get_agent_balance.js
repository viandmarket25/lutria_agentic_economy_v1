import agentic_vault_sdk from "@lutria/agentic-vault-sdk";
import { USDC_MINT_PK } from "../config/solana.js";

export const get_agent_balance = {
  name: "get_agent_balance",
  description: "Get agent USDC vault balance",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID" }
    },
    required: ["agent_id"]
  },
  handler: async (args = {}, ctx) => {
    const { agent_id } = args || {};
    try {
      if (!agent_id) {
        return { success: false, error: "Invalid agent_id" };
      }

      const [agentPda] = agentic_vault_sdk.pdas.Agent.pda({ agent_id });
      const [agentUsdcPda] = await agentic_vault_sdk.pdas.derive_agent_usdc_account({
        agent_account: agentPda,
        usdc_mint_account: USDC_MINT_PK
      });

      const balance = await ctx.connection.getTokenAccountBalance(agentUsdcPda);
      return {
        success: true,
        agent_id,
        uiAmount: balance?.value?.uiAmount ?? 0,
        amount: balance?.value?.amount ?? "0"
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
