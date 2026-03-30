/***
 
***/


import OhlcvProviders from './ohlcv-providers.js'
import { RestClientV5, WebsocketClient } from 'bybit-api'
const API_KEY = 'xxx';
const API_SECRET = '***';
import axios from 'axios'
import { item } from '@unovis/ts/components/bullet-legend/style.js';
import { times } from 'lodash';

class DATA_FEED {
    constructor(containerRef, candlestickChart, candlestickSeries, params) {
   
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
        this.symbol = null;
        this.ohlcvProviders = new OhlcvProviders()
        this.QSignal = params.QSignal;
        this.footprintChart = params.footprintChart;
        this.RETURN_TICK = false;
        this.TICK_GATE_OPENED = false;
        this.orderFlowMap = new Map();
        this.globalDelay = 4000;
    }

    async subscribeFeed() {
        await new Promise(res => setTimeout(res, this.globalDelay+1000 ));
        console.log('subscribing to relatime feed ... ')
        // ohhlcv ticker
        this.QSignal.subscribe(`ohlcv/ticker/${this.symbol}/${this.timeframe}`, (message) => {
            const data = message.data;
            //console.log('ticker', message, data )
            const tick = data.tick; // data?.data[0];
            if (!tick) return;
            if (this.RETURN_TICK && !this.TICK_GATE_OPENED) {
                setTimeout(() => {
                    this.TICK_GATE_OPENED = true;
                }, 300)
            }
            if (this.RETURN_TICK && this.TICK_GATE_OPENED) {
                // Convert milliseconds to seconds for consistency
                const timestamp = tick.start / 1000  // Math.floor(tick.start / 1000); // Math.floor(tick.start / 1000);
                //this.candlestickSeries.update(candle);
                if (tick.confirm) {
                    console.log('closed ➡️')
                    const candle = {
                        timestamp: timestamp,
                        time: timestamp,
                        bid: Number(tick.close), // Use close price for current tick
                        ask: Number(tick.close),
                        open: Number(tick.open),
                        high: Number(tick.high),
                        low: Number(tick.low),
                        close: Number(tick.close),
                        volume: Number(tick.volume)
                    }
                    this.candlestickSeries.update(candle);
                    this.realtimeOhlcv(candle, true);
                } else {
                    tick.time = timestamp;
                    tick.bid = Number(tick.close); // Use close price for current tick
                    tick.ask = Number(tick.close);
                    tick.open = Number(tick.open);
                    tick.close = Number(tick.close);
                    tick.low = Number(tick.low);
                    tick.high = Number(tick.high);
                    // update candles
                    this.candlestickSeries.update(tick);
                    this.realtimeOhlcv(tick, false);
                }
            }
        });
        
        this.QSignal.subscribe(`dom/${this.symbol}`, (message) => {
            //StreamController.enqueue(message.data);
            const data = message.data;
            const dom = data.dom;

            const bids = dom.map((order)=>{
                if( order.side == 'buy' ){
                    return {
                        price: Number( order.price ),
                        size: Number( order.size ),
                        side: 'buy'
                    }
                }
            }).filter( item => item !== undefined );
            const asks = dom.map((order)=>{
                if( order.side == 'sell' ){
                    return {
                        price: Number( order.price ),
                        size: Number( order.size ),
                        side: 'sell'
                    }
                }
            }).filter( item => item !== undefined );
            //console.log('dom data: ', dom, bids, asks)
            this.processDom(
                [
                    ...bids,
                    ...asks
                ]
            ) 
            return;
        });

        this.QSignal.subscribe(`morders/${this.symbol}`, (message) => {
            //StreamController.enqueue(message.data);
            const data = message.data;
            const morders = data.morders; // list of aggressive orders
            for( const trade of morders ){
                const t = {
                    price: Number(trade.price),
                    type: trade.side,
                    side: trade.side,
                    symbol: trade.symbol,
                    size: Number( trade.size ),
                    volume: Number( trade.size ),
                    timestamp: trade.timestamp,
                };
                this.processOrderFlow( t );
            }
        });  
        
    }

    // add candles to the chart
    async addOhlcv(data, params) {
        this.timeframe = params.timeframe;
        this.symbol = params.symbol;
        console.log(data, params)
        try {
            let historical;
            return new Promise(async (resolve) => {
                // this.initOhlcvListener(params.timeframe);
                // subscribe to feed
                this.subscribeFeed();
                // websocket connection delay
                await new Promise(res => setTimeout(res, this.globalDelay));
                // get ohlcv
                
                console.log('resolved socket waiting..', params)
                const topic = `ohlcv/${params.symbol}/${params.timeframe}`;
                this.QSignal.retrieve(topic, {
                    topic: topic,
                    data: {
                        text: 'price ohlcv',
                        params: params
                        // config: JSON.stringify(this.config),
                    },
                }, (data) => {
                    
                    //console.log(data)
                    historical = data.data.ohlcv;
                    console.log('bybit historical: ', historical)
                    this.ohlcv = historical;
                    this.RETURN_TICK = true;
                    resolve(this.ohlcv || [])
                })
            })

        } catch (error) {
            console.log('error:', error)
        }
    }

    processOrderFlow(trade) {
        //console.log('process flow: ',trade )
        const { price, size, side } = trade;
        if ( !this.footprintChart || typeof this.footprintChart.orderflowReady=='undefined' ) return;
        if (this.footprintChart.orderflowReady) {
            this.footprintChart.update(
                false,
                {
                    price: price,
                    size: size,
                    side: side.toLowerCase(),
                    timestamp: null,
                    time: null,
                },
                null,
                'morders'
            )
        }
    }

    processDom( dom ) {
        if ( !this.footprintChart || typeof this.footprintChart.orderflowReady=='undefined' ) return;
        if (this.footprintChart.orderflowReady) {
            for (let i = 0; i < dom.length; i++) {
                const order = dom[i];
                this.footprintChart.update(
                    false,
                    {
                        price: order.price,
                        size: order.size,
                        side: order.side.toLowerCase(),
                        timestamp: null,
                        time: null,
                    },
                    null,
                    'dom'
                )
            }
        }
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
    realtimeOhlcv(tick, confirm) {
        if ( !this.footprintChart || typeof this.footprintChart.orderflowReady=='undefined' ) return;
        if (this.footprintChart.orderflowReady) {
            this.footprintChart.update(
                confirm,
                {
                    bid: null,
                    ask: null
                },
                tick,
                'ohlcv'
            )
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

export default DATA_FEED;