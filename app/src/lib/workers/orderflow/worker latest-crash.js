//const { resolve } = require("url");

import initWasm from "./wasm/pkg/unperp.js";
let WASM_COMPUTER;
const F64_SIZE = 8;
const MAX_F64_CAPACITY = 100_000_000; // 100M f64s = 800MB
let wasmScratchPtr = null;
let wasmScratchCapacity = 0;
const main = async () => {
  WASM_COMPUTER = await initWasm();
  console.log("wasm", WASM_COMPUTER);
};
main();
// ------------------ create memory
const initScratchOnce = () => {
  if (wasmScratchPtr !== null) return; // already initialized
  WASM_COMPUTER.init_scratch_buffer(MAX_F64_CAPACITY); // 100000
  wasmScratchCapacity = MAX_F64_CAPACITY;
  wasmScratchPtr = WASM_COMPUTER.get_scratch_ptr();
};

// --- web worker entry ---
self.onmessage = async (event) => {
  const { topic, data } = event.data;
  switch (topic) {
    case "worker": {
      const storeAction = data.signalType;
      const payload = JSON.parse(data.data);
      switch (storeAction) {
        case "compute":
          console.log("loading wasm...");
          //await initWasm();
          console.log("WASM_COMPUTER. ...", WASM_COMPUTER);
          console.log("compute started");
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
const runComputeLoop = () => {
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
};

// --- computer logic ---
class Computer {
  constructor() {
    this.marketOrders = [];
    this.limitOrders = [];
    this.ohlcv = [];
    this.bounds = null;
    this.symbolChunkSizing = 0;
    this.currency = true; // If false, volumes are raw sizes
    this.midBound = {};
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
      if (this.limitOrders.length == 0 || this.marketOrders.length == 0) {
        // resolve();
      }
      //console.log('build market ranges >> ')
      let marketRanges, limitRanges;
      marketRanges = this.buildOrderRanges(this.marketOrders);
      limitRanges = this.buildOrderRanges(this.limitOrders);
      //console.log('build stack >> ')
      // const ms = await this.buildDomStack(this.marketOrders);
      // console.log('build ms stack >> ')
      // const ls = await this.buildDomStack(this.limitOrders);
      // console.log('build ls stack >> ')
      //let ms,ls
      // let ms = await this.buildDomStack(this.marketOrders);
      // let ls = await this.buildDomStack(this.limitOrders);
      //console.log( 'ms.  ls', ms,ls)

      // if( ms && typeof ms.top !=='undefined'){
      //   marketRanges  = [ ...ms.bottom, ...ms.mid, ...ms.top ]
      // }else{
      //   console.log('ms empty')
      // }
      // if( ls && typeof ls.top !=='undefined' ){
      //   limitRanges = [ ...ls.bottom, ...ls.mid, ...ls.top ]
      // }else{
      //   console.log('ls empty')
      // }

      const cm = {
        marketOrders: this.marketOrders,
        marketRanges: marketRanges || [],
        limitRanges: limitRanges || [],
        domRanges: {
          markets: [],
          limits: [],
        },
      };
      //console.log("compute >", cm);
      //return;
      resolve(cm);
    });
  }

  buildOrderRanges(orders) {
    const { low, high } = this.bounds;
    const chunkSize = this.symbolChunkSizing;
    const useCurrency = this.currency;
    const totalHeight = high - low;
    const chunkCount = Math.ceil(totalHeight / chunkSize);
    let ranges = new Array(chunkCount);
    console.log("Total orders:", orders.length);
    // console.log("Price range:", low, "-", high, "Chunk size:", chunkSize);

    // 1. Convert orders to flat array
    const flattenOrders = (orders) => {
      const flat = new Float64Array(orders.length * 3);
      for (let i = 0; i < orders.length; i++) {
        const o = orders[i];
        flat[i * 3] = o.price;
        flat[i * 3 + 1] = o.size;
        // IMPORTANT: Match Rust's expected side values
        // Typically: 1 = bid (buy), 0 = ask (sell)
        flat[i * 3 + 2] = o.side === "sell" ? 1 : 0;
      }
      //console.log("Sample flattened orders:", Array.from(flat.slice(0, 9))); // First 3 orders
      return flat;
    };

    // 2. WASM processing function
    const runWasmAggregate = (orders, low, high, chunkSize, useCurrency) => {
      const flat = flattenOrders(orders);
      // initialize memory
      //initScratchOnce();
      // Initialize scratch buffer (3x size for price+size+side)
      const requiredCapacity = orders.length * 3;
      if (requiredCapacity > wasmScratchCapacity) {
        console.warn(
          `Resizing WASM buffer from ${wasmScratchCapacity} to ${requiredCapacity}`
        );
        WASM_COMPUTER.init_scratch_buffer(requiredCapacity);
      }

      // Copy data to WASM memory
      const wasmMem = new Float64Array(
        WASM_COMPUTER.memory.buffer,
        wasmScratchPtr * F64_SIZE,
        requiredCapacity
      );
      wasmMem.set(flat);
      // Add this after wasmMem.set(flat)
      // console.log(
      //   "WASM memory verification:",
      //   Array.from(wasmMem.subarray(0, 9))
      // ); // First 3 orders

      console.time("WASM Processing");
      const result = WASM_COMPUTER.aggregate_orders(
        wasmScratchPtr, // Pointer to data
        orders.length, // Number of orders (not elements!)
        low,
        high,
        chunkSize,
        useCurrency
      );
      console.timeEnd("WASM Processing");
      return result;
    };

    // 3. Process orders
    try {
      // ranges calculation has been aligned, level is using a floor, containers use ceil ( rust, js) same
      const wasmr = runWasmAggregate(orders, low, high, chunkSize, useCurrency);

      // Convert WASM result to JS array
      ranges = Array.from(wasmr).map((range) => ({
        from: range.from,
        to: range.to,
        bid: range.bid,
        ask: range.ask,
      }));

      // console.log(
      //   "Processed ranges with bids/asks:",
      //   ranges.filter((r) => r.bid > 0 || r.ask > 0)
      // );


      console.log("wasmr \n", wasmr, "ranges js \n", ranges);

      return ranges;
    } catch (error) {
      console.error("WASM Processing Error:", error);
      // Fallback to JS implementation
      //return this.buildOrderRangesJS(orders);
    }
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
