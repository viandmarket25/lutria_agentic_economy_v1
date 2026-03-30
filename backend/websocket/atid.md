

chain agnostic




User DSL
   ↓
AST
   ↓
Agent Decision Engine (off-chain reasoning)
   ↓
Signal Object
   ↓
Risk Engine (drawdown, exposure caps)
   ↓
Transaction Builder
   ↓
Solana Program Interaction




DSL File
   ↓
Parser → AST
   ↓
Strategy Engine (tick loop)
   ↓
Guardrail Validator
   ↓
Signal Object
   ↓
Backtest Executor (simulated fills)
   ↓
Metrics Output



```rs
    STRATEGY "Trump Market Hunter"

    SYMBOL SOLUSD
    TIMEFRAME M15

    INDICATORS
        EMA 50

    RISK
        MIN_VOLUME 0.01
        SCALE_POSITION true
        MAX_OPEN_TRADES 5
        MAX_DRAWDOWN 60%
        STOP_LOSS 0.200
        TAKE_PROFIT 0.800

    SESSION
        ALLOW London, NewYork, Tokyo

    WHEN
        PRICE > EMA(50)
        AND TREND == BULLISH

    THEN
        BUY




strategy      ::= header symbol timeframe indicators risk session when then

header        ::= "STRATEGY" string
symbol        ::= "SYMBOL" identifier
timeframe     ::= "TIMEFRAME" identifier

indicators    ::= "INDICATORS" indicator+
indicator     ::= "EMA" number

risk          ::= "RISK" risk_param+
risk_param    ::= "MIN_VOLUME" number
               | "SCALE_POSITION" boolean
               | "MAX_OPEN_TRADES" number
               | "MAX_DRAWDOWN" percentage
               | "STOP_LOSS" number
               | "TAKE_PROFIT" number

session       ::= "SESSION" "ALLOW" identifier ("," identifier)*

when          ::= "WHEN" condition
condition     ::= expression ("AND" expression)*
expression    ::= operand operator operand

operand       ::= "PRICE"
               | "TREND"
               | indicator_call

indicator_call ::= "EMA(" number ")"

operator      ::= ">" | "<" | "==" 

then          ::= "THEN" action
action        ::= "BUY" | "SELL"




  ```



```js







// solusd 
/************
  trump market hunter btc USD
  developed by: Emetuche winner
*************/

class TStrategy extends DefaultTStrategy {
      constructor(Client, config) {
            super(Client, config);
            this.state['breakoutRisk'] = {
                  tp: 0.800, // 60 works r
                  sl: 0.200
            }
            this.state['SignalDistance'] = 0; // 155;
            this.state['lastSignalTime'] = null;
            this.state.ohlcv = [];
            // just added
            this.config = {
                  symbol: config.symbol || 'SOLUSD',
                  fastMA: config.fastMA || 5,    // Shorter period for faster MA
                  slowMA: config.slowMA || 15,   // Longer period for slower MA
                  rsiPeriod: config.rsiPeriod || 14,
                  timeframe: config.timeframe || 'M15',
                  minimumVolume: config.minimumVolume || 0.01,
                  maxOpenTrades: config.maxOpenTrades || 5,
                  maxDrawdown: config.maxDrawdown || 60, // Default max drawdown is 30%
                  scalePercentage: 10
            };

            this.state.useScaling = true;  // scale positions as account grows
            this.state.account = {

            };

            this.logger.info('strategy started ...☘️ ')
      }

      OnTick = (price) => {
            let signal = null;
            if (!this.state.initialized) return null;
            this.state.ohlcv.push(price);
            // keep maximum 1000 candles
            //    limiting ohlcv length to 1,000  improved 5x,   7secs from 34 secs
            if (this.state.ohlcv.length > 500) {
                  this.logger.info(' > 500 ')
                  this.state.ohlcv = [... this.state.ohlcv.slice(this.state.ohlcv.length - 500, this.state.ohlcv.length)]
            }
            if (!this.checkTimeGap(price.time)) return null;
            //console.log( 'ohlcv: ',this.state.ohlcv )
            let data = [...this.state.ohlcv];
            data = data.map((datum) => {
                  return {
                        ...datum,
                        timestamp: datum.time
                  }
            })
            const ema50 = this.indicators.EMA(data, 50)
            // ---------- signall check
            if (data.length > 20) {
                  const swings = this.indicators.SwingZones(data, 3);
                  const premiums = this.indicators.PremiumZones(data)
                  // ----------- what the hell, i used 0.01 and it shot the win rate higher damn it, with about half trades of. trading without trend confirmation
                  // 0.008 better, better than 0.01, very low drawdown, minimum should be 0.006 tolerance, highest 0.01 
                  const trendLog = this.indicators.classifyTrend(swings, 0.0008);
                  //this.state.trend.direction = ''; // BULLISH, BEARISH, NONE
                  const TRN = trendLog.trend; 
                  if (TRN == 'up') { 
                        this.state.trend.direction = 'BULLISH'; 
                  }
                  if (TRN == 'down') {
                        this.state.trend.direction = 'BEARISH';
                  }
                 // trendLog[trendLog.length - 1].trend;
                  //console.log(trendLog.trend)
                  //console.log( swings );
                  // console.log(premiums);
                  // plot swings
                  for (let sw = 0; sw < swings.bullish.length; sw++) {
                        const swing = swings.bullish[sw];
                       // this.addDrawingPoint(swing.time, swing.price);
                  }
                  
                  
              }
            if( price.close > ema50[ema50.length-1] && this.state.trend.direction=='BULLISH' ){
              
              if (this.config.useSessionFilter) {
                    const sessionOK = this.market_sessions.isTradingAllowed({
                          allowedSessions: ["London", "NewYork", "Tokyo"],
                    }, price.time);

                    if (!sessionOK) return null;
              }

              const vol = !this.state.useScaling ? this.config.minimumVolume : this.ScalePosition(this.config.minimumVolume);

              //console.log(price, this.state.breakoutRisk.sl,this.state.breakoutRisk.tp )

              const signal = {
                    type: 'ORDER_TYPE_BUY',
                    price: price.close,
                    time: price.time,
                    volume: vol,
                    sl: this.calculateStopLoss('BUY', price.ask, '', this.state.breakoutRisk.sl),
                    tp: this.calculateTakeProfit('BUY', price.ask, '', this.state.breakoutRisk.tp),
                    marketSession: this.market_sessions.getSessionName(price.time),
              };

// ======== this ensures that time gap is working
              if (signal  ) {
                  this.state.lastSignalTime = price.time;
                  this.state.signals.push(signal);
              }
              //console.log( signal )
              return signal;
              
            }
   
            return null;
      }

      calculateTakeProfit = (type, price, symbol, pips) => {
            // gold
            const value = Number((pips).toFixed(5));
            const tp = type === 'BUY' ?
                  Number((price + value).toFixed(5)) :
                  Number((price - value).toFixed(5));
            //console.log(tp)
            return tp;
      };

      calculateStopLoss = (type, price, symbol, pips) => {
            // gold
            const value = Number((pips).toFixed(5));
            const sl =
                  type === 'BUY'
                        ? Number((price - value).toFixed(5))
                        : Number((price + value).toFixed(5));
            //console.log(sl)
            return sl;
      };

}


```