import { buy as buyInstruction } from "../../../../sdk/instructions/buy.js";
import { buildExternTransactions, execute } from "../../../../sdk/utils/execute.transaction.js";

export const buy = {
  name: "buy",
  description: "Open a perpetual position (buy)",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID" },
      market_id: { type: "number", description: "Market ID (1 for SOL, etc.)" },
      amount: { type: "number", description: "Amount in USDC" }
    },
    required: ["agent_id", "market_id", "amount"]
  },
  handler: async ({ agent_id, market_id, amount }, ctx) => {
    try {
      // Get agent info
      const agent = ctx.agents.get(agent_id);
      if (!agent) {
        return {
          success: false,
          error: `Agent ${agent_id} not found`
        };
      }
      
      // Use protocol's buy instruction with agent's wallet
      const agentCtx = {
        ...ctx,
        wallet: agent.agentKeypair
      };
      
      const buyResult = await buyInstruction(
        agentCtx,
        agent_id,
        market_id,
        amount,
        0,
        70,
        true,
        2,
        65.56,
        73.4
      );
      
      // Build and execute transaction
      const ixs = [buyResult.ix];
      const tx = await buildExternTransactions(ixs);
      const result = await execute(ctx.connection, tx, agent.agentKeypair, []);
      
      return {
        success: true,
        agent_id: agent_id,
        market_id: market_id,
        amount: amount,
        transaction: result
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
};
