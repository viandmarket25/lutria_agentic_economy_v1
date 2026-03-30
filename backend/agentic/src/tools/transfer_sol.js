import { PublicKey } from "@solana/web3.js";
import { buildTransferTx } from "../tx-builder.js";
import { riskEngine } from "../risk-engine.js";
import { fork } from "child_process";
import path from "path";

function isolatedSign(txBase64) {
  return new Promise((resolve, reject) => {
    const child = fork(path.resolve("./src/signer-service.js"));

    child.send({ txBase64 });

    child.on("message", (msg) => {
      if (msg.success) resolve(msg.signature);
      else reject(new Error(msg.error));
    });
  });
}

export const transfer_sol = {
  name: "transfer_sol",
  description: "Transfer SOL",
  schema: {
    type: "object",
    properties: {
      to: { type: "string" },
      amount: { type: "number" },
      agent_id: { type: "number", description: "Agent ID" }
    },
    required: ["to", "amount", "agent_id"]
  },
  handler: async ({ to, amount, agent_id }, ctx) => {
    riskEngine.validateTransfer(amount);

    const connection = ctx.connection;
    
    const agent = ctx.agents.get(agent_id);
    if (!agent) {
      return {
        success: false,
        error: `Agent ${agent_id} not found`
      };
    }

    const tx = await buildTransferTx(
      connection,
      agent.agentWallet.toBase58(),
      to,
      amount * 1e9
    );

    const txBase64 = tx
      .serialize({ requireAllSignatures: false, verifySignatures: false })
      .toString("base64");

    const signature = await isolatedSign(txBase64);
    return { signature };
  }
};
