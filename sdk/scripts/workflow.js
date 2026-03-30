import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import bs58 from 'bs58';
import chalk from 'chalk';
import ora from 'ora';
import ENQ from 'enquirer'
const { prompt, Confirm } = ENQ;
import BN from 'bn.js';
import wallet from '../../wallets/dev.wallet.js';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from '../utils/__writer.js';
import { reader } from '../utils/__reader.js';
import { execute } from '../utils/execute.transaction.js';
import * as UTILS from '../utils/utils.js';
import { markets } from '../utils/markets.js';
// import MarketInitializer from '../scripts/initialize.markets.js';
import * as marketPools from '../utils/z__build.pool.config.js';
import PDAS from '../utils/z__pdas.js';
import ACCOUNTS from '../getters/accounts.js';
import RECORDS from '../getters/records.js';


import { PerpsManager } from './perps.js';
// import { Initializer } from './initialize.agent.js';
// import { deposit } from './deposit.js';
// import { withdraw } from './withdraw.js';
// import { initializeProtocol } from './initialize.protocol.js';

import { initializeProtocol } from '../instructions/initialize.protocol.js';
import { initializeAgent } from '../instructions/initialize.agent.js';
import { initializeMarket } from '../instructions/initialize.market.js';
import { deposit } from '../instructions/deposit.js';
import { withdraw } from '../instructions/withdraw.js';





import {
    safeBigNumberToString,
    safeBigNumberToNumber,
    toMicroUsdc,
    fromMicroUsdc,
    toPriceX64,
    fromPriceX64
} from "../utils/utils.js";

const connection = new Connection(CONSTANTS.DEVNET_RPC, "confirmed");
const PROTOCOL_PROGRAM_ID = new PublicKey(CONSTANTS.PROTOCOL_PROGRAM_ID);
const TOKEN_PUBKEY = new PublicKey(CONSTANTS.TOKEN_PROGRAM_ID);
const SYSTEM_PUBKEY = new PublicKey(CONSTANTS.SYSTEM_PROGRAM_ID);
const USDC_MINT = new PublicKey(CONSTANTS.USDC_MINT);

class Workflow {
    constructor(connection, wallet) {
        this.connection = connection;
        this.wallet = wallet;
        this.walletKeypair = Keypair.fromSecretKey(bs58.decode(wallet.private));
        this.pdas = new PDAS(this.connection, this.wallet);
        this.poolBuilder = new marketPools.POOL_BUILDER(this.connection, this.wallet);
        this.accounts = new ACCOUNTS(this.connection, this.wallet);
        this.records = new RECORDS(this.connection, this.wallet);
        this.pxm = new PerpsManager(this.connection, this.wallet);
        this.marketPrices = {};
        this.VINDEX = 0;

        // Don't auto-run - let the agentic manager control execution
        // this.run();

        //console.log(UTILS.uniqueNameGen())
        //this.stream();
        //this.readCoinPrice();
        //this.readVaultPnl();

        //walletPositions(this.poolBuilder, this.walletKeypair);
        // let p = [244, 5, 139, 80, 173, 37, 111, 112, 235, 20, 205, 214, 238, 49, 241, 40, 101, 156, 37, 83, 69, 40, 254, 232, 239, 172, 211, 187, 45, 246, 114, 154]
        // console.log(new PublicKey(p).toBase58());


        this.listAgents();

    }

    async listAgents() {



        /*

                    //console.log(accounts);
            if(_context.serializedTx){ 
                return serializeExternTx(_context.connection, PROTOCOL_PROGRAM_ID, accounts, data, _context.wallet );
            }
            // return
            const transaction = await createTransaction(PROTOCOL_PROGRAM_ID, accounts, data);
            const tx = await execute(_context.connection, transaction, _context.wallet, []);
            return { protocolPDA, signature: tx };



             if(_context.serializedTx){ 
                return serializeExternTx(_context.connection, PROTOCOL_PROGRAM_ID, accounts, data, _context.wallet );
            }
            const transaction = await createTransaction(PROTOCOL_PROGRAM_ID, accounts, data);
            const tx = await execute(_context.connection, transaction, _context.wallet, []);
            resolve({ agentPda, agentAtaPda, signature: tx });

*/



        await this.poolBuilder.init();
        const ctx = {
            connection: this.connection,
            wallet: this.walletKeypair,
            _accounts: this.accounts,
            pdas: this.pdas,
            _records: this.records,
            driftClient: this.poolBuilder.driftClient
        };

        ctx['serializedTx'] = true;
        // const initp = await initializeProtocol(ctx, 'lutria_v1', 1);
        // console.log(initp)








        // const agents = await this.accounts.getAgents()
        // console.log(agents)
        // for (const a of agents) {
        //     console.log(await this.accounts.getAgentMarkets(new PublicKey(a.agentPda)))
        // }
    }

    async run() {

        this.BUY_CONFIG = {
            marketId: 1,
            amountIn: 1.2,
            minAmountOut: 0.002,
            swapx: true,
            entryPriceX64: 9,
            exitPriceX64: 9,
            exchange: 2, // meteora 1, raydium 2
        };

        //const v = await this.accounts.getVaultInfo( 1764640095639, this.walletKeypair.publicKey );
        //const z = await this.accounts.getVaultAndUserInfo(1764713224132, this.walletKeypair.publicKey, this.walletKeypair.publicKey);
        //const u = await this.accounts.getUserInfo( 1764713224132, this.walletKeypair.publicKey, this.walletKeypair.publicKey)
        //console.log(z,);
        await this.poolBuilder.init();
        const ctx = {
            connection: this.connection,
            wallet: this.walletKeypair,
            _accounts: this.accounts,
            pdas: this.pdas,
            _records: this.records,
        };







        const protocolV1 = await this.accounts.getProtocol(1);
        if (protocolV1.error) {
            // if protocol not initialized
            const protocolInitialized = await initializeProtocol(ctx, 'lutria_v1', 1);
            console.log(protocolInitialized);
        }
        console.log('<< protocol >>', protocolV1);
        // const initializer = new Initializer(this.connection, this.wallet);
        // const initialized = await initializer.initializeAgent(Date.now(),'4scan hunter456'); // init with agent id 1
        // console.log(initialized);
        // return 
        const agents = await this.accounts.getAgents()
        for (const a of agents) {
            //console.log( await this.accounts.getAgentMarkets(new PublicKey(a.agentPda) ))
        }
        const agent = agents[agents.length - 1];
        console.log(`<< Agent funds >> ${agent.totalAssets}`)
        //  const dtx = await deposit(ctx, agent.agentId, 0.5 );
        //  console.log( dtx );
        //  const wtx = await withdraw(ctx, agent.agentId, 2 );
        //console.log('<< agents >>', agents);
        //  console.log( wtx );
        // const positions = await this.records.getPositions(agent.agentId);
        // console.log('<< positions >>', positions);
        // const trades = await this.records.getTrades(agent.agentId);
        // console.log('<< trades >>', trades);

        //console.log( await this.accounts.getAgentMarkets(new PublicKey(agent.agentPda) ))
        //  const btx = await this.pxm.buy( ctx, agent.agentId, 1, 0.49, 0, 70, true, 2, 65.56, 73.4 );
        //  console.log(btx)
        // const cbtx = await this.pxm.buyClose( ctx, agent.agentId, 1, 1,  0, 70, false, 2 )
        // console.log(cbtx)

        const orders = await this.records.getOrders(agent.agentId);
        console.log('<< orders >>', orders);
        // const accounts = await connection.getProgramAccounts(CONSTANTS.PROTOCOL_PROGRAM_ID_PK);
        // const filtered = [];
        // for (const _account of accounts) {
        //     if (_account.account.data.length == 222 ) {
        //         console.log( _account )
        //     }
        // }

        return

    }

    // Protocol-specific trading methods using ALTs
    async buy(ctx, agentId, marketId, amountIn, minAmountOut, entryPriceX64, swapYtoX, exchange, stopLossPriceX64 = 0, takeProfitPriceX64 = 0) {
        try {
            // Import the buy function from instructions
            const { buy } = await import('../instructions/buy.js');
            
            // Execute the protocol's buy function with ALTs
            const result = await buy(ctx, agentId, marketId, amountIn, minAmountOut, entryPriceX64, swapYtoX, exchange, stopLossPriceX64, takeProfitPriceX64);
            
            return result;
        } catch (error) {
            console.error('Error in workflow buy:', error);
            throw error;
        }
    }

    async buyClose(ctx, agentId, marketId, positionId, minAmountOut, currentPriceX64, swapYtoX = false, exchange) {
        try {
            // Import the buyClose function from instructions
            const { buyClose } = await import('../instructions/buy.close.js');
            
            // Execute the protocol's buyClose function with ALTs
            const result = await buyClose(ctx, agentId, marketId, positionId, minAmountOut, currentPriceX64, swapYtoX, exchange);
            
            return result;
        } catch (error) {
            console.error('Error in workflow buyClose:', error);
            throw error;
        }
    }
}

const workflow = new Workflow(connection, wallet)
export { Workflow };