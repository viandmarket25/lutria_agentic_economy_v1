import baseUrl from '../base-url.js';
import chalk from 'chalk';
import memoryMonitor from './libs/memory.monitor.js';
import strategyCodeSchema from '../src/store/schemas/schemas.strategy_code.js';
import AccountStore from '../src/stores/stores.account.js';
import BacktestingStore from '../src/stores/stores.backtesting.js';
import Ohlcv from '../src/utils/ohlcv.js';
const OHLCV = new Ohlcv();
import signals from './libs/handler.js';
import fs from 'fs';
import { publish } from '../src/utils/bull.producer.js';
import { subscribe } from '../src/utils/bull.subscriber.js';
const TERMINAL_CHANNEL='HYPERLIQUID'; // 'HYPERLIQUID' 'ORDERLY_NETWORK'
//import Terminal from '../src/terminal/providers/hyperliquid/index.js';
// import VaultStore from '../src/stores/stores.vault.js';
/*

- add topics and functions
- when message comes process topic

*/
let strategyCode
let config

signals.use('vaults', async (message) => {
    memoryMonitor.getHeapStatistics();
    console.log('Memory b:', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
    //console.time('dbst')
    const userId = null;
    let vaults = await VaultStore.getVaults();
    // getUserVaults( userId );
    console.log('vaults: ',vaults)
    try {
        let payload = JSON.stringify({
            signalType: message.signalType || message.signalType.split('data:').join(''),
            data: {
                vaults: vaults
            }
        });
        await signals.broadcast(message.topic, payload);
    } catch (error) {
        console.log('Error broadcasting strategies:', error);
    }
})   




signals.use('ohlcv', async (message) => {
    //console.log( 'ohlcv --------',ohlcv )
    console.log('bullmq worker message @', message.topic, message )
    const params = message.data.data.params //JSON.parse(message.data.data.params)
    console.log('getting history')
    const ohlcv = await OHLCV.getOhlcvHistory(params)
    console.log('ohlcv --------', ohlcv)
    await signals.broadcast(message.topic, // MONITOR_TOPIC, 
        JSON.stringify({
            signalType: message.signalType || message.signalType.split('data:').join(''),
            data: {
                ohlcv: ohlcv
            }
        })
    );
})

signals.use('strategies', async (message) => {
    memoryMonitor.getHeapStatistics();
    console.log('Memory b:', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
    //console.time('dbst')
    let strategies = await AccountStore.getUserStrategies();
    //console.timeEnd('dbst')
    //fs.writeFileSync('./payloadsr.json',JSON.stringify(strategies))
    console.log('Strategies count:', strategies.length );
    //return 0;
    console.log('Memory :', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
    console.log('Memory aftr map :', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
    try {
        let payload = JSON.stringify({
            signalType: message.signalType || message.signalType.split('data:').join(''),
            data: {
                strategies: strategies
            }
        });
        await signals.broadcast(message.topic, payload);
        // 4.9 mb
        //fs.writeFileSync('./payload.json',payload)
        // Clean up large objects
        strategies = null;
        payload = null;
        // Force garbage collection if available
        if (global.gc) {
            global.gc();
        }
        // Add small delay to allow GC to work
        await new Promise(resolve => setTimeout(resolve, 20));
        console.log('Memory after cleanup:', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
    } catch (error) {
        console.log('Error broadcasting strategies:', error);
    }
})

signals.use('strategies/create', async (message) => {
    if (typeof message.data.data == 'undefined' ) return;
    console.log( 'message', message )
    //const strategies = await AccountStore.getUserStrategies( );
    //console.log(strategies)
    memoryMonitor.getHeapStatistics(); // Monitor memory before processing
    let clientInfo = signals.UWSClients.get(message.topic)
    let clients = await signals.redis.smembers(`channel:${clientInfo.channel}:clients`);
    clients = clients.reverse()
    console.log('Memory before :', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
    console.log('clientInfo >>', clientInfo, clients)
    message.data.data['user_id'] = Number(clientInfo.data.id);
    await AccountStore.createStrategy(message.data.data);
    console.log('Memory :', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');  
    //   const strategy = await AccountStore.getStrategy( );
    let payload = JSON.stringify({
        signalType: message.signalType || message.signalType.split('data:').join(''),
        data: {
            response: {
                message: 'success',
                code: 1,
            }
            // strategy: strategy
        }
    });
    //fs.writeFileSync('./payload.json',payload)
    await signals.broadcast( message.topic, // MONITOR_TOPIC, 
        payload
    );
    console.log('Memory :', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');

})

signals.use('strategies/delete', async (message) => {
    if (typeof message.data.data == 'undefined' ) return;
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    const deleted = await BacktestingStore.deleteStrategy(Number(message.data.data.strategyId));
})

signals.use('strategies/code_history', async (message) => {

})

signals.use('strategies/code_history/delete', async (message) => {
    if (typeof message.data.data == 'undefined' ) return;
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    //const commited = await BacktestingStore.commitCode( codeData );
    const deletedVersion = await BacktestingStore.deleteCodeVersion(Number(message.data.data.versionId));
})

signals.use('strategies/code/save', async (message) => {
    if (typeof message.data.data == 'undefined' ) return;
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    const saved = await BacktestingStore.saveCode(Number(message.data.data.strategyId), message.data.data.code);
})

signals.use('strategies/code_history/commit', async (message) => {
    if (typeof message.data.data == 'undefined' ) return;
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    const codeData = {
        code: message.data.data.code,
        strategy_id: Number(message.data.data.strategyId),
        version_number: 1,
        change_description: message.data.data.changelog,
    }
    const commited = await BacktestingStore.commitCode(codeData);
})

signals.use('backtest/run', async (message) => {
    if (typeof message.data.data == 'undefined' ) return;
    memoryMonitor.getHeapStatistics(); // Monitor memory before processing
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    //const userId = message.data.data.userId
    strategyCode = message.data.data.strategyCode
    config = JSON.parse(message.data.data.config)
    config.startDate = new Date(config.startDate);
    config.endDate = new Date(config.endDate);
    //console.log('config >>', config, strategyCode )
    // :::::::: backtester
    const userId = signals.userIdFromClient(message.topic)
    // runBacktest( message.topic, config, strategyCode ).catch(console.error);
    // :::::::: live market
    //deploy( message.topic, config, strategyCode ).catch(console.error);
    const payload = JSON.stringify(message);
    //fs.writeFileSync('./payload.json',payload)
    signals.publish( payload, 'FOREX_BACKTESTER')
})

signals.use('position-candles', async (message) => {
    console.log('bullmq worker message @', message.topic, message, message.data.data.options)
    const CnclientInfo = signals.UWSClients.get(message.topic); // `message.topic` = clientId
    const CncachedAuth = await getMt5AuthForChannel(CnclientInfo.channel);
    // ::::::::::: retrieve candles data
    const candlesD = await positionCandles(message.topic, CncachedAuth, message.data.data.options);
    //console.log('🙀 candlesD', JSON.parse(candlesD).data )
    signals.broadcast(
        message.topic,
        JSON.stringify(
            {
                signalType: 'position-candles',
                topic: message.topic, data: {
                    candles: JSON.parse(candlesD).data,
                    //userId,
                    //data,
                }
            }
        )
    );
})

signals.use('backtest_status', async (message) => {
    console.log(message)
    // message.topic 
    await signals.broadcast( signals.MONITOR_TOPIC,
        JSON.stringify({
            signalType: 'backtest_status',
            data: message.data
        })
    );
})

signals.use('trade_opened', async (message) => {
    console.log(message)
    // message.topic 
    await signals.broadcast( signals.MONITOR_TOPIC,
        JSON.stringify({
            signalType: 'trade_opened',
            data: message.data
        })
    );
})

signals.use('backtest_complete', async (message) => {
    console.log(message)
    // message.topic 
    await signals.broadcast( signals.MONITOR_TOPIC,
        JSON.stringify({
            signalType: 'backtest_complete',
            data: message.data
        })
    );
})

signals.use('meme-new-tokens', async (message) => {
    //console.log(message)
    // message.topic 
    await signals.broadcast( signals.MONITOR_TOPIC,
        JSON.stringify({
            signalType: 'meme-new-tokens',
            data: message.data
        })
    );
})

signals.use('price_ticks_chart', async (message) => {

})

signals.use('candle-history-request', async (message) => {
    // :::::::::
    console.log('bullmq worker message @', message.topic, message)
    const candles = await candleHistory(message.data.data.symbol, message.data.data.timeframe);
    //await uiticker( message.topic, message.data.data.symbol, message.data.data.timeframe );
    await orderflow(message.topic, message.data.data.symbol, message.data.data.timeframe);
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: 'candle-history',
                data: { candles: candles },
            }
        )
    );
})

signals.use('deploy', async (message) => {
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    strategyCode = message.data.data.strategyCode
    config = JSON.parse(message.data.data.config)
    config.startDate = new Date(config.startDate);
    config.endDate = new Date(config.endDate);
    //console.log('config >>', config, strategyCode )
    // :::::::: backtester
    //runBacktest( message.topic, config, strategyCode ).catch(console.error);
    // :::::::: live market
    deploy(message.topic, config, strategyCode).catch(console.error);
})

signals.use('backtest-run', async (message) => {
    // :::::::::
    console.log('bullmq worker message @', message.topic)
    //console.log(message.data)
    strategyCode = message.data.data.strategyCode
    config = JSON.parse(message.data.data.config)
    config.startDate = new Date(config.startDate);
    config.endDate = new Date(config.endDate);
    //console.log('config >>', config, strategyCode )
    // :::::::: backtester
    runBacktest(message.topic, config, strategyCode).catch(console.error);
    // :::::::: live market
    //deploy( message.topic, config, strategyCode ).catch(console.error);
})

signals.use('ea-signals', async (message) => {
    console.log('bullmq worker message @', message.topic)
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: message.signalType,
                data: message,
            }
        )
    );
})

signals.use('backtest-results', async (message) => {
    console.log('bullmq worker message @', message.topic, message.data.history.length)
    // console.log('backtest results >>', message.data.history)
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: message.signalType,
                data: message,
            }
        )
    );
})

signals.use('price-ticks', async (message) => {
    console.log('bullmq worker message @', message.topic)
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: message.signalType,
                data: message,
            }
        )
    );
})


// ohlcv history
signals.use('ohlcv/:symbol/:timeframe', async (message, params) => {
    //console.log( 'ohlcv --------',ohlcv )
    console.log('bullmq worker message @', message.topic, message )
    //const params = message.data.data.params //JSON.parse(message.data.data.params)
    console.log('getting history')
    publish( JSON.stringify({
        //data:backtest/run
        signalType: message.signalType, // TERMINAL_CHANNEL,
        topic: message.topic,
        data: {
            params: params,
            via: 'ohlcv',
            //logs: JSON.stringify( this.tradeLog ),
        }
    }), TERMINAL_CHANNEL);
})

signals.use('ohlcv/:symbol/:timeframe/:data', async ( message, params) => {
    //console.log('bullmq worker message @', message.topic, message )
    console.log('ohlcv --------', message.data.ohlcv.length )
    await signals.broadcast(message.topic, // MONITOR_TOPIC, 
        JSON.stringify({
            signalType: message.signalType.split('/:data').join(''),
            data: {
                ohlcv: message.data.ohlcv
            }
        })
    );
})

// ohlcv ticker
signals.use('ohlcv/ticker/:symbol/:timeframe', async ( message, params) => {
    console.log('bullmq worker message @', message.topic)
    // await signals.broadcast(message.topic,
    //     JSON.stringify(
    //         {
    //             signalType: message.signalType,
    //             data: message,
    //         }
    //     )
    // );
    //console.log('signal publish')
    publish( JSON.stringify({
        //data:backtest/run
        signalType:  message.signalType, // TERMINAL_CHANNEL,
        topic: message.topic,
        data: {
            params: params,
            via: 'ticks',
            //logs: JSON.stringify( this.tradeLog ),
        }
    }), TERMINAL_CHANNEL);
})

signals.use('ohlcv/ticker/:symbol/:timeframe/:data', async ( message, params) => {
    //console.log('bullmq worker message @', message.topic)
    //console.log('ohlcv signal data')
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: message.signalType.split('/:data').join(''),
                data: message.data,
            }
        )
    );
})

// dom
signals.use('dom/:symbol', async ( message, params) => {
    console.log('bullmq worker message @', message.topic)
    console.log('dom signal data')
    publish( JSON.stringify({
        //data:backtest/run
        signalType:  message.signalType, // TERMINAL_CHANNEL,
        topic: message.topic,
        data: {
            params: params,
            via: 'dom',
            //logs: JSON.stringify( this.tradeLog ),
        }
    }), TERMINAL_CHANNEL);
})

signals.use('dom/:symbol/:data', async ( message, params) => {
    console.log('bullmq worker message @', message.topic)
    //console.log('dom signal data', message.data.dom)
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: message.signalType.split('/:data').join(''),
                data: message.data,
            }
        )
    );

})

// morders
signals.use('morders/:symbol', async ( message, params) => {
    console.log('bullmq worker message @', message.topic)
    console.log('morders signal data')
    publish( JSON.stringify({
        //data:backtest/run
        signalType:  message.signalType, // TERMINAL_CHANNEL,
        topic: message.topic,
        data: {
            params: params,
            via: 'morders',
            //logs: JSON.stringify( this.tradeLog ),
        }
    }), TERMINAL_CHANNEL);

})

signals.use('morders/:symbol/:data', async ( message, params) => {
    console.log('bullmq worker message @', message.topic)
    console.log('morders signal data')
    await signals.broadcast(message.topic,
        JSON.stringify(
            {
                signalType: message.signalType.split('/:data').join(''),
                data: message.data,
            }
        )
    );

})

memoryMonitor.startMonitoring(); // Start periodic monitoring
export default signals;