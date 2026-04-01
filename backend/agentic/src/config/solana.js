import { Connection, PublicKey } from "@solana/web3.js";

const RPC_URL =
  process.env.SOLANA_RPC_URL ||
  process.env.DEVNET_RPC_URL ||
  process.env.DEVNET_RPC ||
  "https://api.devnet.solana.com";

export const connection = new Connection(RPC_URL, "confirmed");

export const TOKEN_PROGRAM_ID =
  process.env.TOKEN_PROGRAM_ID || "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";

export const USDC_MINT =
  process.env.USDC_MINT || "USDCoctVLVnvTXBEuP9s8hntucdJokbo17RwHuNXemT";

export const TOKEN_PROGRAM_ID_PK = new PublicKey(TOKEN_PROGRAM_ID);
export const USDC_MINT_PK = new PublicKey(USDC_MINT);
