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

import { RestClientV5, WebsocketClient } from 'bybit-api';
const API_KEY = 'xxx';
const API_SECRET = '***';

class OhlcvProviders {
    constructor( ) {
        this.client = new RestClientV5({
            key: API_KEY,
            secret: API_SECRET,
            testnet: false,
        });
        this.WS_CONFIG = {
            key: API_KEY,
            secret: API_SECRET,
            testnet: false,
            market: 'linear'  // Add market type
        };
        this.WS_CLIENT = new WebsocketClient(this.WS_CONFIG);
        this.updateInterval = 20;
        this.using = { 
            historical:'BINANCE',
            realtime:'BYBIT'
        }; // BYBIT, BINANCE, MT5 ETC
        this._currentCandle = null;
        this.ohlcv = [];
        this.timeframe = null;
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

    // ohlcv using bybit * has cors error, intended for backend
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


    // ohlcv using bybit * has cors error, intended for backend
    async bybitData(symbol, interval, days) {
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
                time: Number(candle[0]) /1000,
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

    // ohlcv using binance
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

}

export default OhlcvProviders;