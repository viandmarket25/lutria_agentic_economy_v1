import OhlcvProviders from './ohlcv-providers.js';
/***
 
***/
import { RestClientV5, WebsocketClient } from 'bybit-api';
const API_KEY = 'xxx';
const API_SECRET = '***';

class Ohlcv {
    constructor() {
        this.client = new RestClientV5({
            key: API_KEY,
            secret: API_SECRET,
            testnet: false,
            recv_window: 5000,
            //baseUrl: 'bybit.com',
            // headers: {
            //     "Access-Control-Allow-Origin": "*",
            //     "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS"
            // }
        });
        this.WS_CONFIG = {
            key: API_KEY,
            secret: API_SECRET,
            testnet: false,
            market: 'linear'  // Add this line to specify the market type
        };
        this.WS_CLIENT = new WebsocketClient(this.WS_CONFIG);
        this.updateInterval = 20;
        this.using = {
            historical: 'BYBIT',
            realtime: 'BYBIT'
        }; // BYBIT, BINANCE, MT5 ETC
        this._currentCandle = null;
        this.ohlcv = [];
        this.timeframe = null;
        this.ohlcvProviders = new OhlcvProviders()
    }

    async getOhlcvHistory(params) {
        this.timeframe = params.timeframe;
        console.log(params)
        try {
            let historical;
            if (this.using.historical == 'BYBIT') {
                historical = await this.ohlcvProviders.bybitData(
                    params.symbol,
                    params.timeframe,
                    params.days,
                )
                console.log('bybit historical: ', historical)
            }
            if (this.using.historical == 'COINGECKO') {
                historical = await this.ohlcvProviders.geckoData(params.timeframe, params.symbol)
                console.log('coingecko historical:', historical)
            }
            if (this.using.historical == 'BINANCE') {
                historical = await this.ohlcvProviders.binanceData(params.timeframe, params.symbol)
                console.log('binance historical:', historical)
            }
            const ohlcv = historical;
            this.ohlcv = ohlcv;
            return this.ohlcv;
        } catch (error) {
            console.log('error:', error)
        }

    }

    

}

export default Ohlcv;