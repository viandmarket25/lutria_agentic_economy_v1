
self.onmessage = async function (event) {
    const { topic, data, text } = event.data;
    switch (topic) {
        case 'worker':
            const storeAction = data.signalType;
            let computeIntervalId = null;
            //await saveCodeToIndexedDB(data.data.code)
            if (storeAction == 'compute') {
                // compute limit, market orders.... send result
                const computeData = JSON.parse(data.data)
                //console.log('compute data', computeData)
                computer.init(computeData.bounds, computeData.ohlcv, computeData.symbolChunkSizing)
                if (computeIntervalId) clearInterval(computeIntervalId);
                computeIntervalId = setInterval(async () => {
                    //console.time('cm')
                    const result = await computer.compute();
                    //console.timeEnd('cm')
                    self.postMessage({
                        storeTransmission: true,
                        topic: '/compute/data',
                        text: 'order computed',
                        data: JSON.stringify({
                            result: result,
                        })
                    })
                }, 100);

                setInterval(()=>{

                    console.log( 
                performance.memory?.usedJSHeapSize / 1024 / 1024 )
                },5000)

            }
            if (storeAction == 'compute/params') {
                // compute limit, market orders.... send result
                const computeData = JSON.parse(data.data)
                //console.log('compute data update', computeData)
                computer.init(computeData.bounds, computeData.ohlcv, computeData.symbolChunkSizing)
            }
            if (storeAction == 'morder/add') {
                // add market order     
                const computeData = JSON.parse(data.data);
                const order = computeData.order;
                computer.marketOrders.push(order);
                computer.fillLimitOrders(order); // ← Fill limit orders
            }
            if (storeAction == 'candle/close') {
                // clear market orders , set ohlcv   
                const computeData = JSON.parse(data.data)
                computer.resetMarketOrders();
            }
            if (storeAction == 'dom/add') {
                // add limit order     
                const computeData = JSON.parse(data.data)
                computer.limitOrders.push(computeData.order)
            }
            if (storeAction == 'morders') {
                //await saveCodeToIndexedDB(data.data.code)
                //marketOrders.push(data.data.order);
            }
            break;
    }
};

class Computer {
    constructor() {
        this.marketOrders = [];
        this.limitOrders = [];
        this.ohlcv = []
        this.bounds = null;
        this.symbolChunkSizing = 0;
        this.currency = true;
    }

    init(bounds, ohlcv, symbolChunkSizing) {
        this.ohlcv = ohlcv;
        this.bounds = bounds;
        this.symbolChunkSizing = symbolChunkSizing;
    }

    resetMarketOrders() {
        this.marketOrders = [];
    }

    async compute() {
        return new Promise(async (resolve) => {
            const marketRanges = await this.buildOrderRanges(this.marketOrders, this.symbolChunkSizing)
            // compute imit orders
            const limitRanges = await this.buildOrderRanges(this.limitOrders, this.symbolChunkSizing)
            // send to ui thread
            //console.log('ranges ', marketRanges, limitRanges)
            resolve({
                marketOrders: this.marketOrders,
                marketRanges: marketRanges,
                limitRanges: limitRanges,
            })
        })
    }

    rangeBuilder(chunks, orders, ranges) {
        for (let r = 0; r < chunks; r++) {
            for (let i = 0; i < orders.length; i++) {
                const o = orders[i];
                if (o.price <= ranges[r].to && o.price >= ranges[r].from) {
                    if (o.side === 'sell') {
                        ranges[r].bid = this.currency? (( ranges[r].bid  || 0) + ( o.size * o.price ) ) : (ranges[r].bid || 0) + o.size;
                        // ranges[r].bid = (ranges[r].bid || 0) + o.size;
                    } else if (o.side === 'buy') {
                        ranges[r].ask = this.currency? (( ranges[r].ask || 0) + ( o.size * o.price )  )  : (ranges[r].ask || 0) + o.size;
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

    getChunks(candlePriceHeight, symbolChunkSizing) {
        return Math.ceil(candlePriceHeight / symbolChunkSizing); //  Math.ceil(cph / scs); 
    }

    async buildOrderRanges(orders, symbolChunkSizing) {
        const limits = orders;
        const low = this.bounds.low;
        const high = this.bounds.high;
        return new Promise((resolve) => {
            // get start and end
            const candlePriceHeight = high - low;
            const chunks = this.getChunks(candlePriceHeight, symbolChunkSizing);  // Math.ceil(candlePriceHeight / symbolChunkSizing);
            let ranges = []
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
        })
    }

    fillLimitOrders(marketOrder) {
        let sizeToFill = marketOrder.size;
        const oppositeSide = marketOrder.side === 'buy' ? 'sell' : 'buy';
        // Filter matching limit orders
        let matchingOrders = this.limitOrders
            .filter(o => o.side === oppositeSide)
            .filter(o => {
                if (marketOrder.side === 'buy') return o.price <= marketOrder.price;
                else return o.price >= marketOrder.price;
            })
            .sort((a, b) => {
                // For buy market orders, sort asks lowest first (best price)
                // For sell market orders, sort bids highest first
                return marketOrder.side === 'buy' ? a.price - b.price : b.price - a.price;
            });
        for (let i = 0; i < matchingOrders.length && sizeToFill > 0; i++) {
            const limitOrder = matchingOrders[i];
            const fillSize = Math.min(sizeToFill, limitOrder.size);
            limitOrder.size -= fillSize;
            sizeToFill -= fillSize;
            // Remove fully filled orders
            if (limitOrder.size <= 0) {
                const index = this.limitOrders.indexOf(limitOrder);
                if (index !== -1) {
                    this.limitOrders.splice(index, 1);
                }
            }
        }
    }


}

const computer = new Computer();

