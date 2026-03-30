//const { resolve } = require("url");

// --- web worker entry ---
self.onmessage = function (event) {
  const { topic, data } = event.data;

  switch (topic) {
    case "worker": {
      const storeAction = data.signalType;
      const payload = JSON.parse(data.data);

      switch (storeAction) {
        case "compute":
          computer.init(
            payload.bounds,
            payload.ohlcv,
            payload.symbolChunkSizing
          );
          runComputeLoop();
          break;

        case "compute/params":
          computer.init(
            payload.bounds,
            payload.ohlcv,
            payload.symbolChunkSizing
          );
          break;

        case "morder/add":
          computer.marketOrders.push(payload.order);
          computer.fillLimitOrders(payload.order);
          break;

        case "candle/close":
          computer.resetMarketOrders();
          break;

        case "dom/add":
          computer.limitOrders.push(payload.order);
          break;
      }

      break;
    }
  }
};

let isComputing = false;
let computeIntervalId = null;

function runComputeLoop() {
  if (computeIntervalId) clearInterval(computeIntervalId);
  computeIntervalId = setInterval(async () => {
    if (isComputing) return; // skip overlapping calls
    isComputing = true;
    try {
      console.time("compute()");
      // ⚠️ This is where the compute logic happens
      const result = await computer.compute();
      console.timeEnd("compute()");
      // ⚠️ Optionally buffer or debounce this if needed
      self.postMessage({
        storeTransmission: true,
        topic: "/compute/data",
        text: "order computed",
        data: JSON.stringify({ result }),
      });
    } catch (err) {
      console.error("compute() failed", err);
    } finally {
      isComputing = false;
    }
  }, 350);
}

// --- computer logic ---
class Computer {
  constructor() {
    this.marketOrders = [];
    this.limitOrders = [];
    this.ohlcv = [];
    this.bounds = null;
    this.symbolChunkSizing = 0;
    this.currency = true; // If false, volumes are raw sizes
  }

  init(bounds, ohlcv, symbolChunkSizing) {
    this.bounds = bounds;
    this.ohlcv = ohlcv;
    this.symbolChunkSizing = symbolChunkSizing;
  }

  resetMarketOrders() {
    this.marketOrders.length = 0; // Avoid new array
  }

  async compute() {
    return new Promise(async (resolve) => {
      if (this.limitOrders.length == 0 || this.marketOrders.length == 0)
        resolve();

       const marketRanges = this.buildOrderRanges(this.marketOrders);
      // const limitRanges = this.buildOrderRanges(this.limitOrders);

      const ms = await this.buildDomStack(this.marketOrders);
      const ls = await this.buildDomStack(this.limitOrders);

      const cm = {
        marketOrders: this.marketOrders,
        marketRanges: marketRanges || [],
        limitRanges: [],
        domRanges: {
          markets: ms || [],
          limits: ls || [],
        },
      };

      console.log("compute >", cm);
      //return;

      resolve(cm);
    });
  }

  async buildDomStack(orders) {
    const Ranges = {
      top: [],
      mid: [],
      bottom: [],
    };

    return new Promise(async (resolve) => {
      if (orders.length > 0) {
        console.log(" ranges draw");
        // mid
        Ranges.mid = await this.buildOrderRangesStack(orders, {
          high: this.bounds.mid.high,
          low: this.bounds.mid.low,
        });
        console.log("worker dom ranges", Ranges, 'Ranges.mid.leength ', Ranges.mid.length  );
        const topBound = {
          high: this.bounds.high,
          low: Ranges.mid[Ranges.mid.length - 1].to + this.symbolChunkSizing,
        };
        const bottomBound = {
          high: Ranges.mid[0].from - this.symbolChunkSizing,
          low: this.bounds.low,
        };
        // top
        Ranges.top = await this.buildOrderRangesStack(orders, {
          high: topBound.high,
          low: topBound.low,
        });
        // bottom
        Ranges.bottom = await this.buildOrderRangesStack(orders, {
          high: bottomBound.high,
          low: bottomBound.low,
        });
        console.log('ranges ready ',Ranges)
        resolve(Ranges);
      }
    });
  }

  async xbuildDomStack(type, orders) {
    const domRanges = {
      markets: {
        top: [],
        mid: [],
        bottom: [],
      },
      limits: {
        top: [],
        mid: [],
        bottom: [],
      },
    };

    if (type == "markets" && orders.length > 0) {
      console.log("markets draw");
      // mid
      domRanges.markets.mid = await this.buildOrderRangesStack(orders, {
        high: this.bounds.mid.high,
        low: this.bounds.mid.low,
      });
      console.log("worker dom ranges", domRanges);
      const topBound = {
        high: this.bounds.high,
        low:
          domRanges.markets.mid[domRanges.markets.mid.length - 1].to +
          this.symbolChunkSizing,
      };
      const bottomBound = {
        high: domRanges.markets.mid[0].from - this.symbolChunkSizing,
        low: this.bounds.low,
      };
      // top
      domRanges.markets.top = await this.buildOrderRangesStack(orders, {
        high: topBound.high,
        low: topBound.low,
      });
      // bottom
      domRanges.markets.bottom = await this.buildOrderRangesStack(orders, {
        high: bottomBound.high,
        low: bottomBound.low,
      });
      return domRanges.markets;
    }

    if (type == "limits" && orders.length > 0) {
      console.log("limits draw ", orders);
      return;
      // mid
      domRanges.limits.mid = await this.buildOrderRangesStack(orders, {
        high: this.bounds.mid.high,
        low: this.bounds.mid.low,
      });
      const topBound = {
        high: this.bounds.high,
        low:
          domRanges.limits.mid[domRanges.limits.mid.length - 1].to +
          this.symbolChunkSizing,
      };
      const bottomBound = {
        high: domRanges.limits.mid[0].from - this.symbolChunkSizing,
        low: this.bounds.low,
      };
      // top
      domRanges.limits.top = await this.buildOrderRangesStack(orders, {
        high: topBound.high,
        low: topBound.low,
      });
      // bottom
      domRanges.limits.bottom = await this.buildOrderRangesStack(orders, {
        high: bottomBound.high,
        low: bottomBound.low,
      });
      return domRanges.limits;
    }
  }

  buildOrderRangesStack(orders, bounds) {
    return new Promise((resolve) => {
      const chunkSize = this.symbolChunkSizing;
      const low = bounds.low;
      const high = bounds.high;
      const totalHeight = high - low;
      const chunkCount = Math.floor(totalHeight / chunkSize);

      console.log("chunkCount", chunkCount, "chunkSize", chunkSize);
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
      resolve(ranges);
    });
  }

  buildOrderRanges(orders) {
    const { low, high } = this.bounds;
    const chunkSize = this.symbolChunkSizing;
    const totalHeight = high - low;
    const chunkCount = Math.floor(totalHeight / chunkSize);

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

  fillLimitOrders(marketOrder) {
    const oppositeSide = marketOrder.side === "buy" ? "sell" : "buy";
    let sizeLeft = marketOrder.size;

    const matches = this.limitOrders
      .filter(
        (o) =>
          o.side === oppositeSide &&
          (marketOrder.side === "buy"
            ? o.price <= marketOrder.price
            : o.price >= marketOrder.price)
      )
      .sort((a, b) =>
        marketOrder.side === "buy" ? a.price - b.price : b.price - a.price
      );

    for (let i = 0; i < matches.length && sizeLeft > 0; i++) {
      const limitOrder = matches[i];
      const fillSize = Math.min(sizeLeft, limitOrder.size);

      limitOrder.size -= fillSize;
      sizeLeft -= fillSize;

      if (limitOrder.size <= 0) {
        const index = this.limitOrders.indexOf(limitOrder);
        if (index !== -1) this.limitOrders.splice(index, 1);
      }
    }
  }
}

const computer = new Computer();
