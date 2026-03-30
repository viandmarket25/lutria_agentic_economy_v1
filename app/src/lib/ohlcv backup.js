/***
    1 3 5 15 30 (min)
    60 120 240 360 720 (min)
    D (day)
    W (week)
    M (month)
    {
        "topic": "kline.5.BTCUSDT",
        "data": [
            {
                "start": 1672324800000,
                "end": 1672325099999,
                "interval": "5",
                "open": "16649.5",
                "close": "16677",
                "high": "16677",
                "low": "16608",
                "volume": "2.081",
                "turnover": "34666.4005",
                "confirm": false,
                "timestamp": 1672324988882
            }
        ],
        "ts": 1672324988882,
        "type": "snapshot"
    }
***/

import { RestClientV5, WebsocketClient } from 'bybit-api'
const API_KEY = 'xxx';
const API_SECRET = '***';
import axios from 'axios'

class Ohlcv {
    constructor(containerRef, candlestickChart, candlestickSeries) {
        this.client = new RestClientV5({
            key: API_KEY,
            secret: API_SECRET,
            testnet: false,
            recv_window: 5000,
            baseUrl: 'bybit.com',
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS"
              }
        });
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
            historical:'BINANCE',
            realtime:'BYBIT'
        }; // BYBIT, BINANCE, MT5 ETC
        this._currentCandle = null;
        this.ohlcv = [];
        this.timeframe = null;
    }

    // add candles to the chart
    async addOhlcv(data, params) {
        this.timeframe = params.timeframe;
        console.log( data, params )
        try{ 
            let historical;
            if( this.using.historical == 'BYBIT' ){
                historical =  await this.getCandles( 
                    params.symbol,
                    params.timeframe,
                    params.days,
                )
                console.log( 'bybit historical: ', historical )
            }
            if( this.using.historical == 'COINGECKO' ){
                historical = await this.geckoData(params.timeframe, params.symbol)
                console.log('coingecko historical:',historical)
            }
            if( this.using.historical == 'BINANCE' ){
                historical = await this.binanceData(params.timeframe, params.symbol)
                console.log('binance historical:',historical)
            }
            const ohlcv = historical;
            this.ohlcv = ohlcv;
            // const ohlcvDates = data;
            // for (let i = 0; i < ohlcvDates.length; i++) {
            //     ohlcv.push({
            //         time: ohlcvDates[i].time,
            //         open: ohlcvDates[i].open,
            //         high: ohlcvDates[i].high,
            //         low: ohlcvDates[i].low,
            //         close: ohlcvDates[i].close,
            //     });
            // }
            //this.candlestickSeries.setData(ohlcv);
            return this.ohlcv;
        }catch(error){
            console.log('error:', error)
        }
    }

    initOhlcvListener(ohlcv, timeframe) {
        this.timeframe = timeframe;
        this.ohlcv = ohlcv;
        
        // Convert timeframe to Bybit format
        const wsTimeframe = this.timeframe.replace('M', '').replace('H', '60').replace('D', '1440');
        this.WS_CLIENT.subscribeV5(`kline.${wsTimeframe}.BTCUSDT`, 'linear');

        this.WS_CLIENT.on('update', (data) => {
            const tick = data?.data[0];
            if (!tick) return;
            
            // Convert milliseconds to seconds for consistency
            const timestamp = Math.floor(tick.start / 1000);
            
            if (tick.confirm) {
                const candle = {
                    time: timestamp,
                    open: Number(tick.open),
                    high: Number(tick.high),
                    low: Number(tick.low),
                    close: Number(tick.close),
                    volume: Number(tick.volume)
                }
                tick.candle = candle;
            } else {
                tick.time = timestamp;
                tick.bid = Number(tick.close); // Use close price for current tick
                tick.ask = Number(tick.close);
            }
            this.realtimeOhlcv(tick);
        });

        this.WS_CLIENT.on('open', ({ wsKey, event }) => {
            console.log('connection open for websocket with ID: ', wsKey);
        });

        this.WS_CLIENT.on('response', (response) => {
            //console.log('response', response);
        });
    }

    // update candles with realtime data
    realtimeOhlcv(tick) {
        if (!tick?.time) return;

        const lastCandle = this.ohlcv[this.ohlcv.length - 1];
        
        // Handle closed candle
        if (tick.candle) {
            const nextCandleTime = this.getNextCandleTime(lastCandle.time, this.timeframe);
            const closedCandle = {
                time: Math.floor(nextCandleTime / 1000),
                open: Number(tick.candle.open),
                high: Number(tick.candle.high),
                low: Number(tick.candle.low),
                close: Number(tick.candle.close),
                volume: Number(tick.candle.volume)
            };
            
            this.ohlcv.push(closedCandle);
            this.candlestickSeries.update(closedCandle);
            
            if (this.volumeSeries) {
                this.volumeSeries.update({
                    time: closedCandle.time,
                    value: closedCandle.volume,
                    color: closedCandle.close > closedCandle.open ? 
                        "rgba(38, 166, 154, 0.1)" : "rgba(239, 83, 80, 0.1)"
                });
            }
            
            this._currentCandle = null;
            return;
        }

        // Handle current candle updates
        const currentTime = this.getCorrectCandleTime(tick.time * 1000, this.timeframe);
        
        if (!this._currentCandle || currentTime !== lastCandle.time) {
            this._currentCandle = {
                time: Math.floor(currentTime / 1000),
                open: lastCandle.close, // Use last candle's close as open
                high: Number(tick.bid),
                low: Number(tick.bid),
                close: Number(tick.bid),
                volume: 0
            };
        } else {
            this._currentCandle.high = Math.max(this._currentCandle.high, Number(tick.bid));
            this._currentCandle.low = Math.min(this._currentCandle.low, Number(tick.bid));
            this._currentCandle.close = Number(tick.bid);
        }

        // Always update the series with current candle state
        const updateData = {
            ...this._currentCandle,
            color: this._currentCandle.close >= this._currentCandle.open ? 
                'rgba(38, 166, 154, 1)' : 'rgba(239, 83, 80, 1)'
        };
        
        this.candlestickSeries.update(updateData);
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

    async getCandles(symbol, interval, days) {
        let tc = this.tcx(days, interval) // (days * 24) * Number(intToMultiplier[interval]);
        let candleChunksIndex = []
        let fullLimit = (tc) - (tc % 1000)
        let fcount = fullLimit / 1000;
        for (let i = 0; i < fcount; i++) {
            candleChunksIndex.push(1000)
        }
        candleChunksIndex.push(tc % 1000)
        // :::::::::::::::::::::::::: now fetch ochlv data
        let candlesEnd = Date.now();
        let candlesInline = []
        for (let i = 0; i < candleChunksIndex.length; i++) {
            const params = {
                category: 'inverse',
                symbol: symbol,
                interval: interval,
                limit: candleChunksIndex[i], // limit
                end: candlesEnd,
            };
            const response = await this.client.getKline(params);
            const candles = response.result.list;
            candles.reverse();
            candlesInline.push(candles)
            // change date of the ending
            candlesEnd = Number(candles[0][0])
        }
        // :::::: add candles together now  
        // ::::: candlesInline contains candles from new to old, we need to change to old to new
        const historical = []
        candlesInline.reverse();
        for (let i = 0; i < candlesInline.length; i++) {
            const batch = candlesInline[i];
            for (let j = 0; j < batch.length; j++) {
                historical.push(batch[j])
            }
        }
        const dhistorical = historical.map((candle) => {
            candle = {
                time: candle[0],
                open: parseFloat(candle[1]),
                high: parseFloat(candle[2]),
                low: parseFloat(candle[3]),
                close: parseFloat(candle[4]),
                bid: parseFloat(candle[4]),
                ask: parseFloat(candle[4]),
                volume: parseFloat(candle[5]),
            }
            return candle;
        })
        return dhistorical;
    }

    // ohlcv using coin gecko
    async geckoData(timeframe, symbol) {
        const geckoTimeframes = {
            'M1': {
                timeframe: '1m'
            },
            'M5':  {
                timeframe: '5m'
            },
            'M15':  {
                timeframe: '15m'
            },
            'M30':  {
                timeframe: '30m'
            },
            'H1': {
                timeframe: '1h'
            },
            'H4':  {
                timeframe: '4h'
            },
            'D1':  {
                timeframe: 'd1'
            }
        }
        timeframe = geckoTimeframes[ timeframe ]['timeframe'];
        console.log('timeframe',timeframe)
        const cacheKey = `${symbol}-${timeframe}`;
        const cached = null //this.getCachedData(cacheKey);
        if (cached && cached.expiry > Date.now()) {
          return cached.data;
        }
        try {
          // Use market_chart endpoint instead of ohlc
          const response = await fetch(
            `https://api.coingecko.com/api/v3/coins/${symbol}/market_chart?vs_currency=usd&days=${timeframe}`
          );
          const data = await response.json();
          console.log('r',data)
          // Extract prices and volumes from response
          const { prices, total_volumes } = data;
          // Create a volume lookup map
          const volumeMap = new Map(total_volumes.map(([time, vol]) => [time, vol]));
          // Format the data with volume
          const formattedData = [];
          for (let i = 0; i < prices.length; i++) {
            const timestamp = prices[i][0];
            const currentPrice = prices[i][1];
            const prevPrice = i > 0 ? prices[i-1][1] : currentPrice;
            formattedData.push({
              time: timestamp / 1000,
              open: prevPrice,
              high: Math.max(prevPrice, currentPrice),
              low: Math.min(prevPrice, currentPrice),
              close: currentPrice,
              volume: volumeMap.get(timestamp) || 0
            });
          }
          //this.cacheData(cacheKey, formattedData);
          return formattedData;
        } catch (error) {
          console.error('Error fetching chart data:', error);
          throw error;
        }
    }

    async binanceData (timeframe, symbol) {
        const binanceTimeframes = {
          'M1': '1m',  // 1-minute candles
          'M5': '5m',  // 5-minute candles
          'M15': '15m', // 15-minute candles
          'H1': '1h',  // 1-hour candles
          'H4': '4h',  // 4-hour candles
          'D1': '1d',  // 1-day candles
        };
      
        if (!binanceTimeframes[timeframe]) {
          throw new Error(`Unsupported timeframe: ${timeframe}. Supported values are M1, M5, M15, H1, H4, D1.`);
        }
      
        const interval = binanceTimeframes[timeframe];
        const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=1000`;
      
        try {
          const response = await fetch(url, {
            method: 'GET',
            headers: {
              'User-Agent': 'Mozilla/5.0', // You can set a user-agent if needed
            }
          });
      
          if (!response.ok) {
            throw new Error(`Error fetching Binance data: ${response.statusText}`);
          }
      
          const data = await response.json();
      
          const formattedData = data.map(candle => ({
            time: candle[0] / 1000,  // Convert timestamp to seconds
            open: parseFloat(candle[1]),
            high: parseFloat(candle[2]),
            low: parseFloat(candle[3]),
            close: parseFloat(candle[4]),
            volume: parseFloat(candle[5]),
          }));
      
          return formattedData;
        } catch (error) {
          console.error('Error fetching Binance kline data:', error);
          throw error;
        }
    };


    getTimeframeMinutes(timeframe){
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

    getCorrectCandleTime(startTime, timeframe) {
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