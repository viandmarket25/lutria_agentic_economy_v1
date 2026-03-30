import * as web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { execute, createTransaction } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
// Connection to Solana cluster (using Helius RPC)
const connection = new web3.Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new web3.PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new web3.PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new web3.PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
import MeteoraClient from '../utils/meteora.js';
import * as marketPools from '../utils/z__build.pool.config.js';
import PDAS from '../utils/z__pdas.js';
import ACCOUNTS from '../getters/accounts.js';

export const agentMarketConfig = async(_context, marketId, agentId) => {
    const poolBuilder = new marketPools.POOL_BUILDER(_context.connection, _context.wallet);
    for (let i = 0; i < markets.length; i++) {
        const marketId = i + 1; // Market IDs start from 1
        const market = markets[i];
        let pool, marketConfig;
        if (market.exchange == 'raydium') {
            await poolBuilder.init();
            pool = await poolBuilder.loadRaydiumPoolByMarketId(marketId);
            marketConfig = pool;
        }
        try {
            console.log(`[${i + 1}/${markets.length}] Processing market: ${marketConfig.name}`);
            return {agentId, marketId, marketConfig};
        } catch (error) {
            console.error(`Failed to initialize market ${marketId} (${marketConfig.name}):`, error);
        }
    }
}