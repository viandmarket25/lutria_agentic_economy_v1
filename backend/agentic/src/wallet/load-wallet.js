import fs from "fs";
import bs58 from "bs58";
import { Keypair } from "@solana/web3.js";
import { decrypt } from "./keystore.js";
import { resolveAgenticPath } from "../paths.js";

export function loadWallet(password) {
  const walletPath = resolveAgenticPath("wallet.json");
  const file = JSON.parse(fs.readFileSync(walletPath, "utf8"));
  const secret = decrypt(file, password);

  return Keypair.fromSecretKey(bs58.decode(secret));
}
