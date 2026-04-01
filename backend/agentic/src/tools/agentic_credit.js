import { PublicKey } from "@solana/web3.js";
import { buildExternTransactions, execute, decimal6, findUserAta } from "@neuron1/willow-runtime";
import agentic_vault_sdk from "@lutria/agentic-vault-sdk";
import { TOKEN_PROGRAM_ID_PK, USDC_MINT_PK } from "../config/solana.js";

export const agentic_credit = {
  name: "agentic_credit",
  description: "Credit agent vault back to agent EOA (agent signed)",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID" },
      amount: { type: "number", description: "Amount in USDC" }
    },
    required: ["agent_id", "amount"]
  },
  handler: async (args = {}, ctx) => {
    const { agent_id, amount } = args || {};
    try {
      if (!agent_id || amount <= 0) {
        return { success: false, error: "Invalid agent_id or amount" };
      }

      const wallet = ctx.agentWalletManager.loadAgentWallet(agent_id);
      const agentPubkey = wallet.keypair.publicKey;

      const [agentPda] = agentic_vault_sdk.pdas.Agent.pda({ agent_id });
      const [agentUsdcPda] = await agentic_vault_sdk.pdas.derive_agent_usdc_account({
        agent_account: agentPda,
        usdc_mint_account: USDC_MINT_PK
      });
      const [agentAta] = await findUserAta(
        agentPubkey,
        USDC_MINT_PK,
        TOKEN_PROGRAM_ID_PK
      );

      const ix = await agentic_vault_sdk.instructions.agentic_credit(
        {
          agent_account: agentPda,
          agent_usdc_account: agentUsdcPda,
          credit_wallet_account: agentAta,
          agent_address: agentPubkey,
          token_program: TOKEN_PROGRAM_ID_PK
        },
        { amount: decimal6(amount) }
      );

      if (!ix) {
        return { success: false, error: "Failed to build credit instruction" };
      }

      const tx = buildExternTransactions([ix]);
      const sig = await execute(ctx.connection, tx, wallet.keypair, []);

      return { success: true, agent_id, amount, transaction: sig };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
