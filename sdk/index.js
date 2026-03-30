
import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import bs58 from 'bs58';
import chalk from 'chalk';
import ora from 'ora';
import ENQ from 'enquirer'
const { prompt, Confirm } = ENQ;
import BN from 'bn.js';
import wallet from '../wallets/dev.wallet.js';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from '@solana/spl-token';
import CONSTANTS from './constants.js';
import { writer } from './utils/__writer.js';
import { reader } from './utils/__reader.js';
import { execute, serializeExternTransaction, buildExternTransactions, externInstruction,  } from './utils/execute.transaction.js';
import * as UTILS from './utils/utils.js';
import { markets } from './utils/markets.js';
import * as marketPools from './utils/z__build.pool.config.js';
import PDAS from './utils/z__pdas.js';
import ACCOUNTS from './getters/accounts.js';
import RECORDS from './getters/records.js';
import {
    safeBigNumberToString,
    safeBigNumberToNumber,
    toMicroUsdc,
    fromMicroUsdc,
    toPriceX64,
    fromPriceX64
} from "./utils/utils.js";
import { agentMarketConfig } from './scripts/market.configs.js';
import { _retrieveRaydiumAccounts } from './utils/raydium.accounts.js';

import { initializeProtocol } from './instructions/initialize.protocol.js';
import { initializeAgent } from './instructions/initialize.agent.js';
import { initializeMarket } from './instructions/initialize.market.js';
import { deposit } from './instructions/deposit.js';
import { withdraw } from './instructions/withdraw.js';
import { buy } from './instructions/buy.js'
import { buyClose } from './instructions/buy.close.js'
import LookupTables from './utils/lookup.tables.js';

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
        //this.pxm = new PerpsManager(this.connection, this.wallet);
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
        const ctx = {
            connection: this.connection,
            wallet: this.walletKeypair,
            _accounts: this.accounts,
            pdas: this.pdas,
            _records: this.records,
        };

        let agentId = 10011;


        console.log( await this.accounts.getPositions(agentId) )
        console.log( await this.accounts.getTrades(agentId) )


        
        // const btx = await buy(ctx, agentId, 1, 0.49, 0, 70, true, 2, 65.56, 73.4);
        // console.log(btx);
        // const ixs = [
        //     btx.ix
        // ];
        // console.log(ixs)
        // //const tx = await buildExternTransactions(ixs);
        // const lookupTables = new LookupTables(connection, ctx.wallet);
        // const signature = await lookupTables.executeTransactionWithALT(PROTOCOL_PROGRAM_ID, btx.accounts, btx.data, 20);
        // console.log(signature);
        
        


        // close position
        // const btx = await buyClose(ctx, agentId, 1, 1, 0, 70, false, 2);
        // console.log(btx);
        // const ixs = [
        //     btx.ix
        // ];
        // console.log(ixs)
        // //const tx = await buildExternTransactions(ixs);
        // const lookupTables = new LookupTables(connection, ctx.wallet);
        // const signature = await lookupTables.executeTransactionWithALT(PROTOCOL_PROGRAM_ID, btx.accounts, btx.data, 20);
        // console.log(signature);





        // const signature = await execute(ctx.connection, tx, ctx.wallet,[]);
        // console.log( signature );




        // const ex = await execute(ctx.connection, tx, ctx.wallet,[]);
        // console.log(`signature: ${ex}`);
        

        // agentId = 1772787700612
      
        


    }


}

const workflow = new Workflow(connection, wallet)
export { Workflow };