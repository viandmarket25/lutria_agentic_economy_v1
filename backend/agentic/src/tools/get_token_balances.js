import { PublicKey } from "@solana/web3.js";
import ACCOUNTS from "../../../../sdk/getters/accounts.js";

async function getTokenBalances(connection, owner) {
  const response = await connection.getParsedTokenAccountsByOwner(
    new PublicKey(owner),
    { programId: new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA") }
  );

  return response.value.map((acc) => {
    const info = acc.account.data.parsed.info;
    return {
      tokenAccount: acc.pubkey.toBase58(),
      mint: info.mint,
      amount: info.tokenAmount.uiAmount,
      decimals: info.tokenAmount.decimals,
      rawAmount: info.tokenAmount.amount
    };
  });
}

export const get_token_balances = {
  name: "get_token_balances",
  description: "Get SPL token balances for the wallet",
  schema: {
    type: "object",
    properties: {
      agent_id: { type: "number", description: "Agent ID" }
    },
    required: ["agent_id"]
  },
  handler: async ({ agent_id }, ctx) => {
    const connection = ctx.connection;
    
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
      
      return await getTokenBalances(connection, agentWallet);
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
};
