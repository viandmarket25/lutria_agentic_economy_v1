import { DateTime } from 'luxon';
import { futils } from './utils/utils'
import { marketSessions } from './utils/market.sessions';
import { TradePositionManager } from './trade-position-manager.js';

export class FootprintChart {
    constructor(container, chart, candlestickSeries, options = {}) {
        this.container = container;
        this.chart = chart;
        this.candlestickSeries = candlestickSeries;
        this.theme = options.theme || 'dark';
        this.footprintSeries = null;
        this.ohlcv = [];
        this.lastScaleTime = 0;
        this.scaleThrottle = 16; // ~60fps
        this.canvas = this.createCanvas();
        this.ctx = this.canvas.getContext('2d');
        //this.mockData = this.generateMockFootprintData();
        this.utils = new futils(this.container, this.statsCtx, this.statsCanvas, this.stats)
        this.symbol = 'BTCUSDT';
        // this.miniCandleShiftX = 39; //36
        // this.miniCandleShiftBGX = 37;
        // this.footprintWidth = 162;
        // this.footprintBgWidth = 146;
        this.miniCandleShiftX = 49; //36
        this.miniCandleShiftBGX = 47;
        this.footprintWidth = 112; 102
        this.footprintBgWidth = 90;
        this.miniCandleShiftY = 0;
        //this.theme= options.theme;
        this.marketOrders = new Map(); // { candleTime: [ { price, size, side } ] }
        this.chunkSize = 50; // $5 chunks for footprint
        this.setScaling();
        this.renderRequested = false;
        this.wickTop = 22;
        this.orderflowReady = false;
        this.symbolChunkSizing = 14;
        //this.miniCandleTop = 22;
        this.bindEvents();
        this.orderbook = this.utils.generateMockOrderBook(103200, 40, 50);

        this.newsItems = [];
        this.newsHitboxes = [];
        this.hoveredNews = null;
        this.footprintCutoff = 60;
        this.dpr = 0;

        // Interactive trade positions for drawRRRBoxWithPanels
        this.tradePositions = [];
        this.draggedElement = null;
        this.isDragging = false;
        this.dragStartY = 0;
        this.dragStartPrice = 0;
        this.positionContainer = null;

        this.positionManager = new TradePositionManager(container, chart, candlestickSeries, this.theme);
        this.positionManager.setRedrawCallback(() => this.render());
    }

    createCanvas() {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';
        this.container.appendChild(canvas);
        return canvas;
    }

    setupCanvas() {
        const { width, height } = this.container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        this.dpr = dpr;
        // Reset the context transform before setting up
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        // Scale canvas for retina displays
        this.canvas.width = width * dpr;
        this.canvas.height = height * dpr;
        this.canvas.style.width = `${width}px`;
        this.canvas.style.height = `${height}px`;
        // Apply device pixel ratio scaling
        this.ctx.scale(dpr, dpr);
    }

    resizeCanvasToDisplaySize(canvas) {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        // Set canvas width/height to match screen pixels
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        return ctx;
    }

    hideOriginalCandles() {
        this.candlestickSeries.applyOptions({
            upColor: 'rgba(0,0,0,0)',
            downColor: 'rgba(0,0,0,0)',
            wickUpColor: 'rgba(0,0,0,0)',
            wickDownColor: 'rgba(0,0,0,0)',
            borderVisible: false
        });
    }

    createFootprint(candles) {
        //const ohlcv = this.ohlcv.slice( this.ohlcv.length-this.footprintCutoff, this.ohlcv.length )
        this.ohlcv = candles.slice(candles.length - this.footprintCutoff, candles.length)
        const numRows = 1000;
        this.ohlcv = this.ohlcv.map((c) => {
            // const asks = new Array(numRows).fill(0).map(() => Math.floor(Math.random() * 30100000));
            // const bids = new Array(numRows).fill(0).map(() => Math.floor(Math.random() * 100000));     
            return {
                ...c,
                asks: [],
                bids: [],
                orders: this.utils.generateMockMarketOrders({
                    startPrice: c.low,
                    endPrice: c.high,
                    numOrders: 40,
                    tickSize: 0.25,
                    minSize: 1,
                    maxSize: 4
                })
            }
        })
        console.log('orders side', this.ohlcv)
        this.ohlcv = this.ohlcv.map((c) => {
            // get start and end
            // const bullish = c.
            const candlePriceHeight = c.high - c.low;
            const chunks = Math.ceil(candlePriceHeight / this.symbolChunkSizing);
            const ranges = []
            let chunkStep = this.symbolChunkSizing;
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
            for (let r = 0; r < chunks; r++) {
                for (let i = 0; i < c.orders.length; i++) {
                    const o = c.orders[i];
                    //const range = ranges[r];
                    if (o.price <= ranges[r].to && o.price >= ranges[r].from) {
                        if (o.side === 'sell') {
                            ranges[r].bid = (ranges[r].bid || 0) + o.size;
                        } else if (o.side === 'buy') {
                            ranges[r].ask = (ranges[r].ask || 0) + o.size;
                        }
                    }
                }
            }
            return {
                ...c,
                ranges: ranges,
            }
        })

        this.orderflowReady = true;
        console.log(' ohlcv == ', this.ohlcv)
        this.setupCanvas();
        this.hideOriginalCandles();
        //this.populateMarketOrders()
        this.render()

    }

    setScaling() {
        // i think i need to find bottom price and top price and set margins based on that
        console.log(' ohlcv ', this.ohlcv)
        this.chart.timeScale().applyOptions({
            // learning to find best scaling 70 good
            barSpacing: (this.footprintWidth), // default is 6–8; higher = wider candles
            //  minBarSpacing: this.footprintWidth,
        });
    }

    disableChartScaling() {
        // Disable scaling but keep scrolling
        this.chart.applyOptions({
            handleScale: false,
            handleScroll: true,
            mouseWheel: {
                enabled: true,
                zoom: false
            }
        });
    }

    timeToX(time) {
        const logical = this.chart.timeScale().timeToCoordinate(time);
        return logical;
    }

    priceToY(price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    };

    // Assumes you already have access to:
    // this.ctx, this.chart, this.utils, this.theme, this.candlestickSeries

    drawBarContainers() {
        const { width, height } = this.canvas;
        //  const { width, height } = this.container.getBoundingClientRect();
        // Draw only visible candles
        const ohlcvLength = this.ohlcv.length;
        for (let i = 0; i < ohlcvLength; i++) {
            const candle = this.ohlcv[i];
            const x = this.timeToX(parseInt(candle.time));
            if (x === null || x === undefined) continue;
            // Only draw if within canvas bounds (with some margin)
            // if (x - this.miniCandleShiftX + 4 < 0 || x - this.miniCandleShiftX - 4 > width) continue;
            this.drawBarContainer(this.ctx, x, candle);
            if (ohlcvLength - 1 == i) {
                //const x = this.chart.timeScale().timeToCoordinate(this.activeCandle.time);
                if (x) {
                    const bgActiveCandle = this.utils.colors[this.theme].activeBookBg;
                    this.ctx.fillStyle = bgActiveCandle;
                    // this.footprintBgWidth
                    this.ctx.fillRect(x - 30, 0, 50, height);
                }
            }
        }
    }

    drawCandleFootprint(x, candle, params) {
        const { candleWidth, wickTop, wickHeight } = params;
        const ctx = this.ctx;
        const textColor = this.utils.colors[this.theme].textSecondary;
        const colPadding = 2;
        const colWidth = (candleWidth - colPadding) / 2;
        const numRows = candle.ranges.length;
        const rowHeight = wickHeight / numRows;
        const ranges = [...candle.ranges].reverse();

        let volumesLeft = [], volumesRight = [], totalVolume = 0, deltaVolume = 0, weightedPrice = 0;
        for (let j = 0; j < ranges.length; j++) {
            const order = ranges[j];
            volumesLeft.push(order.bid ?? 0);
            volumesRight.push(order.ask ?? 0);
        }
        volumesLeft = volumesLeft.reverse();
        volumesRight = volumesRight.reverse();
        const totalVolumes = volumesLeft.map((bid, i) => bid + (volumesRight[i] ?? 0));
        const maxVolume = Math.max(...totalVolumes, 1);
        const pocIndex = totalVolumes.indexOf(Math.max(...totalVolumes));
        ctx.font = "9px monospace";
        ctx.textBaseline = "middle";

        for (let i = 0; i < numRows; i++) {
            const rowTop = wickTop + (numRows - 1 - i) * rowHeight;
            const innerTop = rowTop + 0.5;
            const innerHeight = rowHeight - 0.6;
            const bidVol = volumesLeft[i] ?? 0;
            const askVol = volumesRight[i] ?? 0;
            const levelVol = bidVol + askVol;
            const bidWidthRatio = Math.min(1, bidVol / maxVolume);
            const askWidthRatio = Math.min(1, askVol / maxVolume);
            const bidBarWidth = colWidth * bidWidthRatio;
            const askBarWidth = colWidth * askWidthRatio;
            // VWAP calc
            const midPrice = candle.low + (numRows - 1 - i) * (candle.high - candle.low) / numRows;
            weightedPrice += midPrice * levelVol;
            totalVolume += levelVol;
            deltaVolume += bidVol - askVol;
            // Draw bars
            ctx.fillStyle = 'rgba(87, 204, 153, 0.5)';
            ctx.fillRect(x - candleWidth / 2 + colWidth - bidBarWidth, innerTop, bidBarWidth, innerHeight);
            ctx.fillStyle = 'rgba(230, 57, 70, 0.5)';
            ctx.fillRect(x - candleWidth / 2 + colWidth + colPadding, innerTop, askBarWidth, innerHeight);

            // Determine if this row is an imbalance row (diagonal comparison)
            let isImbalance = false;
            if (i > 0 && i < numRows) {
                const aboveBid = volumesLeft[i - 1] ?? 0;
                const belowAsk = volumesRight[i + 1] ?? 0;
                const askImbalance = askVol / (aboveBid + 1) > 2.5;
                const bidImbalance = bidVol / (belowAsk + 1) > 2.5;
                isImbalance = askImbalance || bidImbalance;
            }
            const imbalanceColor = '#AEB8FE'; // '#cc66ff'
            // Text colors
            const askTextColor = isImbalance ? imbalanceColor : textColor;
            const bidTextColor = isImbalance ? imbalanceColor : textColor;
            // Draw text
            ctx.fillStyle = bidTextColor;
            ctx.textAlign = "right";
            ctx.fillText(this.utils.formatVolume(bidVol), x - candleWidth / 2 + colWidth - 2, rowTop + rowHeight / 2);
            ctx.fillStyle = askTextColor;
            ctx.textAlign = "right";
            ctx.fillText(this.utils.formatVolume(askVol), x - candleWidth / 2 + colWidth * 2 + colPadding - 2, rowTop + rowHeight / 2);
            // Highlight POC
            if (i === pocIndex) {
                ctx.fillStyle = 'rgba(128, 128, 128, 0.1)';
                ctx.fillRect(x - candleWidth / 2, rowTop, candleWidth, rowHeight);
            }
        }

        const vwap = totalVolume > 0 ? weightedPrice / totalVolume : 0;
        const vwapY = this.priceToY(vwap);
        if (vwapY) {
            ctx.strokeStyle = 'rgba(255, 255, 0, 0.6)';
            ctx.beginPath();
            ctx.moveTo(x - candleWidth / 2, vwapY);
            ctx.lineTo(x + candleWidth / 2, vwapY);
            ctx.stroke();
        }
        // ➕ Total volume and delta
        const total = totalVolumes.reduce((sum, v) => sum + v, 0);
        const delta = volumesRight.reduce((a, v, i) => a + v - volumesLeft[i], 0);
        const labelY = wickTop + wickHeight + 10;
        const deltaColor = delta >= 0 ? '#1cb454' : '#e11d48';
        ctx.font = "10px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillStyle = '#999';
        ctx.fillText(`Σ ${this.utils.formatVolume(total)}`, x, labelY);
        ctx.fillStyle = deltaColor;
        ctx.fillText(`Δ ${this.utils.formatVolume(delta)}`, x, labelY + 14);

    }

    drawBarContainer(ctx, x, candle) {
        const candleWidth = this.footprintBgWidth;
        const y_high = this.candlestickSeries.priceToCoordinate(candle.high);
        const y_low = this.candlestickSeries.priceToCoordinate(candle.low);
        if (y_high == null || y_low == null) return;
        const wickTop = y_high + this.wickTop;
        const wickHeight = y_low - y_high;
        // 
        this.drawCandleFootprint(x, candle, {
            candleWidth: candleWidth,
            wickTop,
            wickHeight,
        })

    }

    drawMiniCandle(ctx, x, candle) {
        const candleWidth = 2;
        const y_open = this.candlestickSeries.priceToCoordinate(candle.open);
        const y_close = this.candlestickSeries.priceToCoordinate(candle.close);
        const y_high = this.candlestickSeries.priceToCoordinate(candle.high);
        const y_low = this.candlestickSeries.priceToCoordinate(candle.low);
        if (!y_open || !y_close || !y_high || !y_low) return;
        const shiftY = this.wickTop; // push down by 4 pixels
        const isGreen = candle.close >= candle.open;
        // Wick
        ctx.beginPath();
        ctx.strokeStyle = isGreen ? '#1cb454' : 'rgba(255, 82, 82, 1)';
        ctx.lineWidth = 0.5;
        ctx.moveTo(x - this.miniCandleShiftX, y_high + shiftY);
        ctx.lineTo(x - this.miniCandleShiftX, y_low + shiftY);
        ctx.stroke();
        // Body
        ctx.fillStyle = isGreen ? '#1cb454' : '#e11d48';
        const bodyTop = Math.min(y_open, y_close) + shiftY;
        const bodyHeight = Math.abs(y_close - y_open);
        ctx.fillRect(x - this.miniCandleShiftX - candleWidth, bodyTop, candleWidth * 2.2, bodyHeight);
    }

    drawFakeCandles() {
        const { width } = this.canvas;
        // Draw only visible candles
        //const ohlcv = this.ohlcv.slice( this.ohlcv.length-this.footprintCutoff, this.ohlcv.length )
        for (let i = 0; i < this.ohlcv.length; i++) {
            const candle = this.ohlcv[i];
            // fake orders
            const x = this.timeToX(parseInt(candle.time));
            if (x === null || x === undefined) continue;
            // Only draw if within canvas bounds (with some margin)
            if (x - this.miniCandleShiftX + 4 < 0 || x - this.miniCandleShiftX - 4 > width) continue;
            this.drawMiniCandle(this.ctx, x, candle);
        }
        //this.ctx = this.resizeCanvasToDisplaySize(this.canvas);
        //console.log('this.ohlcv orders', this.ohlcv)
    }

    // g
    gdrawStackedOrderBook(orderbook, marketOrders = [], chunkSize = this.symbolChunkSizing) {
        const ctx = this.ctx;
        const canvas = this.canvas;
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width / dpr;
        const height = canvas.height / dpr;
        const barMaxW = 60;
        const gap = 1.2; // margin between bid and ask
        const centerX = width - 142; // center point of the stack
        const rowH = 14;
        const startY = 20;

        console.log('dom', orderbook)
        ctx.font = "9px monospace";
        ctx.textBaseline = "middle";
        const bidColor = 'rgba(58,134,255,0.4)';
        const askColor = 'rgba(251,86,7,0.6)';
        const textColor = '#ffffff';

        const chunksMap = {};
        for (let { price, size } of orderbook.bids) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].bid += size;
        }
        for (let { price, size } of orderbook.asks) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].ask += size;
        }

        const levels = Object.keys(chunksMap).map(Number).sort((a, b) => b - a);
        if (!levels.length) return;

        const maxVol = Math.max(...levels.map(lvl => Math.max(chunksMap[lvl].bid, chunksMap[lvl].ask)), 1);

        levels.forEach((lvl, i) => {
            const { bid, ask } = chunksMap[lvl];
            const y = startY + i * rowH;

            const bidW = Math.max((bid / maxVol) * barMaxW, bid > 0 ? 2 : 0);
            const askW = Math.max((ask / maxVol) * barMaxW, ask > 0 ? 2 : 0);

            // BID bar - left of center
            if (bidW > 0) {
                ctx.fillStyle = bidColor;
                ctx.fillRect(centerX - bidW - gap, y, bidW, rowH - 1);

                // Bid volume text (right-aligned inside bar)
                ctx.fillStyle = textColor;
                ctx.textAlign = 'right';
                ctx.fillText(` ${this.utils.formatVolume(bid)} `, centerX - gap - 2, y + rowH / 2);
            }

            // ASK bar - right of center
            if (askW > 0) {
                ctx.fillStyle = askColor;
                ctx.fillRect(centerX + gap, y, askW, rowH - 1);

                // Ask volume text (left-aligned inside bar)
                ctx.fillStyle = textColor;
                ctx.textAlign = 'left';
                ctx.fillText(this.utils.formatVolume(ask), centerX + gap + 2, y + rowH / 2);
            }
        });
    }


    sdrawStackedOrderBook(orderbook, marketOrders = [], chunkSize = this.symbolChunkSizing) {
        const ctx = this.ctx;
        const canvas = this.canvas;
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width / dpr;
        const rowH = 14;
        const startY = 20;
        const colGap = 4;

        // Define column widths
        const colWide = 90; // Bid/Ask columns
        const colNarrow = Math.floor(colWide * 0.4); // Sell/Buy columns

        // Compute full width of the block
        const totalBlockWidth = colWide + colGap + colNarrow + colGap + colNarrow + colGap + colWide;
        const rightEdge = width - 90;
        const startX = rightEdge - totalBlockWidth;

        // Set up styles
        ctx.font = "9px monospace";
        ctx.textBaseline = "middle";

        const bidColor = 'rgba(58,134,255,0.4)';
        const askColor = 'rgba(251,86,7,0.6)';
        const sellColor = 'rgba(255,0,0,0.7)';
        const buyColor = 'rgba(0,255,0,0.4)';
        const textColor = '#ffffff';

        // Aggregate passive order book
        const chunksMap = {};
        for (let { price, size } of orderbook.bids) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].bid += size;
        }
        for (let { price, size } of orderbook.asks) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].ask += size;
        }

        const levels = Object.keys(chunksMap).map(Number).sort((a, b) => b - a);
        if (!levels.length) return;

        const maxVol = Math.max(...levels.map(lvl =>
            Math.max(chunksMap[lvl].bid, chunksMap[lvl].ask)), 1);

        // Compute column X positions
        const colX = [];
        colX[0] = startX;                                      // BID
        colX[1] = colX[0] + colWide + colGap;                  // SELL
        colX[2] = colX[1] + colNarrow + colGap;                // BUY
        colX[3] = colX[2] + colNarrow + colGap;                // ASK

        // --- Background shading for SELL and BUY columns ---
        ctx.fillStyle = 'rgba(255, 0, 0, 0.15)'; // light red
        ctx.fillRect(colX[1], 0, colNarrow, canvas.height / dpr);

        ctx.fillStyle = 'rgba(0, 255, 0, 0.15)'; // light green
        ctx.fillRect(colX[2], 0, colNarrow, canvas.height / dpr);

        // --- Draw each level row ---
        levels.forEach((lvl, i) => {
            const { bid = 0, ask } = chunksMap[lvl];
            const sell = 0; // placeholder for market sells
            const buy = 0;  // placeholder for market buys
            const y = startY + i * rowH;

            const bidW = Math.max((bid / maxVol) * colWide * 0.9, bid > 0 ? 2 : 0);
            const askW = Math.max((ask / maxVol) * colWide * 0.9, ask > 0 ? 2 : 0);
            const sellW = Math.max((sell / maxVol) * colNarrow * 0.9, sell > 0 ? 2 : 0);
            const buyW = Math.max((buy / maxVol) * colNarrow * 0.9, buy > 0 ? 2 : 0);

            // --- Column 0: BID ---
            if (bidW > 0) {
                ctx.fillStyle = bidColor;
                ctx.fillRect(colX[0] + colWide - bidW, y, bidW, rowH);
                ctx.fillStyle = textColor;
                ctx.textAlign = 'right';
                ctx.fillText(this.utils.formatVolume(bid), colX[0] + colWide - 2, y + rowH / 2);
            }

            // --- Column 1: SELL (market orders) ---
            ctx.fillStyle = sellColor;
            ctx.fillRect(colX[1], y, sellW, rowH);
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.utils.formatVolume(18000000), colX[1] + 4, y + rowH / 2);

            // --- Column 2: BUY (market orders) ---
            ctx.fillStyle = buyColor;
            ctx.fillRect(colX[2], y, buyW, rowH);
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.utils.formatVolume(buy), colX[2] + 4, y + rowH / 2);

            // --- Column 3: ASK ---
            if (askW > 0) {
                ctx.fillStyle = askColor;
                ctx.fillRect(colX[3], y, askW, rowH);
                ctx.fillStyle = textColor;
                ctx.textAlign = 'left';
                ctx.fillText(this.utils.formatVolume(ask), colX[3] + askW + 4, y + rowH / 2);
            }
        });
    }



    ccdrawStackedOrderBook(orderbook, marketOrders = [], chunkSize = this.symbolChunkSizing) {
        const ctx = this.ctx;
        const canvas = this.canvas;
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width / dpr;
        const rowH = 14;
        const startY = 20;
        const colGap = 4;
        // Define column widths
        const colWide = 90; // Bid/Ask columns
        const colNarrow = Math.floor(colWide * 0.4); // Sell/Buy columns
        // Compute full width of the block
        const totalBlockWidth = colWide + colGap + colNarrow + colGap + colNarrow + colGap + colWide;
        const rightEdge = width - 60;
        const startX = rightEdge - totalBlockWidth;
        // Set up styles
        ctx.font = "9px monospace";
        ctx.textBaseline = "middle";
        const bidColor = 'rgba(58,134,255,0.4)';
        const askColor = 'rgba(251,86,7,0.6)';
        const sellColor = 'rgba(255,0,0,0.7)';
        const buyColor = 'rgba(0,255,0,0.4)';
        const textColor = '#ffffff';
        // Aggregate passive order book
        const chunksMap = {};
        for (let { price, size } of orderbook.bids) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].bid += size;
        }
        for (let { price, size } of orderbook.asks) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].ask += size;
        }

        const levels = Object.keys(chunksMap).map(Number).sort((a, b) => b - a);
        if (!levels.length) return;

        const maxVol = Math.max(...levels.map(lvl =>
            Math.max(chunksMap[lvl].bid, chunksMap[lvl].ask)), 1);

        // Compute column X positions
        const colX = [];
        colX[0] = startX;                                      // BID
        colX[1] = colX[0] + colWide + colGap;                  // SELL
        colX[2] = colX[1] + colNarrow + colGap;                // BUY
        colX[3] = colX[2] + colNarrow + colGap;                // ASK

        // --- Background shading for SELL and BUY columns ---
        ctx.fillStyle = 'rgba(255, 0, 0, 0.07)'; // light red
        ctx.fillRect(colX[1], 0, colNarrow, canvas.height / dpr);

        ctx.fillStyle = 'rgba(0, 255, 0, 0.07)'; // light green
        ctx.fillRect(colX[2], 0, colNarrow, canvas.height / dpr);

        // --- Draw each level row ---
        levels.forEach((lvl, i) => {
            const { bid = 0, ask = 0 } = chunksMap[lvl];
            const sell = 0; // placeholder for market sells
            const buy = 0;  // placeholder for market buys
            const y = startY + i * rowH;

            const bidW = Math.max((bid / maxVol) * colWide * 0.9, bid > 0 ? 2 : 0);
            const askW = Math.max((ask / maxVol) * colWide * 0.9, ask > 0 ? 2 : 0);
            const sellW = Math.max((sell / maxVol) * colNarrow * 0.9, sell > 0 ? 2 : 0);
            const buyW = Math.max((buy / maxVol) * colNarrow * 0.9, buy > 0 ? 2 : 0);

            // --- Column 0: BID ---
            if (bidW > 0) {
                ctx.fillStyle = bidColor;
                ctx.fillRect(colX[0] + colWide - bidW, y, bidW, rowH);
                ctx.fillStyle = textColor;
                ctx.textAlign = 'right';
                ctx.fillText(this.utils.formatVolume(bid), colX[0] + colWide - 2, y + rowH / 2);
            }

            // --- Column 1: SELL (market orders) ---
            ctx.fillStyle = sellColor;
            ctx.fillRect(colX[1], y, sellW, rowH);
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.utils.formatVolume(18000000), colX[1] + 4, y + rowH / 2);

            // --- Column 2: BUY (market orders) ---
            ctx.fillStyle = buyColor;
            ctx.fillRect(colX[2], y, buyW, rowH);
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.utils.formatVolume(buy), colX[2] + 4, y + rowH / 2);

            // --- Column 3: ASK ---
            if (askW > 0) {
                ctx.fillStyle = askColor;
                ctx.fillRect(colX[3], y, askW, rowH);
                ctx.fillStyle = textColor;
                ctx.textAlign = 'left';
                // Text starts always from left edge of col 4 with some padding, no offset by bar width
                ctx.fillText(this.utils.formatVolume(ask), colX[3] + 4, y + rowH / 2, colWide - 8);
            }
        });
    }



    drawStackedOrderBook(orderbook, marketOrders = [], chunkSize = this.symbolChunkSizing) {
        const ctx = this.ctx;
        const canvas = this.canvas;
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width / dpr;
        const rowH = 14;
        const rowMargin = 0.7; // small vertical margin
        const barHeight = rowH - rowMargin;
        const startY = 20;
        const colGap = 2.4;

        const colWide = 90;
        const colNarrow = Math.floor(colWide * 0.4);

        const totalBlockWidth = colWide + colGap + colNarrow + colGap + colNarrow + colGap + colWide;
        const rightEdge = width - 60;
        const startX = rightEdge - totalBlockWidth;

        ctx.font = "9px monospace";
        ctx.textBaseline = "middle";

        const bidColor = 'rgba(58,134,255,0.4)';
        const askColor = 'rgba(230, 57, 70, 0.5)' //'rgba(251,86,7,0.6)';
        const sellColor = 'rgba(255,0,0,0.7)';
        const buyColor = 'rgba(0,255,0,0.4)';
        const textColor = '#f1f1f1' //'#ffffff';

        const chunksMap = {};
        for (let { price, size } of orderbook.bids) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].bid += size;
        }
        for (let { price, size } of orderbook.asks) {
            const lvl = Math.floor(price / chunkSize) * chunkSize;
            chunksMap[lvl] = chunksMap[lvl] || { bid: 0, ask: 0 };
            chunksMap[lvl].ask += size;
        }

        const levels = Object.keys(chunksMap).map(Number).sort((a, b) => b - a);
        if (!levels.length) return;

        const maxVol = Math.max(...levels.map(lvl =>
            Math.max(chunksMap[lvl].bid, chunksMap[lvl].ask)), 1);

        const colX = [];
        colX[0] = startX;
        colX[1] = colX[0] + colWide + colGap;
        colX[2] = colX[1] + colNarrow + colGap;
        colX[3] = colX[2] + colNarrow + colGap;

        // Background columns
        ctx.fillStyle = 'rgba(255, 0, 0, 0.07)';
        ctx.fillRect(colX[1], 0, colNarrow, canvas.height / dpr);
        ctx.fillStyle = 'rgba(0, 255, 0, 0.07)';
        ctx.fillRect(colX[2], 0, colNarrow, canvas.height / dpr);

        levels.forEach((lvl, i) => {
            const { bid = 0, ask = 0 } = chunksMap[lvl];
            const sell = 0;
            const buy = 0;
            const y = startY + i * rowH + rowMargin / 2;

            const bidW = Math.max((bid / maxVol) * colWide * 0.9, bid > 0 ? 2 : 0);
            const askW = Math.max((ask / maxVol) * colWide * 0.9, ask > 0 ? 2 : 0);
            const sellW = Math.max((sell / maxVol) * colNarrow * 0.9, sell > 0 ? 2 : 0);
            const buyW = Math.max((buy / maxVol) * colNarrow * 0.9, buy > 0 ? 2 : 0);

            // BID
            if (bidW > 0) {
                ctx.fillStyle = bidColor;
                ctx.fillRect(colX[0] + colWide - bidW, y, bidW, barHeight);
                ctx.fillStyle = textColor;
                ctx.textAlign = 'right';
                ctx.fillText(this.utils.formatVolume(bid), colX[0] + colWide - 2, y + barHeight / 2);
            }

            // SELL
            ctx.fillStyle = sellColor;
            ctx.fillRect(colX[1], y, sellW, barHeight);
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.utils.formatVolume(180), colX[1] + 4, y + barHeight / 2);

            // BUY
            ctx.fillStyle = buyColor;
            ctx.fillRect(colX[2], y, buyW, barHeight);
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.utils.formatVolume(buy), colX[2] + 4, y + barHeight / 2);

            // ASK
            if (askW > 0) {
                ctx.fillStyle = askColor;
                ctx.fillRect(colX[3], y, askW, barHeight);
                ctx.fillStyle = textColor;
                ctx.textAlign = 'left';
                ctx.fillText(this.utils.formatVolume(ask), colX[3] + 4, y + barHeight / 2, colWide - 8);
            }
        });
    }


    drawNewsAnnotations(newsItems) {
        newsItems = this.newsItems;
        const ctx = this.ctx;
        const dpr = window.devicePixelRatio || 1;
        const font = "9px monospace";
        const topPadding = 10;
        const arrowHeight = 5;
        const boxHeight = 20;
        const verticalSpacing = 6;
        ctx.font = font;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';

        newsItems.forEach((item) => {
            const x = this.timeToX(item.time);
            if (x == null) return;
            const candle = this.ohlcv.find(c => c.time === item.time);
            if (!candle) return;
            // === Positioning: anchor to top of chart, aligned with candle
            const yTop = topPadding + arrowHeight + boxHeight;
            const icon = {
                high: '⚠️',
                medium: '🔶',
                low: '🟢'
            }[item.impact] || '📌';
            const text = `${icon} ${item.text}`;
            const paddingX = 8;
            const textWidth = ctx.measureText(text).width;
            const boxW = textWidth + paddingX * 2;

            const boxX = x - boxW / 2;
            const boxY = topPadding;
            // === Draw background with stroke and shadow
            ctx.shadowColor = 'rgba(0,0,0,0.4)';
            ctx.shadowBlur = 2;
            ctx.fillStyle = 'rgba(25,25,25,0.95)';
            ctx.strokeStyle = {
                high: '#ff4c4c',
                medium: '#ffaa00',
                low: '#44ff44'
            }[item.impact] || '#888';
            ctx.lineWidth = 0.8;

            ctx.beginPath();
            ctx.roundRect(boxX, boxY, boxW, boxHeight, 6);
            ctx.fill();
            ctx.stroke();
            ctx.shadowBlur = 0;
            // === Left accent strip
            ctx.fillStyle = ctx.strokeStyle;
            ctx.fillRect(boxX, boxY, 1.4, boxHeight);
            // === Draw text
            ctx.fillStyle = '#ffffff';
            ctx.fillText(text, x, boxY + boxHeight / 2);
            // === Draw downward pointer
            ctx.beginPath();
            ctx.moveTo(x, boxY + boxHeight);
            ctx.lineTo(x - 5, boxY + boxHeight + arrowHeight);
            ctx.lineTo(x + 5, boxY + boxHeight + arrowHeight);
            ctx.closePath();
            ctx.fillStyle = 'rgba(25,25,25,0.95)';
            ctx.fill();
            ctx.stroke();
        });
    }


    drawMarketSessions() {
        const ctx = this.ctx;
        const dpr = window.devicePixelRatio || 1;
        const width = this.canvas.width / dpr;
        const height = this.canvas.height / dpr;

        const sessionColors = {
            Sydney: 'rgba(173,216,230,0.5)',
            Tokyo: 'rgba(100, 100, 255, 0.5)',
            London: 'rgba(100, 255, 100, 0.5)',
            NewYork: 'rgba(255, 100, 100, 0.5)'
        };

        const drawn = new Set();

        for (let candle of this.ohlcv) {
            const sessionNames = marketSessions.getSessionNames(candle.time * 1000); // candle.time is in seconds

            for (const session of sessionNames) {
                const key = `${session}-${DateTime.fromSeconds(candle.time).toISODate()}`;
                if (drawn.has(key)) continue;
                drawn.add(key);

                const def = marketSessions.sessionDefs.find(s => s.name === session);
                if (!def) continue;

                const localDate = DateTime.fromSeconds(candle.time).setZone(def.tz).startOf('day');
                const startUTC = localDate.set({ hour: def.start, minute: 0 }).toUTC();
                const endUTC = localDate.set({ hour: def.end, minute: 0 }).toUTC();

                const startX = this.timeToX(startUTC.toSeconds());
                const endX = this.timeToX(endUTC.toSeconds());

                if (startX == null || endX == null || isNaN(startX) || isNaN(endX)) continue;

                ctx.save();
                ctx.setLineDash([3, 3]);
                ctx.strokeStyle = sessionColors[session];
                ctx.lineWidth = 1;

                // Draw vertical start and end borders
                ctx.beginPath();
                ctx.moveTo(startX, 0);
                ctx.lineTo(startX, height);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(endX, 0);
                ctx.lineTo(endX, height);
                ctx.stroke();

                // Draw session label
                ctx.fillStyle = sessionColors[session];
                ctx.font = "10px monospace";
                ctx.textAlign = 'left';
                ctx.fillText(session, startX + 4, 12);

                ctx.restore();
            }
        }
    }

    drawReferenceLevelsForIntraday(timeframeMinutes = 15) {
        const ctx = this.ctx;
        const dpr = window.devicePixelRatio || 1;
        const width = this.canvas.width / dpr;
        const height = this.canvas.height / dpr;

        if (!this.ohlcv || this.ohlcv.length === 0) return;

        const candles = this.ohlcv;
        const now = DateTime.fromSeconds(candles[candles.length - 1].time);
        const todayStart = now.startOf('day').toSeconds();
        const yesterdayStart = now.minus({ days: 1 }).startOf('day').toSeconds();
        const yesterdayEnd = now.startOf('day').toSeconds();

        const todayCandles = candles.filter(c => c.time >= todayStart);
        const yesterdayCandles = candles.filter(c => c.time >= yesterdayStart && c.time < yesterdayEnd);

        ctx.save();
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 2]);
        ctx.font = "11px monospace";
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        const lineColor = '#999';
        const textColor = '#eeeeee';
        const boxColor = '#FF595E';

        const drawLabelLine = (y, labelText) => {
            const paddingX = 6;
            const paddingY = 3;
            const radius = 4;

            const textWidth = ctx.measureText(labelText).width;
            const labelHeight = 14;
            const rectX = 0;
            const rectY = y - labelHeight / 2;
            const rectW = textWidth + paddingX * 2;
            const rectH = labelHeight;

            // Draw rounded rect background
            ctx.beginPath();
            ctx.moveTo(rectX + radius, rectY);
            ctx.lineTo(rectX + rectW - radius, rectY);
            ctx.quadraticCurveTo(rectX + rectW, rectY, rectX + rectW, rectY + radius);
            ctx.lineTo(rectX + rectW, rectY + rectH - radius);
            ctx.quadraticCurveTo(rectX + rectW, rectY + rectH, rectX + rectW - radius, rectY + rectH);
            ctx.lineTo(rectX + radius, rectY + rectH);
            ctx.quadraticCurveTo(rectX, rectY + rectH, rectX, rectY + rectH - radius);
            ctx.lineTo(rectX, rectY + radius);
            ctx.quadraticCurveTo(rectX, rectY, rectX + radius, rectY);
            ctx.closePath();

            ctx.fillStyle = boxColor;
            ctx.fill();

            // Label text
            ctx.fillStyle = textColor;
            ctx.fillText(labelText, paddingX, y);

            // Line after label
            ctx.beginPath();
            ctx.moveTo(rectW + 4, y);
            ctx.lineTo(width, y);
            ctx.strokeStyle = lineColor;
            ctx.stroke();
        };

        // Day Open
        if (todayCandles.length > 0) {
            const dayOpen = todayCandles[0].open;
            const y = this.priceToY(dayOpen);
            if (y !== undefined && y >= 0 && y <= height) {
                drawLabelLine(y, `Day Open: ${dayOpen.toFixed(2)}`);
            }
        }

        // Prev High & Low
        if (yesterdayCandles.length > 0) {
            const prevHigh = Math.max(...yesterdayCandles.map(c => c.high));
            const prevLow = Math.min(...yesterdayCandles.map(c => c.low));

            [[prevHigh, 'Prev High'], [prevLow, 'Prev Low']].forEach(([price, label]) => {
                const y = this.priceToY(price);
                if (y !== undefined && y >= 0 && y <= height) {
                    drawLabelLine(y, `${label}: ${price.toFixed(2)}`);
                }
            });
        }

        ctx.restore();
    }


    drawRRRBox(ctx, entryIndex, entryPrice, slPrice, tpPrice, time, direction = 'long') {
        const x = this.timeToX(time);
        const yEntry = this.priceToY(entryPrice);
        const ySL = this.priceToY(slPrice);
        const yTP = this.priceToY(tpPrice);
        if (x === null || x === undefined || yEntry === null || yEntry === undefined ||
            ySL === null || ySL === undefined || yTP === null || yTP === undefined) {
            return; // Skip if coordinates are invalid
        }
        const width = 40; // box width in pixels
        const rrr = Math.abs((tpPrice - entryPrice) / (entryPrice - slPrice)).toFixed(2);
        // Determine top and bottom bounds
        const yTop = Math.min(ySL, yTP);
        const yBottom = Math.max(ySL, yTP);
        // Colors
        const profitColor = direction === 'long' ? 'rgba(0, 200, 0, 0.1)' : 'rgba(200, 0, 0, 0.1)';
        const lossColor = direction === 'long' ? 'rgba(200, 0, 0, 0.1)' : 'rgba(0, 200, 0, 0.1)';
        const borderColor = '#ccc';
        const textColor = '#fff';

        ctx.save();
        ctx.lineWidth = 1;
        ctx.strokeStyle = borderColor;
        ctx.font = "10px monospace";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Profit zone
        ctx.fillStyle = profitColor;
        if ((direction === 'long' && tpPrice > entryPrice) || (direction === 'short' && tpPrice < entryPrice)) {
            ctx.fillRect(x, yTP, width, yEntry - yTP);
        }
        // Loss zone
        ctx.fillStyle = lossColor;
        if ((direction === 'long' && slPrice < entryPrice) || (direction === 'short' && slPrice > entryPrice)) {
            ctx.fillRect(x, yEntry, width, ySL - yEntry);
        }
        // Border around total box
        // ctx.strokeRect(x, yTop, width, yBottom - yTop);
        // Labels
        ctx.fillStyle = textColor;
        ctx.fillText('Entry', x + width / 2, yEntry);
        ctx.fillText('SL', x + width / 2, ySL);
        ctx.fillText('TP', x + width / 2, yTP);
        ctx.fillText(`RRR ${rrr}`, x + width / 2, (yTP + ySL) / 2);
        ctx.restore();
    }


    drawRRRBoxWithPanels(ctx, entryIndex, entryPrice, slPrice, tpPrice, time, direction = 'long') {
        const drawPanel = (ctx, x, y, text, bgColor, textColor, w, h, r) =>{
            ctx.beginPath();
            ctx.fillStyle = bgColor;
            ctx.strokeStyle = 'rgba(0,0,0,0.2)';
            ctx.roundRect(x, y - h / 2, w, h, r);
            ctx.fill();
            ctx.stroke();
    
            ctx.fillStyle = textColor;
            ctx.textAlign = 'center';
            ctx.fillText(text, x + w / 2, y);
        }
        
        const x = this.timeToX(time);
        const yEntry = this.priceToY(entryPrice);
        const ySL = this.priceToY(slPrice);
        const yTP = this.priceToY(tpPrice);

        if ([x, yEntry, ySL, yTP].some(v => v === null || v === undefined)) return;

        const width = 40;
        const panelW = 52;
        const panelH = 18;
        const radius = 6;
        const textColor = '#fff';

        const profitColor = direction === 'long' ? 'rgba(0, 200, 0, 0.12)' : 'rgba(200, 0, 0, 0.12)';
        const lossColor = direction === 'long' ? 'rgba(200, 0, 0, 0.12)' : 'rgba(0, 200, 0, 0.12)';
        const rrr = Math.abs((tpPrice - entryPrice) / (entryPrice - slPrice)).toFixed(2);

        const yTop = Math.min(ySL, yTP);
        const yBottom = Math.max(ySL, yTP);

        ctx.save();
        ctx.lineWidth = 1;
        ctx.font = "10px monospace";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Draw profit/loss zones
        ctx.fillStyle = ((direction === 'long' && tpPrice > entryPrice) || (direction === 'short' && tpPrice < entryPrice)) ? profitColor : lossColor;
        ctx.fillRect(x, yTP, width, yEntry - yTP);

        ctx.fillStyle = ((direction === 'long' && slPrice < entryPrice) || (direction === 'short' && slPrice > entryPrice)) ? lossColor : profitColor;
        ctx.fillRect(x, yEntry, width, ySL - yEntry);

        // Horizontal lines
        ctx.strokeStyle = '#999';
        [yEntry, ySL, yTP].forEach(y => {
            ctx.beginPath();
            ctx.moveTo(x - 10, y);
            ctx.lineTo(ctx.canvas.width, y);
            ctx.stroke();
        });

        // Price panels for SL & TP
        drawPanel(ctx, x + width + 4, ySL, `SL: ${slPrice.toFixed(2)}`, '#1f1f1f', textColor, panelW, panelH, radius);
        drawPanel(ctx, x + width + 4, yTP, `TP: ${tpPrice.toFixed(2)}`, '#1f1f1f', textColor, panelW, panelH, radius);

        // Labels
        ctx.fillStyle = textColor;
        ctx.fillText('Entry', x + width / 2, yEntry);

        ctx.restore();

        // Create interactive elements for dragging
        this.createInteractiveElements(entryIndex, entryPrice, slPrice, tpPrice, time, direction, x, yEntry, ySL, yTP, rrr);
    }

    createInteractiveElements(entryIndex, entryPrice, slPrice, tpPrice, time, direction, x, yEntry, ySL, yTP, rrr) {
        if (!this.positionContainer) {
            this.createPositionContainer();
        }

        const positionId = `${entryIndex}-${time}`;
        let position = this.tradePositions.find(p => p.id === positionId);
        
        if (!position) {
            position = {
                id: positionId,
                entryIndex,
                entryPrice,
                slPrice,
                tpPrice,
                time,
                direction,
                elements: {},
                rrr
            };
            this.tradePositions.push(position);
        } else {
            // Update existing position
            position.entryPrice = entryPrice;
            position.slPrice = slPrice;
            position.tpPrice = tpPrice;
            position.rrr = rrr;
        }

        // Create or update draggable horizontal lines with price handles
        this.createDraggableLineWithHandle('entry', position, x, yEntry, entryPrice, '#4CAF50', false);
        this.createDraggableLineWithHandle('sl', position, x, ySL, slPrice, '#F44336', true);
        this.createDraggableLineWithHandle('tp', position, x, yTP, tpPrice, '#2196F3', true);
    }

    createDraggableLineWithHandle(type, position, x, y, price, color, isDraggable = true) {
        let line = position.elements[type];
        
        if (!line) {
            line = document.createElement('div');
            line.className = `trade-line-${type}`;
            line.style.position = 'absolute';
            line.style.left = '0';
            line.style.top = `${y - 1}px`;
            line.style.width = '100%';
            line.style.height = '2px';
            line.style.backgroundColor = color;
            line.style.cursor = isDraggable ? 'ns-resize' : 'default';
            line.style.pointerEvents = isDraggable ? 'auto' : 'none';
            line.style.zIndex = '15';
            line.style.userSelect = 'none';
            line.style.transition = 'background-color 0.2s, height 0.2s';

            // Add hover effect for draggable lines
            if (isDraggable) {
                line.addEventListener('mouseenter', () => {
                    line.style.height = '4px';
                    line.style.backgroundColor = this.lightenColor(color, 20);
                });

                line.addEventListener('mouseleave', () => {
                    line.style.height = '2px';
                    line.style.backgroundColor = color;
                });

                // Add drag event listeners
                this.addDragListeners(line, type, position);
            }

            // Store position data
            line.dataset.type = type;
            line.dataset.positionId = position.id;
            line.dataset.price = price;

            this.positionContainer.appendChild(line);
            position.elements[type] = line;

            // Create price handle
            this.createPriceHandle(type, position, x, y, price, color, isDraggable);
        } else {
            // Update existing line
            line.style.top = `${y - 1}px`;
            line.dataset.price = price;
            
            // Update price handle
            const handle = position.elements[`${type}Handle`];
            if (handle) {
                handle.style.top = `${y - 10}px`;
                handle.textContent = price.toFixed(2);
            }
        }
    }

    createPriceHandle(type, position, x, y, price, color, isDraggable = true) {
        const handle = document.createElement('div');
        handle.className = `price-handle-${type}`;
        handle.style.position = 'absolute';
        handle.style.left = `${x + 50}px`;
        handle.style.top = `${y - 10}px`;
        handle.style.width = '50px';
        handle.style.height = '16px';
        handle.style.backgroundColor = color;
        handle.style.border = '1px solid rgba(0,0,0,0.2)';
        handle.style.borderRadius = '3px';
        handle.style.color = '#fff';
        handle.style.fontSize = '8px';
        handle.style.fontFamily = 'monospace';
        handle.style.display = 'flex';
        handle.style.alignItems = 'center';
        handle.style.justifyContent = 'center';
        handle.style.cursor = isDraggable ? 'ns-resize' : 'default';
        handle.style.pointerEvents = isDraggable ? 'auto' : 'none';
        handle.style.zIndex = '50';
        handle.style.userSelect = 'none';
        
        // Calculate PnL for SL and TP
        let pnl = 0;
        if (type === 'sl') {
            pnl = position.entryPrice - price; // Loss if SL is below entry
        } else if (type === 'tp') {
            pnl = price - position.entryPrice; // Profit if TP is above entry
        }
        
        // Show type label and price with PnL
        const typeLabel = type.toUpperCase();
        const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
        handle.textContent = `${typeLabel}: ${price.toFixed(1)}${pnlText}`;

        // Store position data
        handle.dataset.type = type;
        handle.dataset.positionId = position.id;
        handle.dataset.price = price;

        // Add drag event listeners to handle
        if (isDraggable) {
            this.addDragListeners(handle, type, position);
        }

        this.positionContainer.appendChild(handle);
        position.elements[`${type}Handle`] = handle;

        // Create close button for the position (only once per position)
        if (type === 'entry' && !position.elements.closeButton) {
            this.createCloseButton(position, x, y);
        }
    }

    createCloseButton(position, x, y) {
        const closeBtn = document.createElement('div');
        closeBtn.className = 'position-close-btn';
        closeBtn.innerHTML = '×';
        closeBtn.style.position = 'absolute';
        closeBtn.style.left = `${x + 110}px`;
        closeBtn.style.top = `${y - 8}px`;
        closeBtn.style.width = '16px';
        closeBtn.style.height = '16px';
        closeBtn.style.backgroundColor = '#ff4444';
        closeBtn.style.border = '1px solid rgba(0,0,0,0.2)';
        closeBtn.style.borderRadius = '3px';
        closeBtn.style.color = '#fff';
        closeBtn.style.fontSize = '10px';
        closeBtn.style.fontFamily = 'monospace';
        closeBtn.style.display = 'flex';
        closeBtn.style.alignItems = 'center';
        closeBtn.style.justifyContent = 'center';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.pointerEvents = 'auto';
        closeBtn.style.zIndex = '60';
        closeBtn.style.userSelect = 'none';
        closeBtn.style.fontWeight = 'bold';

        closeBtn.addEventListener('click', () => {
            this.removeTradePosition(position.id);
        });

        this.positionContainer.appendChild(closeBtn);
        position.elements.closeButton = closeBtn;
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }

    render() {
        // Check if canvas context is available
        if (!this.ctx || !this.canvas) {
            console.warn('Canvas context not available');
            return;
        }

        // Redraw minicandles on scroll/resize
        this.setupCanvas();
        //this.drawCreativeMarketSessions(this.ohlcv, 1)
        this.drawMarketSessions();
        this.drawFakeCandles();
        this.drawBarContainers();
        // Generate and draw orderbook once per render


        const mOrders = this.ohlcv[this.ohlcv.length - 1].orders||[];
        this.drawStackedOrderBook(this.orderbook, mOrders)
        // this.drawNewsAnnotations([ { time: this.ohlcv[this.ohlcv.length-7].time, impact: 'high', text: 'CPI YoY: 3.4%' },
        //     { time: this.ohlcv[this.ohlcv.length-3].time, impact: 'low', text: 'Tarrif on china 34%: 3.4%' }
        //  ])

        this.drawReferenceLevelsForIntraday(15); // for 15-minute chart
        this.drawNewsAnnotations();


        // Draw RRR box for a sample trade
        if (this.ohlcv.length >= 7) {
            const candle = this.ohlcv[this.ohlcv.length - 7];
            const entryPrice = candle.close;
            const slPrice = entryPrice - 100;
            const tpPrice = entryPrice + 340;
            this.drawRRRBox(this.ctx, this.ohlcv.length - 7, entryPrice, slPrice, tpPrice, candle.time, 'long');
        }

        if (this.ohlcv.length >= 3) {
            const candle = this.ohlcv[this.ohlcv.length - 3];
            const entryPrice = candle.close;
            const slPrice = entryPrice - 30;
            const tpPrice = entryPrice + 140;
            const positionId = `${this.ohlcv.length - 3}-${candle.time}`;
            const existingPosition = this.positionManager.getPositions().find(p => p.id === positionId);
            if (existingPosition) {
                this.positionManager.drawRRRBoxWithPanels(
                    this.ctx,
                    existingPosition.entryIndex,
                    existingPosition.entryPrice,
                    existingPosition.slPrice,
                    existingPosition.tpPrice,
                    existingPosition.time,
                    existingPosition.direction
                );
            } else {
                this.positionManager.drawRRRBoxWithPanels(
                    this.ctx,
                    this.ohlcv.length - 3,
                    entryPrice,
                    slPrice,
                    tpPrice,
                    candle.time,
                    'long'
                );
            }
        }

        if (this.hoveredNews) {
            this.drawNewsTooltip(this.hoveredNews);
        }

        this.newsItems.push({
            time: this.ohlcv[this.ohlcv.length - 7].time, // or matched candle time
            text: 'US NFP beats expectations',
            impact: 'high'
        });
        this.newsItems.push({
            time: this.ohlcv[this.ohlcv.length - 2].time, // or matched candle time
            text: 'fomc',
            impact: 'low'
        });

        this.chart.resize(
            this.container.clientWidth,
            this.container.clientHeight
        );
    }

    update(closed, order, candle) {
        console.log(closed, order, candle)
        if (closed) {

        } else {
            const l = this.ohlcv.length - 1;
            this.ohlcv[l].bids.push(order.bid)
            this.ohlcv[l].asks.push(order.ask)
        }
        // 
    }

    bindEvents() {
        // Throttle rendering to animation frame
        this.chart.timeScale().subscribeVisibleLogicalRangeChange(() => {
            if (!this.renderRequested) {
                this.renderRequested = true;
                requestAnimationFrame(() => {
                    this.renderRequested = false;
                    this.render();
                    this.updatePositionElementPositions();
                });
            }
        });

        // Add resize observer to handle container size changes
        const resizeObserver = new ResizeObserver(() => {
            this.setupCanvas();
            if (!this.renderRequested) {
                this.renderRequested = true;
                requestAnimationFrame(() => {
                    this.renderRequested = false;
                    this.render();
                    this.updatePositionElementPositions();
                });
            }
        });
        resizeObserver.observe(this.container);
    }

    destroy() {
        // Clean up interactive elements
        this.tradePositions.forEach(position => {
            Object.values(position.elements).forEach(element => {
                if (element && element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            });
        });
        
        if (this.positionContainer && this.positionContainer.parentNode) {
            this.positionContainer.parentNode.removeChild(this.positionContainer);
        }

        // Remove event listeners
        document.removeEventListener('mousemove', this.handleDragMove);
        document.removeEventListener('mouseup', this.handleDragEnd);
        document.removeEventListener('touchmove', this.handleDragMove);
        document.removeEventListener('touchend', this.handleDragEnd);

        if (this.chart) {
            this.chart.remove();
        }

        if (this.positionManager) this.positionManager.destroy();
    }

    addDragListeners(element, type, position) {
        element.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.startDrag(element, type, position, e);
        });

        element.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startDrag(element, type, position, e.touches[0]);
        });
    }

    startDrag(element, type, position, event) {
        console.log('Starting drag:', type, 'at price:', element.dataset.price);
        this.isDragging = true;
        this.draggedElement = element;
        this.dragStartY = event.clientY;
        this.dragStartPrice = parseFloat(element.dataset.price);

        document.addEventListener('mousemove', this.handleDragMove);
        document.addEventListener('mouseup', this.handleDragEnd);
        document.addEventListener('touchmove', this.handleDragMove);
        document.addEventListener('touchend', this.handleDragEnd);

        element.style.opacity = '0.8';
    }

    handleDragMove = (event) => {
        if (!this.isDragging || !this.draggedElement) return;

        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        if (!clientY) return;

        const deltaY = clientY - this.dragStartY;
        const deltaPrice = this.pixelToPrice(deltaY);
        const newPrice = this.dragStartPrice + deltaPrice;

        // Update the element
        const type = this.draggedElement.dataset.type;
        const positionId = this.draggedElement.dataset.positionId;
        const position = this.tradePositions.find(p => p.id === positionId);

        if (position) {
            if (type === 'sl') {
                position.slPrice = newPrice;
            } else if (type === 'tp') {
                position.tpPrice = newPrice;
            }

            // Update RRR
            position.rrr = Math.abs((position.tpPrice - position.entryPrice) / (position.entryPrice - position.slPrice)).toFixed(2);

            // Update the dragged element
            this.updatePositionElement(this.draggedElement, type, newPrice);
            
            // Update the corresponding handle if we're dragging a line
            if (this.draggedElement.classList.contains(`trade-line-${type}`)) {
                const handle = position.elements[`${type}Handle`];
                if (handle) {
                    // Calculate PnL for the new price
                    let pnl = 0;
                    if (type === 'sl') {
                        pnl = position.entryPrice - newPrice; // Loss if SL is below entry
                    } else if (type === 'tp') {
                        pnl = newPrice - position.entryPrice; // Profit if TP is above entry
                    }
                    
                    // Update handle text with price and PnL
                    const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
                    const typeLabel = type.toUpperCase();
                    handle.textContent = `${typeLabel}: ${newPrice.toFixed(1)}${pnlText}`;
                    handle.dataset.price = newPrice;
                }
            }
            
            // Update the corresponding line if we're dragging a handle
            if (this.draggedElement.classList.contains(`price-handle-${type}`)) {
                const line = position.elements[type];
                if (line) {
                    line.dataset.price = newPrice;
                }
            }

            console.log('Dragging:', type, 'new price:', newPrice.toFixed(2), 'RRR:', position.rrr);

            // Trigger canvas redraw
            this.redrawPositions();
        }
    }

    handleDragEnd = () => {
        if (this.draggedElement) {
            console.log('Drag ended for:', this.draggedElement.dataset.type);
            this.draggedElement.style.opacity = '1';
        }

        this.isDragging = false;
        this.draggedElement = null;

        document.removeEventListener('mousemove', this.handleDragMove);
        document.removeEventListener('mouseup', this.handleDragEnd);
        document.removeEventListener('touchmove', this.handleDragMove);
        document.removeEventListener('touchend', this.handleDragEnd);
    }

    updatePositionElement(element, type, newPrice) {
        element.dataset.price = newPrice;
        const newY = this.priceToY(newPrice);
        if (newY !== null && newY !== undefined) {
            element.style.top = `${newY - 1}px`;
        }
    }

    pixelToPrice(pixelDelta) {
        // Convert pixel movement to price change using existing coordinate methods
        if (!this.ohlcv || this.ohlcv.length === 0) return 0;
        
        const currentPrice = this.ohlcv[this.ohlcv.length - 1].close;
        const y1 = this.priceToY(currentPrice);
        
        if (y1 === null || y1 === undefined) return 0;
        
        // Calculate what price would be at y1 + pixelDelta
        const testPrice = currentPrice + 1; // 1 point increment
        const y2 = this.priceToY(testPrice);
        
        if (y2 === null || y2 === undefined) return 0;
        
        // Calculate price per pixel
        const pricePerPixel = 1 / Math.abs(y2 - y1);
        
        // Return the price change (negative because Y increases downward)
        return -pixelDelta * pricePerPixel;
    }

    redrawPositions() {
        // Trigger a re-render to update the canvas drawing
        if (!this.renderRequested) {
            this.renderRequested = true;
            requestAnimationFrame(() => {
                this.renderRequested = false;
                this.render();
            });
        }
    }

    updatePositionElementPositions() {
        if (this.positionManager) this.positionManager.updatePositionElementPositions();
    }
}
export default FootprintChart;
