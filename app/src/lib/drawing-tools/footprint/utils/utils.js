class FUtils {
  constructor(container, statsCanvas, statsCtx, stats, marketAnalyzer) {
    this.container = container;
    this.statsCanvas = statsCanvas;
    this.statsCtx = statsCtx;
    this.stats = stats;
    this.marketAnalyzer = marketAnalyzer;
    this.currency = true;
    this.hs = {
      BTC: 100000,
      ETH: 2600,
      SOL: 230,
    };

    this.colors = {
      light: {
        highVColor: `#eb5e28`,
        activeDOM: `rgba(49, 47, 47, 0.8)`,
        activeBookBg: `rgba(49, 47, 47, 0.05)`,
        textPrimary: `rgba(64, 64, 64, 0.7)`, // `rgba(103, 100, 100, 0.5)`,
        textSecondary: `rgba(103, 100, 100, 0.5)`, //rgba(64, 64, 64, 0.9)
        statsBg: "rgba(255, 255, 255, 0.95)",
        statsText: "rgba(0, 0, 0, 0.8)",
        positiveDelta: "rgba(76, 175, 80, 0.9)",
        negativeDelta: "rgba(255, 82, 82, 0.9)",
        domTextPrimary: `rgba(64, 64, 64, 0.9)`,
        domPassiveText: `rgba(103, 100, 100, 0.5)`,
        domTextSecondary: `rgba(64, 64, 64, 0.9)`,
        positionLabels: `rgba(64, 64, 64, 0.9)`,
      },
      dark: {
        highVColor: `#eb5e28`, // `rgba(255, 136, 120, 1)`,
        activeBookBg: `rgba(255, 255, 255, 0.05)`,
        activeDOM: `rgba(2, 1, 1, 1)`,
        //textPrimary: `rgba(210, 215, 210, 0.6)`,
        //textSecondary: `rgba(237, 242, 237, 0.92)`,
        textPrimary: `#e5e5e5`, // `rgba(237, 242, 237, 0.92)`,
        textSecondary: `rgba(210, 215, 210, 0.8)`,
        statsBg: "rgba(30, 30, 30, 0.95)",
        statsText: "rgba(255, 255, 255, 0.8)",
        positiveDelta: "rgba(76, 175, 80, 0.9)",
        negativeDelta: "rgba(255, 82, 82, 0.9)",
        domTextPrimary: `rgba(241, 241, 241,0.9)`,
        domPassiveText: `rgba(210, 215, 210, 0.8)`,
        domTextSecondary: `rgba(64, 64, 64, 0.9)`,
        positionLabels: `rgba(241, 241, 241,0.9)`,
      },
    };
  }

  buildOrderRanges(orders, bounds, symbolChunkSizing) {
    if( orders.length<1){ return ; }
    const { low, high } = bounds;
    const chunkSize = symbolChunkSizing;
    const totalHeight = high - low;
    const chunkCount = Math.ceil(totalHeight / chunkSize);
    if( chunkCount<0 ){ 
      console.log('neg count 🛑')
      return;
    }
    const ranges = new Array(chunkCount);
    for (let i = 0; i < chunkCount; i++) {
      const from = low + i * chunkSize;
      const to = from + chunkSize;
      ranges[i] = { from, to, bid: 0, ask: 0 };
    }

    for (let i = 0; i < orders.length; i++) {
      const order = orders[i];
      const idx = Math.floor((order.price - low) / chunkSize);

      if (idx < 0 || idx >= chunkCount) continue;
      const range = ranges[idx];

      if (order.side === "sell") {
        range.bid += this.currency ? order.size * order.price : order.size;
      } else if (order.side === "buy") {
        range.ask += this.currency ? order.size * order.price : order.size;
      }
    }

    return ranges;
  }

  buildLimitOrderRanges(limits, symbolChunkSizing, low, high) {
    return new Promise((resolve) => {
      // get start and end
      const candlePriceHeight = high - low;
      const chunks = this.getChunks(candlePriceHeight, symbolChunkSizing); // Math.ceil(candlePriceHeight / symbolChunkSizing);
      let ranges = [];
      let chunkStep = symbolChunkSizing;
      let start = 0;
      let stop = 0;
      let currentPC = low;
      for (let ch = 0; ch < chunks; ch++) {
        start = currentPC;
        stop = currentPC + chunkStep;
        currentPC = stop; // move to next chunk
        ranges.push({
          from: start,
          to: stop,
          volume: 0,
          bid: 0,
          ask: 0,
        });
      }
      ranges = [...this.rangeBuilder(chunks, limits, ranges)];
      //console.log('price scale ranges ',ranges)
      resolve(ranges);
    });
  }

  rangeBuilder(chunks, orders, ranges) {
    for (let r = 0; r < chunks; r++) {
      for (let i = 0; i < orders.length; i++) {
        const o = orders[i];
        // if (o.price <= ranges[r].to && o.price >= ranges[r].from) {
        //     if (o.side === 'sell') {
        //         ranges[r].bid = (ranges[r].bid || 0) + o.size;
        //     } else if (o.side === 'buy') {
        //         ranges[r].ask = (ranges[r].ask || 0) + o.size;
        //     }
        // }
        // showing dollar value based on currency true;
        if (o.price <= ranges[r].to && o.price >= ranges[r].from) {
          if (o.side === "sell") {
            ranges[r].bid = this.currency
              ? (ranges[r].bid || 0) + o.size * o.price
              : (ranges[r].bid || 0) + o.size;
            // ranges[r].bid = (ranges[r].bid || 0) + o.size;
          } else if (o.side === "buy") {
            ranges[r].ask = this.currency
              ? (ranges[r].ask || 0) + o.size * o.price
              : (ranges[r].ask || 0) + o.size;
            //ranges[r].ask = (ranges[r].ask || 0) + o.size;
          }
        }
      }
      // if no orders at a range, fill with 0
      if (orders.length == 0) {
        ranges[r].bid = 0;
        ranges[r].ask = 0;
      }
    }
    return ranges;
  }

  buildMarketOrderRanges(ohlcv, symbolChunkSizing) {
    return new Promise((resolve) => {
      const ohlcvRanges = ohlcv.map((c) => {
        // get start and end
        const candlePriceHeight = c.high - c.low;
        const chunks = this.getChunks(candlePriceHeight, symbolChunkSizing); // Math.ceil(candlePriceHeight / symbolChunkSizing);
        let ranges = [];
        let chunkStep = symbolChunkSizing;
        let start = 0;
        let stop = 0;
        let currentPC = c.low;
        for (let ch = 0; ch < chunks; ch++) {
          start = currentPC;
          stop = currentPC + chunkStep;
          currentPC = stop; // move to next chunk
          ranges.push({
            from: start,
            to: stop,
            volume: 0,
            bid: 0,
            ask: 0,
          });
        }
        ranges = [...this.rangeBuilder(chunks, c.orders, ranges)];
        //console.log('candle ranges ',ranges)
        return {
          ...c,
          ranges: ranges,
        };
      });
      resolve(ohlcvRanges);
    });
    //console.log('ohlcv with ranges', ohlcvRanges)
    //return ohlcvRanges;
  }

  getChunks(candlePriceHeight, symbolChunkSizing) {
    return Math.ceil(candlePriceHeight / symbolChunkSizing); //  Math.ceil(cph / scs);
  }

  generateMockOrderBook(midPrice = 102000, levels = 200, step = 5) {
    const bids = [];
    const asks = [];
    for (let i = 0; i < levels; i++) {
      const price = midPrice - i * step;
      const bsize = Math.floor(Math.random() * 1000000); // _000_000
      const asize = Math.floor(Math.random() * 1000000);
      bids.push({ price, size: bsize });
      asks.push({ price, size: asize });
    }
    return { bids, asks };
  }

  formatDelta(vol) {
    const absVol = Math.abs(vol);
    const sign = vol < 0 ? "-" : "";

    if (absVol >= 1e9) {
      return `${sign}${(absVol / 1e9).toFixed(1)}B`;
    } else if (absVol >= 1e6) {
      return `${sign}${(absVol / 1e6).toFixed(1)}M`;
    } else if (absVol >= 1e3) {
      return `${sign}${(absVol / 1e3).toFixed(1)}K`;
    } else {
      return `${sign}${absVol.toFixed(2)}`;
    }
  }

  computeRowHeight(symbol, baseH) {
    if (symbol == "BTC") {
      return baseH;
    }
    // base row height is from btc, to get row height
    // compute from btc and scale
    const btc = 100000;
    const rowH = baseH / (btc / this.hs[symbol]);
    return rowH;
  }

  formatVolume(vol) {
    //return 'm'
    if (vol >= 1e9) {
      return `${(vol / 1e9).toFixed(1)}B`;
    } else if (vol >= 1e6) {
      return `${(vol / 1e6).toFixed(1)}M`;
    } else if (vol >= 1e3) {
      return `${(vol / 1e3).toFixed(1)}K`;
    }
    if (vol <= 0) {
      return vol.toFixed();
    }
    //vol < 1 ? vol.toFixed(2)
    // if( vol >0 && vol <1 ){
    //     return vol.toFixed(2)
    // }
    return (vol = 0 ? 0 : vol.toFixed(2)); //> 0? vol.toFixed(1) : vol.toFixed(0);
  }

  generateMockMarketOrders({
    startPrice = 2000,
    endPrice = 1998,
    numOrders = 50,
    tickSize = 0.25,
    minSize = 1,
    maxSize = 5,
  } = {}) {
    const orders = [];
    const direction = startPrice < endPrice ? 1 : -1;
    const priceLevels = [];
    // Build price ladder
    let p = startPrice;
    while (
      (direction === 1 && p <= endPrice) ||
      (direction === -1 && p >= endPrice)
    ) {
      priceLevels.push(p.toFixed(2));
      p = +(p + tickSize * direction).toFixed(2);
    }
    for (let i = 0; i < numOrders; i++) {
      const price = parseFloat(
        priceLevels[Math.floor(Math.random() * priceLevels.length)]
      );
      const side = Math.random() < 0.5 ? "buy" : "sell"; // 50/50 split
      const size =
        Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;
      orders.push({
        price,
        size: Math.floor(Math.random() * 1100000),
        side,
        timestamp: Date.now() + i * 100, // optional for time simulation
      });
    }

    return orders;
  }

  generateCandlestickData(
    count = 20,
    startTime = Date.now() / 1000,
    interval = 60 *15
  ) {
    const candles = [];
    let basePrice = 103000;

    const candleTypes = [
      { name: "short", body: 5, wick: 10 },
      { name: "medium", body: 20, wick: 30 },
      { name: "long", body: 290, wick: 70 },
    ];

    for (let i = 0; i < count; i++) {
      const time = Math.floor(startTime + i * interval);

      // Randomly choose a candle type and direction
      const type = candleTypes[Math.floor(Math.random() * candleTypes.length)];
      const bullish = Math.random() > 0.5;

      const bodySize = +(Math.random() * type.body).toFixed(1);
      const wickSize = +(Math.random() * type.wick).toFixed(1);

      const open = +(basePrice + (Math.random() - 0.5) * 20).toFixed(1); // slight drift from last close
      const close = bullish
        ? +(open + bodySize).toFixed(1)
        : +(open - bodySize).toFixed(1);

      const high = +(Math.max(open, close) + wickSize).toFixed(1);
      const low = +(Math.min(open, close) - wickSize).toFixed(1);

      const closeRounded = +(
        Math.random() > 0.5 ? close : low + Math.random() * (high - low)
      ).toFixed(1);

      const bid = closeRounded;
      const ask = closeRounded;
      const volume = +(Math.random() * (type.body * 10 + 100)).toFixed(3);

      candles.push({
        time,
        open,
        high,
        low,
        close: closeRounded,
        bid,
        ask,
        volume,
      });

      basePrice = closeRounded; // update base price for next candle
    }

    return candles;
  }

  drawStatsTable(container, statsCanvas, statsCtx, stats, marketAnalyzer) {
    this.container = container;
    this.statsCanvas = statsCanvas;
    this.statsCtx = statsCtx;
    this.stats = stats;
    this.marketAnalyzer = marketAnalyzer;
    const { width, height } = this.container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Scale canvas for retina displays - wider and shorter
    // this.statsCanvas.width = 800 * dpr;
    // this.statsCanvas.height = 180 * dpr;
    // this.statsCanvas.style.width = '800px';
    // this.statsCanvas.style.height = '180px';
    // this.statsCtx.scale(dpr, dpr);

    // // Clear canvas
    // this.statsCtx.clearRect(0, 0, 800, 180);

    // // Draw background with blur effect
    // const theme = this.colors[this.colors.theme];
    // this.statsCtx.fillStyle = theme.statsBg;
    // this.statsCtx.fillRect(0, 0, 800, 180);

    // Scale canvas for retina displays - wider and shorter
    this.statsCanvas.width = 1200 * dpr;
    this.statsCanvas.height = 140 * dpr;
    this.statsCanvas.style.width = "1200px";
    this.statsCanvas.style.height = "140px";
    this.statsCtx.scale(dpr, dpr);

    // Clear canvas
    this.statsCtx.clearRect(0, 0, 1200, 140);

    // Draw background with blur effect
    const theme = this.colors[this.colors.theme];
    this.statsCtx.fillStyle = theme.statsBg;
    this.statsCtx.fillRect(0, 0, 1200, 140);

    // Draw stats in columns
    this.statsCtx.font = "11px Arial";
    this.statsCtx.textAlign = "left";

    // Column 1: Volume Analysis
    this.statsCtx.fillStyle = theme.textSecondary;
    this.statsCtx.fillText("Volume Analysis:", 10, 40);
    this.statsCtx.fillStyle = theme.textPrimary;
    this.statsCtx.fillText(
      `Total: ${this.formatVolume(this.stats.volume)}`,
      10,
      55
    );
    this.statsCtx.fillStyle = theme.positiveDelta;
    this.statsCtx.fillText(
      `Bid: ${this.formatVolume(this.stats.bidVolume)}`,
      10,
      70
    );
    this.statsCtx.fillStyle = theme.negativeDelta;
    this.statsCtx.fillText(
      `Ask: ${this.formatVolume(this.stats.askVolume)}`,
      10,
      85
    );
    this.statsCtx.fillStyle = theme.textPrimary;
    this.statsCtx.fillText(
      `Imbalance: ${(this.stats.metrics.volumeImbalance * 100).toFixed(1)}%`,
      10,
      100
    );

    // Column 2: Delta Analysis
    this.statsCtx.fillStyle = theme.textSecondary;
    this.statsCtx.fillText("Delta Analysis:", 200, 40);
    this.statsCtx.fillStyle =
      this.stats.delta >= 0 ? theme.positiveDelta : theme.negativeDelta;
    this.statsCtx.fillText(
      `Current: ${this.formatVolume(this.stats.delta)}`,
      200,
      55
    );
    this.statsCtx.fillStyle =
      this.stats.cumulativeDelta >= 0
        ? theme.positiveDelta
        : theme.negativeDelta;
    this.statsCtx.fillText(
      `Cumulative: ${this.formatVolume(this.stats.cumulativeDelta)}`,
      200,
      70
    );
    this.statsCtx.fillStyle = theme.textPrimary;
    this.statsCtx.fillText(
      `Bid/Ask Ratio: ${this.stats.metrics.bidAskRatio.toFixed(2)}`,
      200,
      85
    );

    // Column 3: Price Analysis
    this.statsCtx.fillStyle = theme.textSecondary;
    this.statsCtx.fillText("Price Analysis:", 400, 40);
    this.statsCtx.fillStyle = theme.textPrimary;
    this.statsCtx.fillText(
      `Range: ${this.stats.priceRange.min.toFixed(
        2
      )} - ${this.stats.priceRange.max.toFixed(2)}`,
      400,
      55
    );
    this.statsCtx.fillText(
      `Avg Change: ${this.stats.metrics.avgPriceChange.toFixed(2)}`,
      400,
      70
    );
    this.statsCtx.fillText(
      `Volatility: ${this.stats.metrics.priceVolatility.toFixed(2)}`,
      400,
      85
    );

    // Column 4: Market Analysis
    this.statsCtx.fillStyle = theme.textSecondary;
    this.statsCtx.fillText("Market Analysis:", 600, 40);

    // Draw signal
    const signal = this.stats.marketAnalysis.signal;
    const signalColor = signal.includes("BUY")
      ? theme.positiveDelta
      : signal.includes("SELL")
      ? theme.negativeDelta
      : theme.textPrimary;

    this.statsCtx.fillStyle = signalColor;
    this.statsCtx.font = "bold 11px Arial";
    this.statsCtx.fillText(
      `${signal} (${this.stats.marketAnalysis.confidence})`,
      600,
      55
    );

    // Draw suggestion
    this.statsCtx.font = "11px Arial";
    this.statsCtx.fillStyle = theme.textPrimary;
    this.statsCtx.fillText(this.stats.marketAnalysis.suggestion, 600, 70);

    // Signal History (Compact)
    this.statsCtx.fillStyle = theme.textSecondary;
    this.statsCtx.fillText("Recent Signals:", 600, 90);

    const history = this.marketAnalyzer.getSignalHistory();
    history.forEach((signal, index) => {
      if (index < 3) {
        // Show last 3 signals
        const y = 105 + index * 15;
        const time = new Date(signal.timestamp).toLocaleTimeString();
        this.statsCtx.fillStyle = signal.signal.includes("BUY")
          ? theme.positiveDelta
          : signal.signal.includes("SELL")
          ? theme.negativeDelta
          : theme.textPrimary;
        this.statsCtx.fillText(`${time} - ${signal.signal}`, 600, y);
      }
    });

    // Last update time
    this.statsCtx.fillStyle = theme.textSecondary;
    this.statsCtx.font = "10px Arial";
    this.statsCtx.fillText(
      `Updated: ${new Date(this.stats.lastUpdate).toLocaleTimeString()}`,
      10,
      150
    );
  }
}

export const futils = FUtils;
