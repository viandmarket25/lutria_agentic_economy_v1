import { buyClose as buyCloseInstruction } from "../../../../sdk/instructions/buy.close.js";
import { buildExternTransactions, execute } from "../../../../sdk/utils/execute.transaction.js";

export const buy_close = {
  name: "buy_close",
  description: "Close a perpetual position (buy close)",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID" },
      market_id: { type: "number", description: "Market ID" },
      position_id: { type: "number", description: "Position ID" }
    },
    required: ["agent_id", "market_id", "position_id"]
  },
  handler: async ({ agent_id, market_id, position_id }, ctx) => {
    try {
      // Get agent info
      const agent = ctx.agents.get(agent_id);
      if (!agent) {
        return {
          success: false,
          error: `Agent ${agent_id} not found`
        };
      }
      
      // Use protocol's buy_close instruction with agent's wallet
      const agentCtx = {
        ...ctx,
        wallet: agent.agentKeypair
      };
      
      const buyCloseResult = await buy_close(
        agentCtx,
        agent_id,
        market_id,
        position_id
      );
      
      // Build and execute transaction
      const ixs = [buyCloseResult.ix];
      const tx = await buildExternTransactions(ixs);
      const result = await execute(ctx.connection, tx, agent.agentKeypair, []);
      
      return {
        success: true,
        agent_id: agent_id,
        market_id: market_id,
        position_id: position_id,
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
