import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";

const PROTOCOL_PROGRAM_ID = '7XUqA9vspnP8873B1fx6oXKpiDXdFvrjoNVPccu7irUa'
const constants = {
    WHIRLPOOL_PROGRAM_ID: new PublicKey("whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc"),
    DRIFT_WSS_MAINNET: "wss://dlob.drift.trade/ws",
    DRIFT_WSS_DEVNET: "wss://master.dlob.drift.trade/ws",
    PROTOCOL_PROGRAM_ID: PROTOCOL_PROGRAM_ID, //46g7k6JMdmSXsz6M619f3er6h4d2zK9DxU2dJtfx868C "8Y2YYYyttVZFkzmbdToinGRqD67vZznMXjorXj4eAMr5",
    TOKEN_PROGRAM_ID: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    SYSTEM_PROGRAM_ID: "11111111111111111111111111111111",
    USDC_MINT: "USDCoctVLVnvTXBEuP9s8hntucdJokbo17RwHuNXemT", // USDCoctVLVnvTXBEuP9s8hntucdJokbo17RwHuNXemT,  4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU , BRjpCHtyQLNCo8gqRUr8jtdAj5AjPYQaoqbvcZiHok1k,
    DEVNET_RPC: "https://devnet.helius-rpc.com/?api-key=c4b926d8-f05d-4ef2-be1e-36d57a9f5639",
    MAINNET_RPC: "https://mainnet.helius-rpc.com/?api-key=c4b926d8-f05d-4ef2-be1e-36d57a9f5639",
    DLMM_PROGRAM_ID: "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo",
    CLMM_PROGRAM_ID: "",
    DRIFT_DEVNET_USDC_MINT: new PublicKey("8zGuJQqwhZafTah7Uc7Z4tXRnguqkn5KLFAP8oV6PHe2"),
    DRIFT_MAINNET_PROGRAM_ID_PK: new PublicKey("dRiftyHA39MWEi3m9aunc5MzRF1JYuBsbn6VPcn33UH"),
    DRIFT_DEVNET_PROGRAM_ID_PK: new PublicKey("dRiftyHA39MWEi3m9aunc5MzRF1JYuBsbn6VPcn33UH"),
    AMM_CONFIG: new PublicKey("CD4aJtX11cqTCAc83nxSPkkh5JW2yjD6uwHeovjqQ1qu"),
    MEMO_PROGRAM_ID_PK: new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"),
    CLMM_PROGRAM_ID_PK: new PublicKey("DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH"),
    CLMM_PROGRAM_ID_MAINNET_PK: new PublicKey("CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK"),
    PROTOCOL_PROGRAM_ID_PK: new PublicKey(PROTOCOL_PROGRAM_ID),
    TOKEN_PROGRAM_ID_PK: new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"),
    TOKEN_PROGRAM_ID_2022_PK: new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"),
    SYSTEM_PROGRAM_ID_PK: new PublicKey("11111111111111111111111111111111"),
    USDC_MINT_PK: new PublicKey("8zGuJQqwhZafTah7Uc7Z4tXRnguqkn5KLFAP8oV6PHe2"),
    DLMM_PROGRAM_ID_PK: new PublicKey("LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo")
};

constants.connection = new Connection(constants.DEVNET_RPC, 'confirmed');
export default constants;