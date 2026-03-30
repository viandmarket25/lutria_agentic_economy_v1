//const { resolve } = require("url");

import initWasm from "./wasm/pkg/unperp.js";
let WASM_COMPUTER;
async function main() {
  WASM_COMPUTER = await initWasm();
  console.log("wasm", WASM_COMPUTER);

}

main();
const F64_SIZE = 8;
const MAX_F64_CAPACITY = 100_000_000; // 100M f64s = 800MB
let wasmScratchPtr = null;
let wasmScratchCapacity = 0;

// ------------------
function initScratchOnce() {
  if (wasmScratchPtr !== null) return; // already initialized
  WASM_COMPUTER.init_scratch_buffer(MAX_F64_CAPACITY); // 100000
  wasmScratchCapacity = MAX_F64_CAPACITY;
  wasmScratchPtr = WASM_COMPUTER.get_scratch_ptr();

  /*
  wasmScratchCapacity = MAX_F64_CAPACITY;
  wasmScratchPtr = WASM_COMPUTER.alloc_f64(wasmScratchCapacity);
  const totalBytes = wasmScratchCapacity * F64_SIZE;
  const currentBytes = WASM_COMPUTER.memory.buffer.byteLength;

  const growBytes = totalBytes - currentBytes;
  if (growBytes > 0) {
    const growByPages = Math.ceil(growBytes / 65536);
    if (
      growByPages > 0 &&
      Number.isInteger(growByPages) &&
      growByPages < 65536
    ) {
      WASM_COMPUTER.memory.grow(growByPages);
    } else {
      throw new Error(
        "WASM memory grow failed: too large or invalid page count"
      );
    }
  }

  */
}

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
    const totalHeight = high - low;
    const chunkCount = Math.ceil(totalHeight / chunkSize);
    let ranges = new Array(chunkCount);
    // ------------------      wasm, rust entry
    console.log("orders total: ", orders.length);

    function flattenOrders(orders) {
      const flat = new Float64Array(orders.length * 3);
      for (let i = 0; i < orders.length; i++) {
        const o = orders[i];
        flat[i * 3] = o.price;
        flat[i * 3 + 1] = o.size;
        flat[i * 3 + 2] = o.side === "sell" ? 1 : 0;
      }
      console.log('flat',flat, orders )
      return flat;
    }

    function runWasmAggregate(orders, low, high, chunkSize, useCurrency) {
      const flat = flattenOrders(orders);
      initScratchOnce();
      if (flat.length > wasmScratchCapacity) {
        throw new Error(
          `❌ Too many orders. flat.length = ${flat.length} > capacity = ${wasmScratchCapacity}`
        );
      }
      const offsetBytes = wasmScratchPtr * F64_SIZE;
      const wasmMem = new Float64Array(
        WASM_COMPUTER.memory.buffer,
        offsetBytes,
        flat.length
      );
      wasmMem.set(flat);
      console.time("wasm-compute(flat)");
      const result = WASM_COMPUTER.aggregate_orders(
        wasmScratchPtr,
        orders.length,
        low,
        high,
        chunkSize,
        useCurrency
      );
      console.timeEnd("wasm-compute(flat)");
      return result;
    }

    let wasmr = runWasmAggregate(
          orders,
          low,
          high,
          chunkSize,
          this.currency
        )
        
    //console.log("WASM Ranges:", wasmr, Object.keys(wasmr) , Object.entries(wasmr) );
    console.log( Array.isArray(wasmr), wasmr instanceof Array )
    // ranges is now wasm result ✅
  
    // ----------------------------

    
    console.time("js-compute()");
    for (let i = 0; i < chunkCount; i++) {
      const from = low + i * chunkSize;
      const to = from + chunkSize;
      ranges[i] = { from, to, bid: 0, ask: 0 };
    }
    for (let i = 0; i < orders.length; i++) {
      const order = orders[i];
      const idx = Math.ceil((order.price - low) / chunkSize);
      if (idx < 0 || idx >= chunkCount) continue;
      const range = ranges[idx];
      if (order.side === "sell") {
        range.bid += this.currency ? order.size * order.price : order.size;
      } else if (order.side === "buy") {
        range.ask += this.currency ? order.size * order.price : order.size;
      }
    }
    console.timeEnd("js-compute()");
    console.log( 'wasmr ', wasmr)
    ranges = [...wasmr];
    //console.log('js ranges ',ranges)
     console.log( Array.isArray(ranges), ranges instanceof Array )

    // ---------------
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
