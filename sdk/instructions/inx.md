


```js




agentId = Date.now()
console.log(`agent id: ${agentId}`)
const agent = await initializeAgent(
    ctx,
    agentId,
    "cruiser",
    new PublicKey("2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM"),
);
const mcfg = await agentMarketConfig(ctx, 1, agentId);
const market = await initializeMarket(ctx, agentId, 1, mcfg.marketConfig);
const ixs = [
    agent.ix,
    market.ix
];
console.log(ixs)
const tx = await buildExternTransactions(ixs);
console.log(tx);
const sztx = await serializeExternTransaction(ctx.connection, tx, ctx.wallet, );
console.log(`sztx: ${sztx}`)


const protocol = await initializeProtocol(ctx, "Raw Vault Protocol", 1);
console.log(protocol);
const ixs = [];
ixs.push(protocol.ix);
const tx = await buildExternTransactions(ixs);
console.log(tx);
const ex = await execute(ctx.connection, tx, ctx.wallet,[]);
console.log( ex );


const protocolIx = externInstruction(connection, programId, accounts, data);
console.log(protocolIx);

const agent = await initializeAgent(
  ctx,
  Date.now(),
  "cruiser",
  new PublicKey("2ZEXh8VfPS5kspdrM75KLGXoWxqBbLdbuEb62LYe8RhM"),
);
console.log(agent);

const mcfg = await agentMarketConfig(ctx, 1, agentId);
console.log(mcfg);

const market = await initializeMarket(ctx, agentId, 1, mcfg.marketConfig);
console.log(market);

const depositFund = await deposit(ctx, agentId, 0.5);
console.log(depositFund);

const withdrawFund = await withdraw(ctx, agentId, 0.5);
console.log(withdrawFund);

const btx = await buy(ctx, agentId, 1, 0.49, 0, 70, true, 2, 65.56, 73.4);
console.log(btx);

const cbtx = await buyClose(ctx, agentId, 1, 1, 0, 70, false, 2);
console.log(cbtx);



```
