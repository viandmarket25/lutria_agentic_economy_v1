/***
 
***/

import OhlcvProviders from './ohlcv-providers.js'
import { RestClientV5, WebsocketClient } from 'bybit-api'
const API_KEY = 'xxx';
const API_SECRET = '***';
import axios from 'axios'

class Ohlcv {
    constructor(containerRef, candlestickChart, candlestickSeries, params) {
        // this.client = new RestClientV5({
        //     key: API_KEY,
        //     secret: API_SECRET,
        //     testnet: false,
        //     recv_window: 5000,
        //     baseUrl: 'bybit.com',
        //     headers: {
        //         "Access-Control-Allow-Origin": "*",
        //         "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS"
        //     }
        // });
        this.WS_CONFIG = {
            key: API_KEY,
            secret: API_SECRET,
            testnet: false,
        };
        this.WS_CLIENT = new WebsocketClient(this.WS_CONFIG);
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.timeScale = this.candlestickChart.timeScale();
        this.updateInterval = 20;
        this.using = {
            historical: 'BYBIT',
            realtime: 'BYBIT'
        }; // BYBIT, BINANCE, MT5 ETC
        this._currentCandle = null;
        this.ohlcv = [];
        this.timeframe = null;
        this.ohlcvProviders = new OhlcvProviders()
        this.QSignal = params.QSignal;
        this.footprintChart = params.footprintChart;
        this.RETURN_TICK = false;
        this.TICK_GATE_OPENED = false;
        this.orderFlowMap = new Map();
    }

    // add candles to the chart
    async addOhlcv(data, params) {
        this.timeframe = params.timeframe;
        console.log(data, params)
        try {
            let historical;
            return new Promise(async (resolve) => {
                this.initOhlcvListener(params.timeframe);
                if (this.using.historical == 'BYBIT') {
                    await new Promise(res => setTimeout(res, 3000));
                    console.log('resolved socket waiting..', params  )

                    this.QSignal.retrieve('ohlcv', {
                        topic: 'ohlcv',
                        data: {
                            text: 'price ohlcv',
                            params: params
                            // config: JSON.stringify(this.config),
                        },
                    }, (data) => {
                        console.log(data)
                        historical = data.data.ohlcv;
                        console.log('bybit historical: ', historical)
                        this.ohlcv = historical;
                        this.RETURN_TICK = true;
                        resolve(this.ohlcv || [])
                    })
                }
            })

        } catch (error) {
            console.log('error:', error)
        }
    }

    processOrderFlow(trade) {
        //console.log('process flow: ',trade )
        const { price, size, side } = trade;
        if(  this.footprintChart.orderflowReady ){
            this.footprintChart.update( 
                false,
                {
                    price: price,
                    size: size,
                    side: side.toLowerCase(),
                    timestamp: null,
                    time: null,
                } ,
                null,
                'morders'
            )
        }
    }
    processDom( dom ){
        if(  this.footprintChart.orderflowReady ){
            //console.log('dom',dom)
            // send limits
            for( let i = 0; i< dom.length; i++ ){
                const order = dom[i];
                this.footprintChart.update( 
                    false,
                    {
                        price: order.price,
                        size: order.size,
                        side: order.side.toLowerCase(),
                        timestamp: null,
                        time: null,
                    } ,
                    null,
                    'dom'
                )
            }
        }
    }
    initOhlcvListener(timeframe) {
        this.timeframe = timeframe;
        // Convert timeframe to Bybit format
        const wsTimeframe = this.timeframe.replace('M', '').replace('H', '60').replace('D', '1440');
        this.WS_CLIENT.subscribeV5(`kline.${wsTimeframe}.BTCUSDT`, 'linear');
        this.WS_CLIENT.subscribeV5('publicTrade.BTCUSDT', 'linear');
        this.WS_CLIENT.subscribeV5('orderbook.50.BTCUSDT', 'linear');
        this.WS_CLIENT.on('update', (data) => {
            // Handle orderbook updates
            if (data?.topic === 'orderbook.50.BTCUSDT') {
                const b = data.data?.b || [];
                const a = data.data?.a || [];
                //console.log('data.data', data.data )
                const bids = b.map((order)=>{
                    return {
                        price: Number(order[0]),
                        size: Number(order[1]),
                        side: 'buy'
                    }
                })
                const asks = a.map((order)=>{
                    return {
                        price: Number(order[0]),
                        size: Number(order[1]),
                        side: 'sell'
                    }
                })
                /*
                this.orderBook.bids = b.map(([price, size]) => ({ price: Number(price), size: Number(size), side: 'buy' }));
                this.orderBook.asks = a.map(([price, size]) => ({ price: Number(price), size: Number(size), side: 'sell' }));
                //
                */  
                this.processDom(
                    [
                        ...bids,
                        ...asks
                    ]
                ) 

                return;
            }
            if (data?.topic?.startsWith('publicTrade')) {
                const trade = data.data[0];
                //trades.forEach(trade => {
                    const tradeInfo = {
                        price: Number(trade.p),
                        type: trade.S,
                        side: trade.S,
                        symbol: trade.s,
                        size: Number(trade.v),
                        volume: Number(trade.v),
                        timestamp:trade.T,
                    };
                    //console.log( 'tradeInfo,', tradeInfo )
                    this.processOrderFlow(tradeInfo);
                //});
            }

            const tick = data?.data[0];
            if (!tick) return;
            if( this.RETURN_TICK && !this.TICK_GATE_OPENED ){
                setTimeout( ()=>{
                    this.TICK_GATE_OPENED = true;
                }, 1000)
            }
            if( this.RETURN_TICK && this.TICK_GATE_OPENED ){   
                // Convert milliseconds to seconds for consistency
                const timestamp = tick.start / 1000  // Math.floor(tick.start / 1000); // Math.floor(tick.start / 1000);
                if (tick.confirm) {
                    console.log('closed ➡️')
                    const candle = {
                        time: timestamp,
                        open: Number(tick.open),
                        high: Number(tick.high),
                        low: Number(tick.low),
                        close: Number(tick.close),
                        volume: Number(tick.volume)
                    }
                    tick['candle'] = candle;
                    tick['time'] = timestamp;

                } else {
                    tick.time = timestamp;
                    tick.bid = Number(tick.close); // Use close price for current tick
                    tick.ask = Number(tick.close);
                    tick.open = Number(tick.open);
                    tick.close = Number(tick.close);
                    tick.low = Number(tick.low);
                    tick.high = Number(tick.high);
                }
                //console.log('tick: ', tick)
                this.realtimeOhlcv(tick );
            }
        });
        this.WS_CLIENT.on('open', ({ wsKey, event }) => {
            console.log('connection open for websocket with ID: ', wsKey);
        });
        this.WS_CLIENT.on('response', (response) => {
            //console.log('response', response);
        });
    }

    formatCandle(time, tick) {
        return {
            time: typeof time === 'object' ? Math.floor(new Date(time).getTime() / 1000) : Number(time), // enforce numeric second timestamp
            open: Number(tick.open),
            high: Number(tick.high),
            low: Number(tick.low),
            close: Number(tick.close),
            volume: Number(tick.volume || 0)
        };
    }

    // update candles with realtime data
    realtimeOhlcv(tick) {
        if (!tick?.time) return;
        let candle = tick;

        //console.log( 'tick >', tick, tick.candle )
        //console.log('candle: ', candle)
        if( tick.candle ){
            // candle closed
            candle = tick.candle;
            this.ohlcv.push(candle);
            this.candlestickSeries.update(candle);
            // update footprint ohlcv
            console.log('closed ☘️', tick.candle, tick.confirm )
            if( this.footprintChart.orderflowReady ){
                this.footprintChart.update( 
                    true,
                    {
                        bid: null,
                        ask: null
                    },
                    candle,
                    'ohlcv'
                )
            }

        }else{
            this.candlestickSeries.update(candle);
            // update footprint ohlcv
            if(  this.footprintChart.orderflowReady ){
                this.footprintChart.update( 
                    false,
                    {
                        bid: null,
                        ask: null
                    },
                    candle,
                    'ohlcv'
                )
            }
        }
    }

    tcx(days, interval) {
        if (Number(interval) && (Number(interval) < 721)) { // interval is number
            const exp = days * (60 * 24) / (Number(interval))
            return exp.toFixed();
        }
        if (interval == 'D') {
            const exp = days * (60 * 24) / (24 * 60)
            return exp.toFixed();
        }
        if (interval == 'M') {
            const exp = days * (60 * 24) / (60)
            return exp.toFixed();
        }
        if (interval == 'W') {
            const exp = days * (60 * 24) / ((24 * 7) * 60)
            return exp.toFixed();
        }
    }

    getTimeframeMinutes(timeframe) {
        const timeframes = {
            'M1': 1,
            'M5': 5,
            'M15': 15,
            'M30': 30,
            'H1': 60,
            'H4': 240,
            'D1': 1440
        };
        return timeframes[timeframe] || 15;
    }

    getCurrentCandleTime(startTime, timeframe) {
        const date = new Date(startTime);
        const minutes = date.getMinutes();
        const timeframeMinutes = this.getTimeframeMinutes(timeframe);
        // Round down to nearest timeframe interval
        const periodMinutes = Math.floor(minutes / timeframeMinutes) * timeframeMinutes;
        date.setMinutes(periodMinutes, 0, 0);
        return date.getTime();
    }

    getNextCandleTime(lastCandleTime, timeframe) {
        const timeframeMinutes = this.getTimeframeMinutes(timeframe);
        // Add timeframe minutes to last candle time to get next candle time
        return lastCandleTime + (timeframeMinutes * 60 * 1000);
    }

}

export default Ohlcv;