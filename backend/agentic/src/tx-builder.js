
import { SystemProgram, Transaction, PublicKey } from "@solana/web3.js";

export async function buildTransferTx(connection, from, to, lamports) {
  const tx = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: new PublicKey(from),
      toPubkey: new PublicKey(to),
      lamports
    })
  );

  const { blockhash } = await connection.getLatestBlockhash();
  tx.recentBlockhash = blockhash;
  tx.feePayer = new PublicKey(from);

  return tx;
}
