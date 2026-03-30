class Stack {
  async buildDomStack(orders) {
    const Ranges = {
      top: [],
      mid: [],
      bottom: [],
    };
    return new Promise(async (resolve) => {
      if (orders.length > 1) {
        // console.log(" ranges draw");
        // mid
        Ranges.mid = await this.buildOrderRangesStack(orders, {
          high: this.bounds.mid.high,
          low: this.bounds.mid.low,
        });
        // console.log(
        //   "worker dom ranges",
        //   Ranges,
        //   "Ranges.mid.length ",
        //   Ranges.mid.length
        // );
        let topBound, bottomBound;
        if (typeof Ranges.mid.length !== "undefined") {
          if (Ranges.mid.length > 0) {
            topBound = {
              high: this.bounds.high,
              low:
                Ranges.mid[Ranges.mid.length - 1].to + this.symbolChunkSizing,
            };
            bottomBound = {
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
            //console.log("ranges ready ", Ranges);
            resolve(Ranges);
          }
        }
        resolve();
        console.log("Ranges.mid.length", Ranges.mid.length);
      }
      resolve();
    });
  }

  buildOrderRangesStack(orders, bounds) {
    if (orders.length < 1) {
      return;
    }
    return new Promise((resolve) => {
      const chunkSize = this.symbolChunkSizing;
      const low = bounds.low;
      const high = bounds.high;
      const totalHeight = high - low;
      const chunkCount = Math.floor(totalHeight / chunkSize);
      console.log(
        "chunkCount",
        chunkCount,
        "chunkSize",
        chunkSize,
        "bounds >",
        bounds
      );
      // check if chunkCount is usefull, else keep using old midBound
      if (chunkCount > 0) {
        // this.midBound = bounds;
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
      resolve(ranges);
    });
  }
}
