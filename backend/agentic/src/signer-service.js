import fs from "fs";
import dotenv from "dotenv";
import { Connection, Transaction, VersionedTransaction } from "@solana/web3.js";
import { loadWallet } from "./wallet/load-wallet.js";
import { resolveAgenticPath } from "./paths.js";

const modePath = resolveAgenticPath("mode.json");
const mode = JSON.parse(fs.readFileSync(modePath, "utf8"));

dotenv.config({
  path: resolveAgenticPath(mode.dev ? ".env.dev" : ".env")
});

const connection = new Connection(process.env.SOLANA_RPC, "confirmed");
const keypair = loadWallet(process.env.WALLET_PASSWORD);

function deserializeTx(txBase64) {
  const buffer = Buffer.from(txBase64, "base64");

  try {
    return { kind: "versioned", tx: VersionedTransaction.deserialize(buffer) };
  } catch (err) {
    return { kind: "legacy", tx: Transaction.from(buffer) };
  }
}

process.on("message", async (msg) => {
  try {
    const txBase64 = msg.txBase64 || msg.txSerialized;
    if (!txBase64) {
      throw new Error("Missing txBase64");
    }

    const parsed = deserializeTx(txBase64);

    if (parsed.kind === "versioned") {
      parsed.tx.sign([keypair]);
    } else {
      parsed.tx.sign(keypair);
    }

    const signature = await connection.sendRawTransaction(
      parsed.tx.serialize()
    );

    process.send({ success: true, signature });
  } catch (err) {
    process.send({ success: false, error: err.message });
  }
});
