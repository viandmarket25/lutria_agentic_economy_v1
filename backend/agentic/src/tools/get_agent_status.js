import agentic_vault_sdk from "@lutria/agentic-vault-sdk";

export const get_agent_status = {
  name: "get_agent_status",
  description: "Get on-chain agent account info",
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

      const agents = await agentic_vault_sdk.accounts.agent.fetchAgents(ctx.connection);
      const target = agents.find((item) => Number(item.account.agent_id) === Number(agent_id));

      if (!target) {
        return { success: false, error: `Agent ${agent_id} not found` };
      }

      return {
        success: true,
        agent_id,
        pubkey: target.pubkey?.toString?.() || target.pubkey,
        account: target.account
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
