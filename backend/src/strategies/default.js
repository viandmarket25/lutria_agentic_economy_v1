import indicators from "./includes/indicators.js";
import market_sessions from "./includes/market.sessions.js";

class DefaultTStrategy {
  constructor(Client, config) {
    // Initialize logs array
    this.logs = [];
    this.CAN_LOG_SIGNALS = true;
    this.CAN_LOG_TRADE = true;
    // Create logger methods
    this.logger = {
      info: (...args) =>
        this.logs.push({
          data: { info: args, type: "info" },
          timestamp: new Date().toISOString(),
        }),
      error: (...args) =>
        this.logs.push({
          data: { error: args, type: "error" },
          timestamp: new Date().toISOString(),
        }),
      warn: (...args) =>
        this.logs.push({
          data: { warn: args, type: "warning" },
          timestamp: new Date().toISOString(),
        }),
    };

    
    this.indicators = indicators;
    this.market_sessions = market_sessions;
    this.SESSION_CONFIGS = {
      'JPY': [['Sydney'], ['Tokyo'], ['London', 'NewYork'], ['NewYork'], ['London', 'Tokyo'],],
      'GOLD': [['NewYork'], ['London'], ['London', 'NewYork'], ['London', 'Tokyo'],],
    }

    /*
            const session_allowed = this.market_sessions.isTradingAllowed({
                        allowedSessions: ["Sydney", "Tokyo", "NewYork"],
                        allowedOverlaps: this.SESSION_CONFIGS.GOLD
                        //   "London", "Sydney", ['Tokyo'],
                        //  ['London', 'Tokyo'],
                        // tradeOnlyStart: "4:00",
                        // tradeOnlyEnd: "23:00"
                  }, price.time);
*/


    this.Client = Client;

    this.state = {
      breakoutRisk: {
        tp: 30.0, // Increased for gold's volatility
        sl: 15.0,
      },
      trendRisk: {
        tp: 30.0,
        sl: 15.0,
      },
      zones: {
        supply: [],
        demand: [],
        liquidity: [],
      },
      signals: [],
      emaPeriods: {
        sm: 7,
        md: 20,
        lg: 200,
      },
      ema: {
        sm: {
          price: 0,
          list: [],
          ema: [],
        },
        md: {
          price: 0,
          list: [],
          ema: [],
        },
        lg: {
          price: 0,
          list: [],
          ema: [],
        },
      },
      trend: {
        direction: "NONE",
        strength: 0,
        lastDirectionChange: null,
        isRanging: false,
        list: [],
      },
      pendingSignals: [],
      trendTrading: {
        enabled: config.trendTradingEnabled || true,
        minTrendStrength: config.minTrendStrength || 0.002,
        consecutiveCandles: config.consecutiveCandles || 3,
        priceAction: {
          candles: [],
          direction: "NONE",
        },
      },
      historicalData: [],
      initialized: false,
      candles: [],
      ohlcv: [],
      checkRange: false,
      lastSignalTime: null,
      SignalDistance: 155,
      minMomentum: 35.00067, // Adjusted for gold
      maxVolatility: 45.019, // Adjusted for gold
    };

    this.config = {
      symbol: "XAUUSD",
      fastMA: 5,
      slowMA: 15,
      rsiPeriod: 14,
      timeframe: "M15",
      minimumVolume: 0.01,
      maxOpenTrades: 3,
      maxDrawdown: 3,
      zoneSettings: {
        supplyZoneDepth: 15, // Pips depth for supply zone
        demandZoneDepth: 15, // Pips depth for demand zone
        zoneLookback: 50, // Number of candles to look back
        liquidityThreshold: 20, // Minimum volume for liquidity zone
      },
      scalePercentage: 10
    };
    this.state.useScaling = true;  // scale positions as account grows
    this.state.account = {

    };
    this.initialized = false;

    this.drawings = {
      points: [], // circle marks
      zones: [], // lines, rectangles
    };
    this.lastVolume = null;
    this.MAX_VOLUME = 1_000_000;
  }

  async initialize() {
    
    try {
      this.initialized = true;
      this.state ? (this.state.initialized = true) : null;
    } catch (error) {
      console.error("Error initializing Simple MA strategy:", error);
      throw error;
    }
  }

  // --- Utility Functions ---
  formatTime(timestamp) {
    return new Date(timestamp).toLocaleString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  println(...argv){
    const prints = argv;
    console.log('prints: ',prints)
    for ( const print of prints  ){
      this.logs.push(print);
    }
  }

  getFriendlyTimeDiff(current, previous) {
    if (!previous) return "First signal";
    const diff = Math.floor((current - previous) / 1000);
    const hours = Math.floor(diff / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    let friendly = "";
    if (hours > 0) friendly += `${hours}h `;
    friendly += `${minutes}m`;
    return friendly;
  }

  checkTimeGap(currentTime) {
    //console.log( 'currentTime, this.state.lastSignalTime -->', currentTime, this.state.lastSignalTime )
    if (!this.state.lastSignalTime) return true;
    const timeDiff = currentTime - this.state.lastSignalTime;
    const minutesPassed = Math.floor(timeDiff / (1000 * 60));
    //console.log('minutes passed -->', minutesPassed )
    return minutesPassed >= this.state.SignalDistance;
  }

  setAccount = (account) => {
    this.state.account = account;
  };

  ScalePosition = (volume) => {
    //const lastVolume = volume;

    //console.log("scaling...☘️");
    // check initial balance
    // check balance
    // scale percentage start based on growth of account
    const growthp =
      (this.state.account.initialBalance * this.config.scalePercentage) / 100;
    let growthLevel =
      (100 * (this.state.account.balance - this.state.account.initialBalance)) /
      this.state.account.initialBalance;
    growthLevel = Math.floor(
      growthLevel / this.config.scalePercentage
    ).toFixed(); // growth level of account
    //console.log("  growthLevel --- ", growthLevel);
    const growth = this.state.account.balance - this.state.account.initialBalance;
    const grown = growth > growthp;
    console.log(" growthp, growth, grown  =====> ", growthp, growth, grown);
    // now we apply scalling
    // try to limit volume of trades to 100k
    if (grown) {
      // multiply by scale position -> scalePercentage
      const volumescaled =
        volume + (volume * (this.config.scalePercentage * growthLevel)) / 100;
      // console.log(
      //   " volume,   volumescaled  ===  ",
      //   volume,
      //   volumescaled,
      //   " scaling by \n ",
      //   this.state.account.balance,
      //   this.state.account.initialBalance,
      //   "growthp ",
      //   growthp
      // );
      volume = volumescaled.toFixed(3);
    }
    // 100000, 3250
    if( volume <= this.MAX_VOLUME){
      //if(this.lastVolume){
        this.lastVolume = volume;
      //}
      return volume;
    }else{
      return this.lastVolume;
    }

  };

  log(level, ...args) {
    const timestamp = new Date().toISOString();

    // Convert args to a serializable format
    const serializedArgs = args.map((arg) => {
      if (typeof arg === "object" && arg !== null) {
        try {
          return JSON.parse(JSON.stringify(arg));
        } catch (e) {
          return String(arg);
        }
      }
      return arg;
    });

    const logEntry = {
      timestamp,
      level,
      message: serializedArgs,
    };

    // Store in logs array
    this.logs.push(logEntry);
  }

  getLogs(level = null) {
    if (level) {
      return this.logs.filter((log) => log.level === level);
    }
    return this.logs;
  }

  addDrawingPoint(time, price) {
    // lol, now points reduced from 190,000 to 400 lol
    let exist = false;
    for (let i = 0; i < this.drawings.points.length; i++) {
      const point = this.drawings.points[i];
      if (point.time == time) {
        exist = true;
      }
    }
    if (!exist) {
      this.drawings.points.push({ time: time, price: price });
    }

  }

  addDrawingZone(fromTime, toTime, fromPrice, toPrice) {
    let exist = false;
    for (let i = 0; i < this.drawings.zones.length; i++) {
      const zone = this.drawings.zones[i];
      if (zone.fromPrice == fromPrice && zone.toPrice == toPrice ) {
        exist = true;
      }
    }

    if (!exist) {
      this.drawings.zones.push({
        fromTime: fromTime, fromPrice: fromPrice,
        toTime: toTime, toPrice: toPrice
      });
    }
  }

}

// strategy only works for [ USDCHFm  , GBPUSDm ]
export { DefaultTStrategy };
export const DefaultTStrategyConfig = {
  symbol: "BTCUSDT",
  timeframe: "M15",
  fastMA: 5,
  slowMA: 15,
  minimumVolume: 23.01,
  trendTradingEnabled: true,
};
