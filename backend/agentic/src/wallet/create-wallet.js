import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";
import fs from "fs";
import { encrypt } from "./keystore.js";
import { resolveAgenticPath } from "../paths.js";

const password = process.argv[2];
if (!password) {
  console.error("Usage: npm run create-wallet -- <password>");
  process.exit(1);
}

const keypair = Keypair.generate();
const secret = bs58.encode(keypair.secretKey);
const encrypted = encrypt(secret, password);

const walletPath = resolveAgenticPath("wallet.json");
fs.writeFileSync(walletPath, JSON.stringify(encrypted, null, 2));

console.log("Wallet created successfully.");
console.log("Public Key:", keypair.publicKey.toBase58());
