import { DateTime } from "luxon";
import { futils } from "./utils/utils";
import { marketSessions } from "./utils/market.sessions";
//import { TradePositionManager } from './utils/positions.manager';
import { TradePositionManager } from "./utils/positions.manager/index";
// import Trendline from "../trendline";
// import Rectangle from "../rectangle";
// import ToolManager from "../drawings/index.js";
// import TrendlineTool from "../drawings/trendline.js";
import WhaleDrawer from "./utils/whales.js";
import { drawMarketSessionsOnCanvas } from "../market.trading.sessions";
export class FootprintChart {
  constructor(container, chart, candlestickSeries, options = {}) {
    this.container = container;
    this.chart = chart;
    this.candlestickSeries = candlestickSeries;
    this.OrderFlowSignalInstance = options.OrderFlowSignalInstance;
    this.QSignal = options.QSignal;
    this.DATA_STREAM = options.DATA_STREAM;
    this.delta = null; // options.delta;
    this.dev = options.dev;
    this.theme = options.theme || "dark";
    this.footprintSeries = null;
    this.ohlcv = [];
    this.lastScaleTime = 0;
    this.scaleThrottle = 16; // ~60fps
    this.canvas = this.createCanvas();
    this.ctx = this.canvas.getContext("2d");
    //this.mockData = this.generateMockFootprintData();
    this.utils = new futils(
      this.container,
      this.statsCtx,
      this.statsCanvas,
      this.stats
    );
    this.symbol = "BTCUSDT";
    // this.miniCandleShiftX = 39; //36
    // this.miniCandleShiftBGX = 37;
    // this.footprintWidth = 162;
    // this.footprintBgWidth = 146;
    this.miniCandleShiftX = 49; //36
    this.miniCandleShiftBGX = 47;
    this.footprintWidth = 112;
    102;
    this.footprintBgWidth = 90;
    this.miniCandleShiftY = 0;
    //this.theme= options.theme;
    this.marketOrders = new Map(); // { candleTime: [ { price, size, side } ] }
    this.chunkSize = 50; // $5 chunks for footprint
    this.setScaling();
    this.renderRequested = false;
    this.wickTop = 22;
    this.domTop = 0;
    this.orderflowReady = false;
    this.symbolChunkSizing = 18; // 7 // 14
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
    this.positionsM = new TradePositionManager(
      this.container,
      this.chart,
      this.candlestickSeries,
      this.theme
    );
    this.positionsM.setRender(() => this.render());
    this.positionsM.setRedrawCallback(() => this.render());
    this.showPositions = false;
    this.showNews = false;
    this.closeRecorded = false;
    this.currentCandle = null;
    this.allowDomUpdate = false;
    this.currentCandleOrders = [];
    this.marketRanges = [];
    this.limitRanges = [];
    this.limitOrders = [];
    this.marketOrders = [];
    this.rowMargin = 0.5;
    this.currentBounds = null;
    this.closePause = false;
    //this.trendline = null;

    this.drawings = {
      trendline: null,
      rectangle: null,
    };

    this.symbolChunkSizing = this.utils.computeRowHeight(
      options.symbol,
      this.symbolChunkSizing
    );
    this.drawingsTools = true;
    this.domRanges = {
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

    this.whaleDrawer = null;
    this.drawWhales = false;

    this.footprintMode = "volume_delta"; // bid_ask | volume_delta
  }

  initDelta(delta) {
    this.delta = delta;
  }
  setDelta( set ){    
    
    if( !this.delta || typeof this.delta.useCvd =='undefined' ) return; 
    if(this.delta &&  this.ohlcv.length>0 ){  
      this.setupCumulativeDeltaSeries({
        set: set,
        chart: this.delta.chart,
        ohlcv: this.ohlcv,
      });
    }
  }
  setScaling() {
    // i think i need to find bottom price and top price and set margins based on that
    console.log(" ohlcv ", this.ohlcv);
    this.chart.timeScale().applyOptions({
      // learning to find best scaling 70 good
      barSpacing: this.footprintWidth, // default is 6–8; higher = wider candles
      minBarSpacing: this.footprintWidth,
    });
  }

  disableChartScaling() {
    // Disable scaling but keep scrolling
    this.chart.applyOptions({
      handleScale: true,
      handleScroll: true,
      mouseWheel: {
        enabled: true,
        zoom: false,
      },
    });
  }

  createOverlayCanvas(z) {
    const overlay = document.createElement("canvas");
    overlay.style.position = "absolute";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.zIndex = `${z}`;
    overlay.style.pointerEvents = "none";
    // overlay.width = this.canvas.width;
    // overlay.height = this.canvas.height;
    this.container.appendChild(overlay);
    return overlay;
  }

  createDrawingCanvas(z) {
    const overlay = document.createElement("canvas");
    overlay.style.position = "absolute";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.zIndex = `${z}`;
    overlay.style.pointerEvents = "none";
    // overlay.width = this.canvas.width;
    // overlay.height = this.canvas.height;
    this.container.appendChild(overlay);
    return overlay;
  }


  createCanvas() {
    const canvas = document.createElement("canvas");


    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "1";
    this.container.appendChild(canvas);
    // for drawings
    this.ovlCanvas = this.createOverlayCanvas(10);
    this.ovlCtx = this.ovlCanvas.getContext("2d");


    // for whales order
    this.whlCanvas = this.createDrawingCanvas(9);
    this.whlCtx = this.whlCanvas.getContext("2d");
    this.whlCanvas.setAttribute("id", 'drawing-canvas')

    // for orders, positions
    this.ordCanvas = this.createOverlayCanvas(9);
    this.ordCtx = this.ordCanvas.getContext("2d");



    return canvas;
  }

  createPositionContainer() {
    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.top = "0";
    container.style.left = "0";
    container.style.width = "100%";
    container.style.height = "100%";
    container.style.pointerEvents = "none";
    container.style.zIndex = "10";
    this.container.appendChild(container);
    this.positionContainer = container;
    return container;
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
    // this.createOverlayCanvas();
    this.ovlCanvas.width = this.canvas.width;
    this.ovlCanvas.height = this.canvas.height;
    this.ovlCanvas.style.width = this.canvas.style.width;
    this.ovlCanvas.style.height = this.canvas.style.height;

    // its very important to scale the context
    this.whlCanvas.width = this.canvas.width;
    this.whlCanvas.height = this.canvas.height;
    this.whlCanvas.style.width = this.canvas.style.width;
    this.whlCanvas.style.height = this.canvas.style.height;
    this.whlCtx.scale(dpr, dpr);

    //
    this.ordCanvas.width = this.canvas.width;
    this.ordCanvas.height = this.canvas.height;
    this.ordCanvas.style.width = this.canvas.style.width;
    this.ordCanvas.style.height = this.canvas.style.height;
    this.ordCtx.scale(dpr, dpr);
  }

  updateCanvas() {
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

  //   updateCanvas() {
  //   const { width, height } = this.container.getBoundingClientRect();
  //   const dpr = window.devicePixelRatio || 1;
  //   // Only update if size changed
  //   if (
  //     this.canvas.width !== width * dpr ||
  //     this.canvas.height !== height * dpr
  //   ) {
  //     this.dpr = dpr;
  //     this.ctx.setTransform(1, 0, 0, 1, 0, 0);
  //     this.canvas.width = width * dpr;
  //     this.canvas.height = height * dpr;
  //     this.canvas.style.width = `${width}px`;
  //     this.canvas.style.height = `${height}px`;
  //     this.ctx.scale(dpr, dpr);
  //   }
  // }

  resizeCanvasToDisplaySize(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    // Set canvas width/height to match screen pixels
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    return ctx;
  }

  hideOriginalCandles() {
    this.candlestickSeries.applyOptions({
      upColor: "rgba(0,0,0,0)",
      downColor: "rgba(0,0,0,0)",
      wickUpColor: "rgba(0,0,0,0)",
      wickDownColor: "rgba(0,0,0,0)",
      borderVisible: false,
    });
  }

  chartPriceHeight() {
    const timeScale = this.chart.timeScale();
    const series = this.candlestickSeries;
    const visibleRange = timeScale.getVisibleRange();
    if (!visibleRange || !series) {
      return null;
    }
    // Chart height in pixels
    const chartHeight = this.chart.options().height;
    // Use the series API to convert coordinates to prices
    const topPrice = series.coordinateToPrice(0);
    const bottomPrice = series.coordinateToPrice(chartHeight);
    if (topPrice === undefined || bottomPrice === undefined) {
      return null;
    }
    const high = Math.max(topPrice, bottomPrice);
    const low = Math.min(topPrice, bottomPrice);
    //console.log('High & Low:', high, low);
    return {
      high,
      low,
    };
  }

  ohlcvBounds() {
    const timeScale = this.chart.timeScale();
    const visibleRange = timeScale.getVisibleRange();
    if (!visibleRange) return null;
    const seriesData = this.candlestickSeries.data();
    let high = -Infinity;
    let low = Infinity;
    seriesData.forEach((candle) => {
      // Check if the candle is within the visible time range
      if (candle.time >= visibleRange.from && candle.time <= visibleRange.to) {
        if (candle.high > high) high = candle.high;
        if (candle.low < low) low = candle.low;
      }
    });
    console.log(" high & low ", high, low);
    return { high, low };
  }

  // subscription to worker service
  subscribeToWorker() {
    // market order computation stream
    console.log("worker sub >>>>>>>>>");
    if (!this.dev) {
      this.OrderFlowSignalInstance.subscribe("/compute/data", async (data) => {
        const computeResult = JSON.parse(data.data);
        //console.log('worker data === ', data)
        if (typeof computeResult.result !== "undefined") {
          if (computeResult.result.marketRanges) {
            //  if( computeResult.result.marketRanges>0 ){
            this.marketRanges = [...computeResult.result.marketRanges];
            //  }
            this.domRanges = computeResult.result.domRanges;
            // set last candle ranges?ghgh
          }
          if (computeResult.result.limitRanges) {
            //this.limitRanges = [];
            // if( computeResult.result.limitRanges >0 ){
            this.limitRanges = [...computeResult.result.limitRanges];
            //}
          }
          // update candle market orders
          if (this.currentCandle) {
            this.currentCandleOrders = [...computeResult.result.marketOrders];
          }
          this.OrderFlowSignalInstance.publish({
            topic: "compute/params",
            data: JSON.stringify({
              bounds: {
                ...this.currentBounds,
                mid: {
                  high: this.ohlcv[this.ohlcv.length - 1].high,
                  low: this.ohlcv[this.ohlcv.length - 1].low,
                },
              },
              ohlcv: [], // [...this.ohlcv] not needed there
              symbolChunkSizing: this.symbolChunkSizing,
            }),
          });
        }
      });
    }
  }

  // subscription to stream service
  readFromStream() {
    this.DATA_STREAM.reader
      .read()
      .then(async ({ done, value }) => {
        if (!done) {
          //console.log('stream ',value)
          // ::::::::::: data stream
          // market, limit orders
          if (value.type == "candle-close") {
            // send ohlcv,
            this.setDelta(false);
         

            this.OrderFlowSignalInstance.publish({
              topic: "candle/close",
              data: JSON.stringify({}),
            });
          }
          if (value.type == "dom") {
            this.OrderFlowSignalInstance.publish({
              topic: "dom/add",
              data: JSON.stringify({
                order: value.data,
              }),
            });
          }
          if (value.type == "morders") {
            this.OrderFlowSignalInstance.publish({
              topic: "morder/add",
              data: JSON.stringify({
                order: value.data,
              }),
            });
            // track whales

            const order = value.data;
            order["time"] = this.ohlcv[this.ohlcv.length - 1].time;
            this.whaleDrawer.addOrder(order);
            //
          }
          this.readFromStream();
        }
      })
      .catch((error) => {
        console.error("Error reading from stream:", error);
      });
  }

  async createFootprint(candles) {
    //const ohlcv = this.ohlcv.slice( this.ohlcv.length-this.footprintCutoff, this.ohlcv.length )
    this.ohlcv = candles.slice(
      candles.length - this.footprintCutoff,
      candles.length
    );
    // setInterval(() => {
    //   const used = window.performance?.memory?.usedJSHeapSize;
    //   const memory = window.performance?.memory;
    //   const mb = used ? (used / 1024 / 1024).toFixed(2) : "unsupported";
    //   console.log("[RAM]", mb, "MB");
    // }, 5000);
    //return;

    this.ohlcv = this.ohlcv.map((c) => {
      // const asks = new Array(numRows).fill(0).map(() => Math.floor(Math.random() * 30100000));
      // const bids = new Array(numRows).fill(0).map(() => Math.floor(Math.random() * 100000));
      return {
        ...c,
        asks: [],
        bids: [],
        orders: this.utils.generateMockMarketOrders({
          startPrice: 101000, //c.low,
          endPrice: 103000, //c.high,
          numOrders: 1000,
          tickSize: 0.25,
          minSize: 1,
          maxSize: 4,
        }),
      };
    });
    console.log("orders side", this.ohlcv);
    this.ohlcv = await this.utils.buildMarketOrderRanges(
      this.ohlcv,
      this.symbolChunkSizing
    );

    this.limitOrders = [];
    this.marketOrders = [];
    this.orderflowReady = true;
    console.log(" ohlcv == ", this.ohlcv);
    // Update the position manager with new OHLCV data
    this.positionsM.ohlcv = this.ohlcv;
    this.setupCanvas();
    this.hideOriginalCandles();
    //this.whaleDrawer = new WhaleDrawer(this.ctx);

    //this.setDelta(true);

 
    this.render();
    this.currentBounds = this.chartPriceHeight();
    // this.limitRanges = buildLimitOrderRanges(  this.utils.generateMockOrderBook(103200, 40, 50) ,
    //   this.symbolChunkSizing, low, high
    // );
    //this.ohlcv
    const originalBounds = this.currentBounds;
    let tbounds = {
      high: this.ohlcv[this.ohlcv.length - 1].high,
      low: this.ohlcv[this.ohlcv.length - 1].low,
    };
    //this.currentBounds = tbounds;


    const buildDomStack = (type, orders) => {
      //console.log('...', orders.length)
      //console.log('====', type, orders )
      if (orders.length < 1) {
        return;
      }
      if (type == "markets") {
        // mid
        this.domRanges.markets.mid =
          this.utils.buildOrderRanges(
            orders,
            {
              high: tbounds.high,
              low: tbounds.low,
            },
            this.symbolChunkSizing
          ) || [];
        const topBound = {
          high: this.currentBounds.high,
          low:
            this.domRanges.markets.mid[this.domRanges.markets.mid.length - 1]
              .to + this.symbolChunkSizing,
        };
        const bottomBound = {
          high: this.domRanges.markets.mid[0].from - this.symbolChunkSizing,
          low: this.currentBounds.low,
        };
        // top
        this.domRanges.markets.top =
          this.utils.buildOrderRanges(
            orders,
            {
              high: topBound.high, //this.currentBounds.high,
              low: topBound.low, //tbounds.high
            },
            this.symbolChunkSizing
          ) || [];
        // bottom
        this.domRanges.markets.bottom =
          this.utils.buildOrderRanges(
            orders,
            {
              high: bottomBound.high, // tbounds.low,
              low: bottomBound.low, //this.currentBounds.low
            },
            this.symbolChunkSizing
          ) || [];
      }

      if (type == "limits") {
        // mid
        this.domRanges.limits.mid = this.utils.buildOrderRanges(
          orders,
          {
            high: tbounds.high,
            low: tbounds.low,
          },
          this.symbolChunkSizing
        );
        const topBound = {
          high: this.currentBounds.high,
          low:
            this.domRanges.limits.mid[this.domRanges.limits.mid.length - 1].to +
            this.symbolChunkSizing,
        };
        const bottomBound = {
          high: this.domRanges.limits.mid[0].from - this.symbolChunkSizing,
          low: this.currentBounds.low,
        };
        // top
        this.domRanges.limits.top = this.utils.buildOrderRanges(
          orders,
          {
            high: topBound.high,
            low: topBound.low,
          },
          this.symbolChunkSizing
        );

        // bottom
        this.domRanges.limits.bottom = this.utils.buildOrderRanges(
          orders,
          {
            high: bottomBound.high,
            low: bottomBound.low,
          },
          this.symbolChunkSizing
        );
      }
    };

    if (this.dev) {
      buildDomStack("markets", this.ohlcv[this.ohlcv.length - 1].orders);
      buildDomStack("limits", this.ohlcv[this.ohlcv.length - 1].orders);
      console.log("dom ranges: ", this.domRanges);

      // [ ...topR, ...midR, ...bottomR ];
      // this.marketRanges = this.utils.buildOrderRanges(
      //   this.ohlcv[this.ohlcv.length - 1].orders,
      //   this.currentBounds,
      //   this.symbolChunkSizing
      // );
      // this.utils.buildMarketOrderRanges( this.ohlcv, this.symbolChunkSizing) // this.ohlcv[this.ohlcv.length-1].ranges;
      // this.limitRanges = await this.utils.buildLimitOrderRanges(
      //   this.ohlcv[this.ohlcv.length - 1].orders,
      //   this.symbolChunkSizing,
      //   this.currentBounds.low,
      //   this.currentBounds.high
      // );

      //this.ohlcv[this.ohlcv.length-1].ranges;
      console.log(
        "🎉 mkts - lmts",
        this.marketRanges.length,
        this.limitRanges.length,
        this.marketRanges,
        this.limitRanges
      );
      console.log(
        "🎉 ftpnt ",
        this.ohlcv[this.ohlcv.length - 1].ranges.length,
        this.ohlcv[this.ohlcv.length - 1].ranges
      );
    }

    this.subscribeToWorker();
    let lastTime = 0;
    const targetFPS = 60; // Desired frames per second
    const frameDuration = 1000 / targetFPS; // Duration of one frame in ms
    const draw = async (timestamp) => {
      if (!lastTime) lastTime = timestamp; // Initialize on first call
      tbounds = {
        high: this.ohlcv[this.ohlcv.length - 1].high,
        low: this.ohlcv[this.ohlcv.length - 1].low,
      };
      this.currentBounds = this.chartPriceHeight();
      // since we now depend on current candle
      // this.OrderFlowSignalInstance.publish({
      //   topic: "compute/params",
      //   data: JSON.stringify({
      //     bounds: {
      //       ...this.currentBounds,
      //       mid: {
      //         high: this.ohlcv[this.ohlcv.length - 1].high,
      //         low: this.ohlcv[this.ohlcv.length - 1].low,
      //       },
      //     },
      //     ohlcv: [], // [...this.ohlcv] not needed there
      //     symbolChunkSizing: this.symbolChunkSizing,
      //   }),
      // });
      // if this is set then height will be affected because of high, low
      //this.currentBounds = tbounds;
      // checking for dev update

      if (!this.currentBounds) return;
      const delta = timestamp - lastTime;
      if (delta >= frameDuration) {
        lastTime = timestamp;
        // create the market order ranges for footprint
        const lastCandle = await this.utils.buildMarketOrderRanges(
          [this.ohlcv[this.ohlcv.length - 1]],
          this.symbolChunkSizing
        );
        const ranges = lastCandle[0]["ranges"];
        this.ohlcv[this.ohlcv.length - 1]["ranges"] = [...ranges];
        if (this.dev) {
          // buildDomStack("markets", this.ohlcv[this.ohlcv.length - 1].orders);
          // buildDomStack("limits", this.ohlcv[this.ohlcv.length - 1].orders);
          //  this.utils.buildOrderRanges(
          //   orders,
          //   {
          //     high: tbounds.high,
          //     low: tbounds.low,
          //   },
          //   this.symbolChunkSizing
          // )
        }
        this.render();
        //}
      }
      requestAnimationFrame(draw);
    };
    // Start animation loop
    requestAnimationFrame(draw);

    // Start reading from the stream
    this.readFromStream();
    // test order publish
    if (!this.dev) {
      this.OrderFlowSignalInstance.publish({
        topic: "compute",
        data: JSON.stringify({
          bounds: {
            ...this.currentBounds,
            mid: {
              high: this.ohlcv[this.ohlcv.length - 1].high,
              low: this.ohlcv[this.ohlcv.length - 1].low,
            },
          },
          ohlcv: [...this.ohlcv],
          symbolChunkSizing: this.symbolChunkSizing,
        }),
      });
    }

    this.whaleDrawer = new WhaleDrawer(
      this.whlCtx,
      this.chart,
      this.candlestickSeries
    );


    //initDrawings( this.chart, this.container,  this.whlCtx, this.candlestickSeries );


    if (this.drawingsTools) {
      // this.manager = new ToolManager(this.ovlCanvas, this.ovlCtx);
      // this.manager.registerTool("trendline", TrendlineTool);
      // // // UI buttons
      // document.querySelectorAll("[data-tool]").forEach((btn) => {
      //   btn.addEventListener("click", () => {
      //     this.manager.activateTool(btn.dataset.tool);
      //   });
      // });
    }
  }

  drawCurrentPriceLine(currentPrice) {
    const ctx = this.ctx;
    const y = this.priceToY(currentPrice);
    if (y == null) return;

    // Positioning variables (customize these as needed)
    const pushDownAmount = 22; // Vertical push from price level
    const rightMargin = -1.4; // Space from right edge of canvas
    const labelWidth = 66; // Width of the label box
    const labelHeight = 32; // Height of the label box

    const pushedY = y + pushDownAmount;
    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = this.canvas.width / dpr;
    const lineColor = "#666666"; //"#EB4511";
    const labelBgColor = "#202020"; // "#EB4511";
    const labelTextColor = "#F1F1F1";

    // Candle timing
    const candleInterval = 60 * 5; // 5-minute candles (change as needed)
    const now = Math.floor(Date.now() / 1000);
    const currentCandleTime = now - (now % candleInterval);
    const candleEndTime = currentCandleTime + candleInterval;
    const secondsLeft = Math.max(0, candleEndTime - now);

    ctx.save();

    // Horizontal price line
    ctx.beginPath();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.5;
    ctx.moveTo(0, pushedY);
    ctx.lineTo(canvasWidth, pushedY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Label positioning
    const labelX = canvasWidth - labelWidth - rightMargin; // Now uses rightMargin
    const labelY = pushedY - labelHeight / 2;

    // Label background
    ctx.fillStyle = labelBgColor;
    ctx.fillRect(labelX, labelY, labelWidth, labelHeight);

    // Price text (top line of label)
    ctx.fillStyle = labelTextColor;
    ctx.font = "bold 9.8px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      currentPrice.toLocaleString(),
      labelX + labelWidth / 2,
      labelY + labelHeight / 2 - 8
    );

    // Countdown text (bottom line of label)
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    const countdownText = `${minutes}:${seconds.toString().padStart(2, "0")}`;

    ctx.font = "9px monospace";
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.fillText(
      countdownText,
      labelX + labelWidth / 2,
      labelY + labelHeight / 2 + 8
    );

    ctx.restore();
  }

  drawDomCurrentPriceLine(currentPrice) {
    const ctx = this.ctx;
    const y = this.priceToY(currentPrice);
    if (y == null) return;

    // Positioning variables (customize these as needed)
    const pushDownAmount = 22; // Vertical push from price level
    const rightMargin = -1.4; // Space from right edge of canvas
    const labelWidth = 66; // Width of the label box
    const labelHeight = 32; // Height of the label box

    const pushedY = y + pushDownAmount;
    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = this.canvas.width / dpr;
    const lineColor = "#EB4511";
    const labelBgColor = "#202020"; // "#EB4511";
    const labelTextColor = "#F1F1F1";

    // Candle timing
    const candleInterval = 60 * 5; // 5-minute candles (change as needed)
    const now = Math.floor(Date.now() / 1000);
    const currentCandleTime = now - (now % candleInterval);
    const candleEndTime = currentCandleTime + candleInterval;
    const secondsLeft = Math.max(0, candleEndTime - now);

    ctx.save();

    const dsx = this.timeToX( this.ohlcv[this.ohlcv.length-1].time);
    // Horizontal price line
    ctx.beginPath();
    //ctx.setLineDash([16, 4]);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    ctx.moveTo(dsx+50, pushedY);
    ctx.lineTo(canvasWidth-170, pushedY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Label positioning
    // const labelX = canvasWidth - labelWidth - rightMargin; // Now uses rightMargin
    // const labelY = pushedY - labelHeight / 2;

    const labelX = dsx+100; // Now uses rightMargin
    const labelY = pushedY - (labelHeight / 2) +20;

    // Label background
    ctx.fillStyle = labelBgColor;
    ctx.fillRect(labelX, labelY, labelWidth, labelHeight);

    // Price text (top line of label)
    ctx.fillStyle = labelTextColor;
    ctx.font = "bold 9.8px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      currentPrice.toLocaleString(),
      labelX + labelWidth / 2,
      labelY + labelHeight / 2 - 8
    );


    ctx.restore();
  }





  timeToX(time) {
    const logical = this.chart.timeScale().timeToCoordinate(time);
    return logical;
  }

  priceToY(price) {
    return this.candlestickSeries.priceToCoordinate(price) || 0;
  }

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

  // bid and ask print
  drawCandleFootprint(x, candle, params) {
    const { candleWidth, wickTop, wickHeight } = params;
    const ctx = this.ctx;
    const textColor = this.utils.colors[this.theme].textPrimary;
    const textSecondaryColor = this.utils.colors[this.theme].textSecondary;
    const colPadding = 2;
    const colWidth = (candleWidth - colPadding) / 2;

    if (!candle.ranges) return;
    const numRows = candle.ranges.length;
    const rowHeight = wickHeight / numRows;
    const ranges = [...candle.ranges].reverse();

    let volumesLeft = [],
      volumesRight = [],
      totalVolumes = [];
    for (let j = 0; j < ranges.length; j++) {
      const order = ranges[j];
      const bid = order.bid ?? 0;
      const ask = order.ask ?? 0;
      volumesLeft.push(bid);
      volumesRight.push(ask);
      totalVolumes.push(bid + ask);
    }
    volumesLeft.reverse();
    volumesRight.reverse();
    totalVolumes.reverse();

    // Detect imbalances
    const imbalanceCols = {
      bids: [],
      asks: [],
    };
    for (let i = 0; i < volumesLeft.length; i++) {
      imbalanceCols.bids.push({ imb: false, size: 0 });
      imbalanceCols.asks.push({ imb: false, size: 0 });
    }
    for (let i = 0; i < volumesLeft.length; i++) {
      const bid = volumesLeft[i];
      const ask = volumesRight[i + 1]; // Compare with next level's ask
      let bidIsImbalance = bid > ask * 2.5;
      let askIsImbalance = ask > bid * 2.5;
      if (i == 0 || ask == 0) {
        askIsImbalance = false;
      }
      imbalanceCols.bids[i] = { imb: bidIsImbalance, size: bid };
      if (i < volumesLeft.length) {
        imbalanceCols.asks[i + 1] = { imb: askIsImbalance, size: ask };
      }
    }

    const maxVolume = Math.max(...totalVolumes, 1);
    const pocIndex = totalVolumes.indexOf(maxVolume);

    const clusterIndices = totalVolumes
      .map((v, i) => ({ v, i }))
      .sort((a, b) => b.v - a.v)
      .slice(0, 2)
      .map((obj) => obj.i);

    ctx.font = "9px monospace";
    ctx.textBaseline = "middle";

    // Imbalance colors
    const aimbalanceColor = "#06D6A0"; // Ask imbalance color
    const bimbalanceColor = "rgba(235, 93, 62, 1)"; // Bid imbalance color

    for (let i = 0; i < numRows; i++) {
      const rowTop = wickTop + (numRows - 1 - i) * rowHeight;
      const innerTop = rowTop;
      const innerHeight = rowHeight - this.rowMargin;

      const bidVol = volumesLeft[i] ?? 0;
      const askVol = volumesRight[i] ?? 0;
      const levelVol = bidVol + askVol;
      const bidRatio = bidVol / maxVolume;
      const askRatio = askVol / maxVolume;
      const bidBarWidth = colWidth * Math.min(1, bidRatio);
      const askBarWidth = colWidth * Math.min(1, askRatio);

      ctx.fillStyle = "rgba(72,169,166,0.5)";
      ctx.fillRect(
        x - candleWidth / 2 + colWidth - bidBarWidth,
        innerTop,
        bidBarWidth,
        innerHeight
      );
      ctx.fillStyle = "rgba(230, 57, 70, 0.24)";
      ctx.fillRect(
        x - candleWidth / 2 + colWidth + colPadding,
        innerTop,
        askBarWidth,
        innerHeight
      );

      // Set text colors based on imbalance
      const bidTextColor = imbalanceCols.bids[i].imb
        ? bimbalanceColor
        : bidVol < 1
        ? textSecondaryColor
        : textColor;
      const askTextColor = imbalanceCols.asks[i].imb
        ? aimbalanceColor
        : askVol < 1
        ? textSecondaryColor
        : textColor;

      ctx.fillStyle = bidTextColor;
      ctx.textAlign = "right";
      ctx.fillText(
        this.utils.formatVolume(bidVol),
        x - candleWidth / 2 + colWidth - 2,
        rowTop + rowHeight / 2
      );

      ctx.fillStyle = askTextColor;
      ctx.textAlign = "right";
      ctx.fillText(
        this.utils.formatVolume(askVol),
        x - candleWidth / 2 + colWidth * 2 + colPadding - 2,
        rowTop + rowHeight / 2
      );

      // Cluster Borders: Final fix for clean shared edge
      if (clusterIndices.includes(i)) {
        const borderX = x - candleWidth / 2 + 0.5;
        const borderY = rowTop + 0.5;
        const borderW = candleWidth - 1;
        const borderH = rowHeight - 1;

        const isClusterBelow = clusterIndices.includes(i - 1);
        const isClusterAbove = clusterIndices.includes(i + 1);

        ctx.save();
        ctx.strokeStyle = this.utils.colors[this.theme].highVColor;
        ctx.lineWidth = 0.8;
        ctx.beginPath();

        if (!isClusterAbove) {
          ctx.moveTo(borderX, borderY);
          ctx.lineTo(borderX + borderW, borderY);
        }

        ctx.moveTo(borderX, borderY + borderH);
        ctx.lineTo(borderX + borderW, borderY + borderH);

        ctx.moveTo(borderX, borderY);
        ctx.lineTo(borderX, borderY + borderH);

        ctx.moveTo(borderX + borderW, borderY);
        ctx.lineTo(borderX + borderW, borderY + borderH);

        ctx.stroke();
        ctx.restore();
      }

      if (i === pocIndex) {
        ctx.fillStyle = "rgba(128, 128, 128, 0.1)";
        ctx.fillRect(x - candleWidth / 2, rowTop, candleWidth, rowHeight);
      }
    }

    const total = totalVolumes.reduce((sum, v) => sum + v, 0);
    const delta = volumesRight.reduce((a, v, i) => a + v - volumesLeft[i], 0);
    const labelY = wickTop + wickHeight + 10;
    const deltaColor = delta >= 0 ? "#1cb454" : "#e11d48";
    ctx.font = "10px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#999";
    ctx.fillText(`Σ ${this.utils.formatDelta(total)}`, x, labelY);
    ctx.fillStyle = deltaColor;
    ctx.fillText(`Δ ${this.utils.formatDelta(delta)}`, x, labelY + 14);
  }

  drawVolumeDeltaFootprint(x, candle, params) {
    const { candleWidth, wickTop, wickHeight } = params;
    const ctx = this.ctx;
    const textColor = this.utils.colors[this.theme].textPrimary;
    const textSecondaryColor = this.utils.colors[this.theme].textSecondary;

    const rowPadding = 2;
    const deltaColWidth = 40;
    const volColWidth = candleWidth - deltaColWidth - rowPadding;

    if (!candle.ranges || !candle.ranges.length) return;

    const numRows = candle.ranges.length;
    const rowHeight = wickHeight / numRows;
    const ranges = [...candle.ranges].reverse();

    const volumesLeft = []; // Bid
    const volumesRight = []; // Ask
    const deltas = [];
    const totalVolPerRow = [];

    for (let j = 0; j < ranges.length; j++) {
      const bid = ranges[j].bid ?? 0;
      const ask = ranges[j].ask ?? 0;
      const total = bid + ask;
      volumesLeft.push(bid);
      volumesRight.push(ask);
      deltas.push(ask - bid); // ✅ Standard delta (buy pressure)
      totalVolPerRow.push(total);
    }

    volumesLeft.reverse();
    volumesRight.reverse();
    deltas.reverse();
    totalVolPerRow.reverse();

    const maxBid = Math.max(...volumesLeft, 1);
    const maxAsk = Math.max(...volumesRight, 1);
    const maxVol = Math.max(maxBid, maxAsk, 1);
    const totalVolume = totalVolPerRow.reduce((a, b) => a + b, 0);
    const maxRowVolume = Math.max(...totalVolPerRow);
    const maxVolRowIndex = totalVolPerRow.findIndex((v) => v === maxRowVolume);

    // 🔹 Colors
    const bidColor = "rgba(72,169,166,0.7)";
    const askColor = "rgba(230,57,70,0.7)";
    const posDeltaColor = "#06D6A0"; // Buy dominance = green
    const negDeltaColor = "#EF476F"; // Sell dominance = red
    const neutralColor = "#888888";

    const highlightColor = "rgba(100, 160, 255, 0.1)";
    const maxHighlightColor = "rgba(200, 120, 255, 0.15)";
    const highlightThreshold = totalVolume * 0.25;

    ctx.font = "9px monospace";
    ctx.textBaseline = "middle";

    for (let i = 0; i < numRows; i++) {
      const rowVol = totalVolPerRow[i];
      const bidVol = volumesLeft[i];
      const askVol = volumesRight[i];
      const delta = deltas[i];
      const rowTop = wickTop + (numRows - 1 - i) * rowHeight;
      const innerHeight = rowHeight - this.rowMargin;

      // 🔸 Highlight high volume rows — only if volume > 0
      if (rowVol > 0) {
        if (i === maxVolRowIndex) {
          ctx.fillStyle = maxHighlightColor;
          ctx.fillRect(x - candleWidth / 2, rowTop, candleWidth, innerHeight);
        } else if (rowVol > highlightThreshold) {
          ctx.fillStyle = highlightColor;
          ctx.fillRect(x - candleWidth / 2, rowTop, candleWidth, innerHeight);
        }
      }

      // 🔸 Volume bars (bid on left, ask on right)
      const bidWidth = volColWidth * (bidVol / maxVol);
      const askWidth = volColWidth * (askVol / maxVol);

      ctx.fillStyle = bidColor;
      ctx.fillRect(x - candleWidth / 2, rowTop, bidWidth, innerHeight);

      ctx.fillStyle = askColor;
      ctx.fillRect(
        x - candleWidth / 2 + bidWidth,
        rowTop,
        askWidth,
        innerHeight
      );

      // 🔸 Volume text
      ctx.fillStyle = textColor;
      ctx.textAlign = "left";
      ctx.fillText(
        this.utils.formatVolume(rowVol),
        x - candleWidth / 2 + 4,
        rowTop + rowHeight / 2
      );

      // 🔸 Delta text
      ctx.textAlign = "right";
      ctx.fillStyle =
        delta > 0 ? posDeltaColor : delta < 0 ? negDeltaColor : neutralColor;

      ctx.fillText(
        delta !== 0
          ? `${delta > 0 ? "+" : ""}${this.utils.formatDelta(delta)}`
          : "0",
        x - candleWidth / 2 + volColWidth + deltaColWidth - 4,
        rowTop + rowHeight / 2
      );

      // 🔸 Row separator
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x - candleWidth / 2, rowTop + innerHeight);
      ctx.lineTo(x + candleWidth / 2, rowTop + innerHeight);
      ctx.stroke();
    }

    // 🔸 Summary at bottom
    const netDelta = deltas.reduce((a, b) => a + b, 0);
    const labelY = wickTop + wickHeight + 10;
    const deltaColor = netDelta >= 0 ? posDeltaColor : negDeltaColor;

    ctx.font = "10px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    ctx.fillStyle = textColor;
    ctx.fillText(`Σ ${this.utils.formatVolume(totalVolume)}`, x, labelY);

    ctx.fillStyle = deltaColor;
    ctx.fillText(`Δ ${this.utils.formatDelta(netDelta)}`, x, labelY + 14);
  }

  async drawDOM() {
    const offset = 120;
    const width = 100;
    const ctx = this.ctx;
    const bounds = this.currentBounds;

    if (!bounds) return;
    let { high, low } = bounds;

    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh === null || yLow === null) return;

    // The visible top position (without any offset)
    const visibleTop = Math.min(yHigh, yLow);
    // Your push down amount (22px)
    const pushDown = 22;
    // Where content actually starts
    const contentTop = visibleTop + pushDown;
    // Visible height
    const visibleHeight = Math.abs(yHigh - yLow);

    let limitRanges = [...this.limitRanges].reverse();
    const numRows = limitRanges.length;
    if (numRows === 0) return;

    // Calculate row height based on visible area
    const rowHeight = visibleHeight / numRows;
    const barMargin = 1;
    const barHeight = rowHeight - barMargin;

    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = this.canvas.width / dpr;
    const x = canvasWidth - offset;

    // Column layout
    const colPadding = 4;
    const colTotal = width - colPadding * 2;
    const colWide = colTotal * 0.5;
    const colX = [
      x - width / 2 + colPadding, // Bid
      x - width / 2 + colPadding + colWide + colPadding, // Ask
    ];

    // Colors
    const bidColor = "rgba(58,134,255,0.5)";
    const askColor = "rgba(230, 57, 70, 0.5)";
    const textColor = this.utils.colors[this.theme].domTextPrimary;
    const bgBidCol = this.utils.colors[this.theme].activeDOM;
    const bgAskCol = this.utils.colors[this.theme].activeDOM;
    const labelColor = this.utils.colors[this.theme].textSecondary;
    const borderColor =
      this.utils.colors[this.theme].borderPrimary || "#404040";

    ctx.font = " 10px sans-serif";
    ctx.textBaseline = "alphabetic"; // Changed to better control vertical position
    ctx.textAlign = "center";

    // Position labels with proper spacing
    const labelY = visibleTop + pushDown / 2;
    const labelBottomPadding = 4; // Space between text and border
    const borderY = labelY + labelBottomPadding + 2; // Position border below text with spacing

    // Calculate text metrics for precise positioning
    const textMetricsBid = ctx.measureText("BID");
    const textMetricsAsk = ctx.measureText("ASK");
    const textHeight =
      textMetricsBid.actualBoundingBoxAscent +
      textMetricsBid.actualBoundingBoxDescent;

    // BID label with properly spaced bottom border
    ctx.fillStyle = labelColor;
    ctx.fillText(
      "BID",
      colX[0] + colWide / 2,
      labelY - textHeight / 2 + labelBottomPadding
    );

    // BID bottom border
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(colX[0], borderY);
    ctx.lineTo(colX[0] + colWide, borderY);
    ctx.stroke();

    // ASK label with properly spaced bottom border
    ctx.fillStyle = labelColor;
    ctx.fillText(
      "ASK",
      colX[1] + colWide / 2,
      labelY - textHeight / 2 + labelBottomPadding
    );

    // ASK bottom border
    ctx.beginPath();
    ctx.moveTo(colX[1], borderY);
    ctx.lineTo(colX[1] + colWide, borderY);
    ctx.stroke();

    // 2. First fill the extended background area
    ctx.fillStyle = bgBidCol;
    ctx.fillRect(colX[0], visibleTop, colWide, visibleHeight);
    ctx.fillStyle = bgAskCol;
    ctx.fillRect(colX[1], visibleTop, colWide, visibleHeight);

    // 3. Create clipping mask for just the visible area
    ctx.save();
    ctx.beginPath();
    ctx.rect(colX[0], visibleTop, width, visibleHeight);
    ctx.clip();

    // 4. Draw all rows (some may be above visible area)
    const MAX_VOLUME = 1_000_000_000 // 10_000_000_000;
    ctx.font = "9px monospace";
    ctx.textBaseline = "middle";

    for (let i = 0; i < numRows; i++) {
      const limit = limitRanges[i];
      const bid = limit.bid || 0;
      const ask = limit.ask || 0;

      // Position rows with the push down offset
      const y = contentTop + i * rowHeight + barMargin / 2;

      const bidW = Math.max(
        Math.min(bid / MAX_VOLUME, 1) * colWide,
        bid > 0 ? 2 : 0
      );
      const askW = Math.max(
        Math.min(ask / MAX_VOLUME, 1) * colWide,
        ask > 0 ? 2 : 0
      );

      // Draw bid
      ctx.fillStyle = bidColor;
      ctx.fillRect(colX[0] + colWide - bidW, y, bidW, barHeight);
      ctx.fillStyle = textColor;
      ctx.textAlign = "right";
      const bidV = bid > 0 ? this.utils.formatVolume(bid) : "";
      ctx.fillText(bidV, colX[0] + colWide - 2, y + barHeight / 2);

      // Draw ask
      ctx.fillStyle = askColor;
      ctx.fillRect(colX[1], y, askW, barHeight);
      ctx.fillStyle = textColor;
      ctx.textAlign = "left";
      const askV = ask > 0 ? this.utils.formatVolume(ask) : "";
      ctx.fillText(askV, colX[1] + 3, y + barHeight / 2);
    }

    // 5. Restore clipping
    ctx.restore();
  }

  // Helper function to draw rounded rectangles
  drawRoundedRect(x, y, width, height, radius) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  async drawDomStack(stage, high, low) {
    const offset = 178;
    const width = 190;
    const ctx = this.ctx;
    const chunkSize = this.symbolChunkSizing;
    const bounds = this.currentBounds;
    if (!bounds) return;
    //let { high, low } = bounds;

    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh === null || yLow === null) return;
    const rectTop = Math.min(yHigh, yLow) + 22; //+ this.domTop;
    const rectHeight = Math.abs(yHigh - yLow); // this.domTop;

    let limitRanges = []; // [...this.limitRanges];
    let marketRanges = []; // [...this.marketRanges];

    // allow the sleeping dog lie 🙏🏼
    if (stage == "top") {
      if (typeof this.domRanges.limits.top !== "undefined") {
        limitRanges = [...this.domRanges.limits.top];
      }
      if (typeof this.domRanges.markets.top !== "undefined") {
        marketRanges = [...this.domRanges.markets.top];
      }
    }

    if (stage == "mid") {
      if (typeof this.domRanges.limits.mid !== "undefined") {
        limitRanges = [...this.domRanges.limits.mid];
      }
      if (typeof this.domRanges.markets.mid !== "undefined") {
        marketRanges = [...this.domRanges.markets.mid];
      }
    }

    if (stage == "bottom") {
      if (typeof this.domRanges.limits.bottom !== "undefined") {
        limitRanges = [...this.domRanges.limits.bottom];
      }
      if (typeof this.domRanges.markets.bottom !== "undefined") {
        marketRanges = [...this.domRanges.markets.bottom];
      }
    }

    if (limitRanges.length > 0) {
      limitRanges = [...limitRanges.reverse()];
    }
    if (marketRanges.length > 0) {
      marketRanges = [...marketRanges.reverse()];
    }

    const numRows = limitRanges.length;
    if (numRows === 0 || limitRanges.length !== numRows) return;
    const rowHeight = rectHeight / numRows;
    const barMargin = this.rowMargin;
    const barHeight = rowHeight - barMargin;
    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = this.canvas.width / dpr;
    const x = canvasWidth - offset;
    // Column layout inside rectangle
    const colPadding = 4;
    const colTotal = width - colPadding * 2;
    const colWide = colTotal * 0.32; // slightly less than before
    const colNarrow = colTotal * 0.18 * 1.2; // Increased by 20% (from 0.18 to 0.216)
    const colGap = colTotal * 0.01;
    const colX = [];
    colX[0] = x - width / 2 + colPadding; // Limit Bid
    colX[1] = colX[0] + colWide + colGap; // Market Sell
    colX[2] = colX[1] + colNarrow + colGap; // Market Buy
    colX[3] = colX[2] + colNarrow + colGap; // Limit Ask

    // Colors
    const bidColor = `rgba(49, 47, 47, 0.88)`; // "rgba(58,134,255,0.0)"; //
    const askColor = `rgba(49, 47, 47, 0.88)`; // "rgba(230, 57, 70, 0.0)"; // "rgba(230, 57, 70, 0.5)"
    const sellColor = "rgba(255,0,0,0.7)";
    const buyColor = "rgba(0,255,0,0.4)";
    const textColor = this.utils.colors[this.theme].domTextPrimary;
    const bgSellCol = "rgba(193, 102, 107, 0.0)";
    const bgBuyCol = "rgba(72, 169, 166, 0.0)";
    const bgBidCol = "rgba(58, 134, 255, 0.30)"; // Light blue background for bid column
    const bgAskCol = "rgba(230, 57, 70, 0.30)"; // Light red background for ask column

    // Backgrounds behind all columns
    ctx.fillStyle = bgBidCol;
    ctx.fillRect(colX[0], rectTop, colWide, rectHeight);

    ctx.fillStyle = bgSellCol;
    ctx.fillRect(colX[1], rectTop, colNarrow, rectHeight);

    ctx.fillStyle = bgBuyCol;
    ctx.fillRect(colX[2], rectTop, colNarrow, rectHeight);

    ctx.fillStyle = bgAskCol;
    ctx.fillRect(colX[3], rectTop, colWide, rectHeight);

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "rgba(193, 102, 107, 0.82)";
    ctx.lineWidth = 2;
    ctx.moveTo(colX[2] - 1.8, rectTop);
    ctx.lineTo(colX[2] - 1.8, rectTop + rectHeight);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(colX[2] + 1.8, rectTop);
    ctx.lineTo(colX[2] + 1.8, rectTop + rectHeight);
    ctx.strokeStyle = "rgba(72, 169, 166, 0.82)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();

    const MAX_VOLUME = 10_000_000_000;

    ctx.font = "9px monospace";
    ctx.textBaseline = "middle";
    for (let i = 0; i < numRows; i++) {
      const limit = limitRanges[i] || {};
      const market = marketRanges[i] || {};
      const price = limit.price;
      const bid = limit.bid || 0;
      const ask = limit.ask || 0;
      const marketSell = market.bid || 0;
      const marketBuy = market.ask || 0;
      const y = rectTop + i * rowHeight + barMargin / 2;

      const bidW = Math.max(
        Math.min(bid / MAX_VOLUME, 1) * colWide,
        bid > 0 ? 2 : 0
      );
      const askW = Math.max(
        Math.min(ask / MAX_VOLUME, 1) * colWide,
        ask > 0 ? 2 : 0
      );
      const sellW = Math.max(
        Math.min(marketSell / MAX_VOLUME, 1) * colNarrow,
        marketSell > 0 ? 2 : 0
      );
      const buyW = Math.max(
        Math.min(marketBuy / MAX_VOLUME, 1) * colNarrow,
        marketBuy > 0 ? 2 : 0
      );

      // Limit Bid (bar on top of background)
      ctx.fillStyle = bidColor;
      ctx.fillRect(colX[0] + colWide - bidW, y, bidW, barHeight);
      ctx.fillStyle = textColor; // this.utils.colors[this.theme].domPassiveText;
      ctx.textAlign = "right";
      const bidV = bid > 0 ? this.utils.formatVolume(bid) : "";
      ctx.fillText(bidV, colX[0] + colWide - 2, y + barHeight / 2);
      // Market Sell
      ctx.fillStyle = sellColor;
      ctx.fillRect(colX[1], y, sellW, barHeight);
      ctx.fillStyle = textColor;
      ctx.textAlign = "left";
      const sellV = marketSell > 0 ? this.utils.formatVolume(marketSell) : "";
      ctx.fillText(sellV, colX[1] + 3, y + barHeight / 2);
      // Market Buy
      ctx.fillStyle = buyColor;
      ctx.fillRect(colX[2], y, buyW, barHeight);
      ctx.fillStyle = textColor;
      ctx.textAlign = "left";
      const buyV = marketBuy > 0 ? this.utils.formatVolume(marketBuy) : "";
      ctx.fillText(buyV, colX[2] + 3, y + barHeight / 2);
      // Limit Ask (bar on top of background)
      ctx.fillStyle = askColor;
      ctx.fillRect(colX[3], y, askW, barHeight);
      ctx.fillStyle = textColor; // this.utils.colors[this.theme].domPassiveText;
      ctx.textAlign = "left";
      const askV = ask > 0 ? this.utils.formatVolume(ask) : "";
      ctx.fillText(askV, colX[3] + 3, y + barHeight / 2);
    }
  }

  drawVolumeProfile({ topOffset = 0 } = {}) {
    const ctx = this.ctx;
    const candles = this.ohlcv;
    const bounds = this.currentBounds;
    const dpr = window.devicePixelRatio || 1;

    if (!candles?.length || !bounds) return;
    const { high, low } = bounds;
    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh == null || yLow == null) return;

    // Calculate proper row height based on symbol chunk size
    const priceRange = high - low;
    const symbolChunkSize = this.symbolChunkSizing / 2;
    const numRows = Math.ceil(priceRange / symbolChunkSize);
    const rowHeight = (yLow - yHigh) / numRows;
    const barHeight = rowHeight - this.rowMargin;

    const visibleTop = Math.min(yHigh, yLow);
    const visibleBottom = Math.max(yHigh, yLow);
    const profileLeftX = 0;
    const profileWidth = 132;

    // Colors
    const bidColor = "rgba(72,169,166,0.7)"; // Greenish for bids
    const askColor = "rgba(230,57,70,0.7)"; // Red for asks
    const minorBarColor = "#cccccc";
    const pocColor = "rgba(255, 215, 0, 0.5)";
    const textColor = this.utils.colors[this.theme]?.textPrimary || "#bbb";

    // Zones styling
    const zoneStyles = {
      demand: {
        fill: "rgba(72,169,166,0.22)",
        fillRight: "rgba(72,169,166,0.08)",
      },
      supply: {
        fill: "rgba(230,57,70,0.22)",
        fillRight: "rgba(230,57,70,0.08)",
      },
    };

    // Aggregate volumes and deltas per price bucket
    const bidBuckets = new Map();
    const askBuckets = new Map();
    const deltaMap = new Map();

    // Create price buckets based on symbol chunk size
    for (let price = low; price <= high; price += symbolChunkSize) {
      bidBuckets.set(price, 0);
      askBuckets.set(price, 0);
      deltaMap.set(price, 0);
    }

    // Distribute candle ranges to the nearest bucket
    for (const c of candles) {
      if (!c.ranges || c.high == null || c.low == null) continue;
      const step = (c.high - c.low) / c.ranges.length;

      c.ranges.forEach((r, i) => {
        const bidVol = r.bid || 0;
        const askVol = r.ask || 0;
        if (!bidVol && !askVol) return;
        const price = c.low + step * i;
        if (price < low || price > high) return;

        // Find nearest bucket
        const bucketPrice =
          Math.round(price / symbolChunkSize) * symbolChunkSize;
        bidBuckets.set(
          bucketPrice,
          (bidBuckets.get(bucketPrice) || 0) + bidVol
        );
        askBuckets.set(
          bucketPrice,
          (askBuckets.get(bucketPrice) || 0) + askVol
        );
        deltaMap.set(
          bucketPrice,
          (deltaMap.get(bucketPrice) || 0) + (bidVol - askVol)
        );
      });
    }

    if (!bidBuckets.size) return;

    // Sort prices top-down
    const prices = [...bidBuckets.keys()].sort((a, b) => b - a);
    const maxBidVol = Math.max(...bidBuckets.values(), 1);
    const maxAskVol = Math.max(...askBuckets.values(), 1);
    const maxVol = Math.max(maxBidVol, maxAskVol);

    // Compute POC, VAH, VAL
    let pocPrice = null,
      pocVol = 0;
    for (const [p, v] of bidBuckets) {
      const totalVol = (bidBuckets.get(p) || 0) + (askBuckets.get(p) || 0);
      if (totalVol > pocVol) {
        pocVol = totalVol;
        pocPrice = p;
      }
    }
    const totalVol = [...prices].reduce(
      (sum, p) => sum + (bidBuckets.get(p) || 0) + (askBuckets.get(p) || 0),
      0
    );
    const sortedByVol = [...prices]
      .map((p) => [p, (bidBuckets.get(p) || 0) + (askBuckets.get(p) || 0)])
      .sort((a, b) => b[1] - a[1]);
    let cum = 0,
      cut = new Set();
    for (const [p, v] of sortedByVol) {
      cum += v;
      cut.add(p);
      if (cum >= totalVol * 0.7) break;
    }
    const vah = Math.max(...cut),
      val = Math.min(...cut);

    // Identify dominant demand/supply levels
    const threshold = maxVol * 0.15;
    const zones = prices
      .filter((p) => bidBuckets.get(p) + askBuckets.get(p) >= threshold)
      .map((p) => ({
        price: p,
        bidVol: bidBuckets.get(p) || 0,
        askVol: askBuckets.get(p) || 0,
        delta: deltaMap.get(p) || 0,
      }))
      .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));

    const demandZones = zones
      .filter((z) => z.delta > 0)
      .slice(0, 3)
      .map((z) => z.price);
    const supplyZones = zones
      .filter((z) => z.delta < 0)
      .slice(0, 3)
      .map((z) => z.price);

    const canvasWidth = this.canvas.width / dpr;

    // Render zones
    const drawZone = (price, type) => {
      const y = this.priceToY(price) + topOffset;
      const h = rowHeight;
      const style = zoneStyles[type];
      ctx.fillStyle = style.fill;
      ctx.fillRect(profileLeftX, y - h / 2, profileWidth + 100, h);
      ctx.fillStyle = style.fillRight;
      ctx.fillRect(
        profileLeftX + profileWidth + 100,
        y - h / 2,
        canvasWidth - (profileLeftX + profileWidth + 100),
        h
      );
      ctx.fillStyle = textColor;
      ctx.font = "8px monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(
        type === "demand" ? "Demand" : "Supply",
        profileLeftX + 130,
        y
      );
    };
    demandZones.forEach((p) => drawZone(p, "demand"));
    supplyZones.forEach((p) => drawZone(p, "supply"));

    // Draw volume bars
    ctx.save();
    ctx.font = "9px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const gap = 0.8;
    for (const price of prices) {
      const y = this.priceToY(price);
      if (y == null || y < visibleTop || y > visibleBottom) continue;
      const y0 = y + topOffset;
      const bidVol = bidBuckets.get(price) || 0;
      const askVol = askBuckets.get(price) || 0;
      const totalVol = bidVol + askVol;
      const bidLen = Math.max(2, (bidVol / maxVol) * profileWidth);
      const askLen = Math.max(2, (askVol / maxVol) * profileWidth);
      const delta = deltaMap.get(price) || 0;
      const ratio = delta / totalVol;
      const isPOC = price === pocPrice;
      const isMinor = totalVol < threshold;
      const barY = y0 - barHeight / 2 + gap / 2;
      const barH = barHeight - gap;

      // Draw bid and ask bars side by side
      if (!isMinor && !isPOC) {
        // Bid bar (left)
        ctx.fillStyle = bidColor;
        ctx.fillRect(profileLeftX, barY, bidLen, barH);

        // Ask bar (right of bid bar)
        ctx.fillStyle = askColor;
        ctx.fillRect(profileLeftX + bidLen, barY, askLen, barH);
      } else {
        // Minor or POC bars (combined)
        ctx.fillStyle = isPOC ? pocColor : minorBarColor;
        ctx.fillRect(profileLeftX, barY, bidLen + askLen, barH);
      }

      // Border
      ctx.save();
      ctx.strokeStyle = "#101010";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(profileLeftX, barY + barH);
      ctx.lineTo(profileLeftX + bidLen + askLen, barY + barH);
      ctx.stroke();
      ctx.restore();

      // Label
      if (!isMinor && bidLen + askLen > profileWidth * 0.6) {
        ctx.fillStyle = textColor;
        ctx.fillText(
          `${this.utils.formatVolume(bidVol)} | ${this.utils.formatVolume(
            askVol
          )}`,
          profileLeftX + bidLen + askLen + 4,
          y0
        );
      }
    }

    // Draw POC, VAH, VAL lines
    const drawLine = (price, dash, color) => {
      const y = this.priceToY(price) + topOffset;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(profileLeftX - 4, y);
      ctx.lineTo(profileLeftX + profileWidth + 100, y);
      ctx.stroke();
    };
    if (pocPrice) drawLine(pocPrice, [2, 2], "rgba(255,255,0,0.4)");
    if (vah) drawLine(vah, [2, 2], "rgba(0,255,0,0.4)");
    if (val) drawLine(val, [2, 2], "rgba(255,0,0,0.4)");

    ctx.setLineDash([]);
    ctx.restore();
  }

  drawBarContainer(ctx, x, candle) {
    const candleWidth = this.footprintBgWidth;
    // const y_high = this.candlestickSeries.priceToCoordinate(candle.high);
    // const y_low = this.candlestickSeries.priceToCoordinate(candle.low);
    const y_high = this.priceToY(candle.high);
    const y_low = this.priceToY(candle.low);
    if (y_high == null || y_low == null) return;
    const wickTop = y_high + this.wickTop;
    const wickHeight = y_low - y_high;
    if (this.footprintMode == "bid_ask") {
      // bid , ask candles
      this.drawCandleFootprint(x, candle, {
        candleWidth: candleWidth,
        wickTop,
        wickHeight,
      });
    } else {
      // thi is not working well with dev mode i dont know why
      this.drawVolumeDeltaFootprint(x, candle, {
        candleWidth: candleWidth,
        wickTop,
        wickHeight,
      });
    }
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

    // '#1cb454' : 'rgba(255, 82, 82, 1)';
    ctx.strokeStyle = isGreen
      ? "rgba(129, 214, 166, 1)"
      : "rgba(255, 82, 82, 1)";
    ctx.lineWidth = 0.5;
    ctx.moveTo(x - this.miniCandleShiftX, y_high + shiftY);
    ctx.lineTo(x - this.miniCandleShiftX, y_low + shiftY);
    ctx.stroke();
    // Body
    // '#1cb454' : '#e11d48';
    ctx.fillStyle = isGreen ? "rgba(19, 243, 194, 1)" : "rgba(235, 94, 122,1)";
    const bodyTop = Math.min(y_open, y_close) + shiftY;
    const bodyHeight = Math.abs(y_close - y_open);
    ctx.fillRect(
      x - this.miniCandleShiftX - candleWidth,
      bodyTop,
      candleWidth * 2.2,
      bodyHeight
    );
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
      if (
        x - this.miniCandleShiftX + 4 < 0 ||
        x - this.miniCandleShiftX - 4 > width
      )
        continue;
      this.drawMiniCandle(this.ctx, x, candle);
    }
    //this.ctx = this.resizeCanvasToDisplaySize(this.canvas);
    //console.log('this.ohlcv orders', this.ohlcv)
  }

  drawNewsAnnotations(newsItems) {
    newsItems = this.newsItems;
    // Create news annotations container if it doesn't exist
    let annotationsContainer = this.container.querySelector(
      ".news-annotations-container"
    );
    if (!annotationsContainer) {
      annotationsContainer = document.createElement("div");
      annotationsContainer.className = "news-annotations-container";
      annotationsContainer.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 5;
            `;
      this.container.appendChild(annotationsContainer);
    }

    // Get existing annotations to avoid recreating them
    const existingAnnotations =
      annotationsContainer.querySelectorAll(".news-annotation");
    const existingIds = new Set();

    // Collect existing annotation IDs
    existingAnnotations.forEach((el) => {
      const id = el.dataset.newsId;
      if (id) existingIds.add(id);
    });

    // Only create new annotations that don't already exist
    newsItems.forEach((item, index) => {
      const newsId = `${item.time}-${item.text}`;

      // Skip if annotation already exists
      if (existingIds.has(newsId)) {
        // Update position of existing annotation
        const existingAnnotation = annotationsContainer.querySelector(
          `[data-news-id="${newsId}"]`
        );
        if (existingAnnotation) {
          const x = this.timeToX(item.time);
          if (x !== null) {
            existingAnnotation.style.left = `${x}px`;
          }
        }
        return;
      }

      const x = this.timeToX(item.time);
      if (x == null) return;
      const candle = this.ohlcv.find((c) => c.time === item.time);
      if (!candle) return;

      // Create annotation element with staggered animation
      const annotation = document.createElement("div");
      annotation.className = "news-annotation";
      annotation.dataset.newsId = newsId;
      annotation.style.cssText = `
                position: absolute;
                top: 45px;
                left: ${x}px;
                transform: translateX(-50%) translateY(-10px);
                pointer-events: auto;
                z-index: 10;
                opacity: 0;
                animation: slideInNews 0.4s ease-out ${index * 0.1}s forwards;
            `;

      // Enhanced icons with better visual hierarchy
      const iconMap = {
        high: {
          icon: "",
          label: "High Impact",
          color: "#ff4757",
          bgColor: "rgba(255, 71, 87, 0.1)",
          borderColor: "#ff4757",
        },
        medium: {
          icon: "",
          label: "Medium Impact",
          color: "#ffa502",
          bgColor: "rgba(255, 165, 2, 0.1)",
          borderColor: "#ffa502",
        },
        low: {
          icon: "",
          label: "Low Impact",
          color: "#2ed573",
          bgColor: "rgba(46, 213, 115, 0.1)",
          borderColor: "#2ed573",
        },
      };

      const config = iconMap[item.impact] || {
        icon: "📰",
        label: "News",
        color: "#747d8c",
        bgColor: "rgba(116, 125, 140, 0.1)",
        borderColor: "#747d8c",
      };

      //   border: 1px solid ${config.borderColor};
      annotation.innerHTML = `
                <div class="news-annotation-content" style="
                    background: linear-gradient(135deg, rgba(25,25,25,0.95) 0%, rgba(35,35,35,0.95) 100%);
                  
                    border-left: 1.2px solid ${config.color};
                    border-radius: 4px;
                    padding: 2px 6px;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    font-size: 10px;
                    font-weight: 500;
                    color: #ffffff;
                    white-space: nowrap;
                    box-shadow: 0 4px 16px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2);
                    position: relative;
                    cursor: pointer;
                    backdrop-filter: blur(10px);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    min-width: 120px;
                    text-align: center;
                ">
                    <div style="
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 6px;
                    ">
                        <span style="
                            font-size: 12px;
                            filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
                        ">${config.icon}</span>
                        <span style="
                            font-weight: 600;
                            letter-spacing: 0.3px;
                        ">${item.text}</span>
                    </div>
                    <div style="
                        position: absolute;
                        top: -2px;
                        right: -2px;
                        width: 8px;
                        height: 8px;
                        background: ${config.color};
                        border-radius: 50%;
                        border: 2px solid rgba(25,25,25,0.95);
                        box-shadow: 0 0 0 2px ${config.borderColor};
                    "></div>
                </div>
                <div class="news-annotation-arrow" style="
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 0;
                    height: 0;
                    border-left: 6px solid transparent;
                    border-right: 6px solid transparent;
                    border-top: 6px solid rgba(25,25,25,0.95);
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                "></div>
            `;

      // Enhanced hover effects
      const content = annotation.querySelector(".news-annotation-content");
      content.addEventListener("mouseenter", () => {
        content.style.transform = "translateY(-2px) scale(1.02)";
        content.style.boxShadow = `
                    0 8px 24px rgba(0,0,0,0.4), 
                    0 4px 12px rgba(0,0,0,0.3),
                    0 0 0 1px ${config.borderColor}
                `;
        content.style.background = `linear-gradient(135deg, rgba(35,35,35,0.98) 0%, rgba(45,45,45,0.98) 100%)`;
        content.style.borderColor = config.color;
      });

      content.addEventListener("mouseleave", () => {
        content.style.transform = "translateY(0) scale(1)";
        content.style.boxShadow =
          "0 4px 16px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)";
        content.style.background =
          "linear-gradient(135deg, rgba(25,25,25,0.95) 0%, rgba(35,35,35,0.95) 100%)";
        content.style.borderColor = config.borderColor;
      });

      // Enhanced click handler with ripple effect
      content.addEventListener("click", (e) => {
        e.stopPropagation();
        this.createRippleEffect(e, content);
        this.showNewsDetails(item, config);
      });

      annotationsContainer.appendChild(annotation);
    });

    // Remove annotations that are no longer in the newsItems array
    const currentIds = new Set(
      newsItems.map((item) => `${item.time}-${item.text}`)
    );
    existingAnnotations.forEach((el) => {
      const id = el.dataset.newsId;
      if (id && !currentIds.has(id)) {
        el.remove();
      }
    });

    // Add CSS animation if not already present
    if (!document.querySelector("#news-annotations-styles")) {
      const style = document.createElement("style");
      style.id = "news-annotations-styles";
      style.textContent = `
                @keyframes slideInNews {
                    0% {
                        opacity: 0;
                        transform: translateX(-50%) translateY(-20px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateX(-50%) translateY(0);
                    }
                }
                
                @keyframes ripple {
                    0% {
                        transform: scale(0);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
      document.head.appendChild(style);
    }
  }

  createRippleEffect(event, element) {
    const ripple = document.createElement("span");
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.cssText = `
            position: absolute;
            width: ${size / 6}px;
            height: ${size / 6}px;
            left: ${x / 6}px;
            top: ${y / 6}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  showNewsDetails(newsItem, config) {
    // Remove existing tooltip
    const existingTooltip = document.querySelector(".news-tooltip");
    if (existingTooltip) {
      existingTooltip.remove();
    }

    // Create enhanced tooltip
    const tooltip = document.createElement("div");
    tooltip.className = "news-tooltip border-theme-lux border";
    tooltip.style.cssText = `
            position: fixed;
            background: linear-gradient(135deg, rgba(15,15,15,0.98) 0%, rgba(25,25,25,0.98) 100%);
           
            border-radius: 8px;
            padding: 4px 14px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 13px;
            color: #ffffff;
            max-width: 320px;
            z-index: 1000;
            box-shadow: 0 12px 32px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.3);
            pointer-events: auto;
            backdrop-filter: blur(20px);
            animation: tooltipSlideIn 0.3s ease-out;
        `;

    const timeString = new Date(newsItem.time * 1000).toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    tooltip.innerHTML = `
            <div style="
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 12px;
                padding-bottom: 8px;
                border-bottom: 1px solid rgba(255,255,255,0.1);
            ">
                <span style="font-size: 16px;">${config.icon}</span>
                <div>
                    <div style="
                        font-weight: 600;
                        color: ${config.color};
                        font-size: 14px;
                        margin-bottom: 2px;
                    ">${config.label}</div>
                    <div style="
                        font-size: 11px;
                        color: #888;
                        font-weight: 500;
                    ">${timeString}</div>
                </div>
            </div>
            <div style="
                line-height: 1.5;
                margin-bottom: 12px;
                font-weight: 500;
            ">${newsItem.text}</div>
            <div style="
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 11px;
                color: #aaa;
            ">
                <span style="
                    width: 6px;
                    height: 6px;
                    background: ${config.color};
                    border-radius: 50%;
                    display: inline-block;
                "></span>
                <span>Click outside to close</span>
            </div>
        `;

    document.body.appendChild(tooltip);

    // Position tooltip intelligently
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    const tooltipRect = tooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let left = mouseX + 15;
    let top = mouseY - 15;

    // Adjust if tooltip would go off-screen
    if (left + tooltipRect.width > viewportWidth - 20) {
      left = mouseX - tooltipRect.width - 15;
    }
    if (top + tooltipRect.height > viewportHeight - 20) {
      top = mouseY - tooltipRect.height - 15;
    }

    tooltip.style.left = `${Math.max(20, left)}px`;
    tooltip.style.top = `${Math.max(20, top)}px`;

    // Auto-hide tooltip after 8 seconds
    const autoHideTimer = setTimeout(() => {
      if (tooltip.parentNode) {
        tooltip.style.animation = "tooltipSlideOut 0.3s ease-in forwards";
        setTimeout(() => tooltip.remove(), 300);
      }
    }, 8000);

    // Enhanced click outside handler
    const hideTooltip = (e) => {
      if (!tooltip.contains(e.target)) {
        clearTimeout(autoHideTimer);
        tooltip.style.animation = "tooltipSlideOut 0.3s ease-in forwards";
        setTimeout(() => {
          if (tooltip.parentNode) {
            tooltip.parentNode.removeChild(tooltip);
          }
        }, 300);
        document.removeEventListener("click", hideTooltip);
        document.removeEventListener("keydown", hideTooltip);
      }
    };

    document.addEventListener("click", hideTooltip);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideTooltip(e);
    });

    // Add tooltip animations to CSS if not present
    if (!document.querySelector("#tooltip-animations")) {
      const tooltipStyle = document.createElement("style");
      tooltipStyle.id = "tooltip-animations";
      tooltipStyle.textContent = `
                @keyframes tooltipSlideIn {
                    0% {
                        opacity: 0;
                        transform: translateY(-10px) scale(0.95);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                @keyframes tooltipSlideOut {
                    0% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                    100% {
                        opacity: 0;
                        transform: translateY(-10px) scale(0.95);
                    }
                }
            `;
      document.head.appendChild(tooltipStyle);
    }
  }

  linkSessions() {
    const sessions = [];
    for (let i = 0; i < this.ohlcv.length; i++) {
      const candle = this.ohlcv[i];
      const sessionNames = marketSessions.getSessionNames(candle.time * 1000); // candle.time is in seconds
      sessions.push(sessionNames);
      this.ohlcv[i]["sessions"] = sessionNames;
    }
    //console.log('sessions', sessions)
  }

  drawMarketSessions() {
    this.linkSessions();
    const ctx = this.ctx;
    const dpr = window.devicePixelRatio || 1;
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;
    const textColor = "#666";

    const baseColors = {
      Sydney: "rgba(173,216,230,0.00)",
      Tokyo: "rgba(100,100,255,0.00)",
      London: "rgba(255,215,0,0.00)",
      NewYork: "rgba(255,105,97,0.00)",
    };

    const comboColors = {
      "London,NewYork": "rgba(255,140,0,0.02)",
      "Tokyo,London": "rgba(0,150,255,0.02)",
      "Sydney,Tokyo": "rgba(100,180,255,0.02)",
    };

    function getColor(sessions) {
      if (!sessions || sessions.length === 0) return null;
      const sorted = [...sessions].sort();
      if (sorted.length === 1)
        return baseColors[sorted[0]] || "rgba(150,150,150,0.02)";
      const key = sorted.join(",");
      return comboColors[key] || "rgba(150,150,150,0.02)";
    }

    let prevSessionsKey = null;
    let sessionStartX = null;
    let prevSessions = null;
    let sessionStartIndex = 0;

    const drawSessionZone = (startX, endX, sessions, startIdx, endIdx) => {
      const color = getColor(sessions);
      if (!color) return;

      // Background fill
      ctx.fillStyle = color;
      ctx.fillRect(startX, 0, endX - startX, height);

      // Borders
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = color.replace(/0\.00/, "0.8");
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.lineTo(startX, height);
      ctx.moveTo(endX, 0);
      ctx.lineTo(endX, height);
      ctx.stroke();
      ctx.restore();

      // Aggregate volume
      let totalVolume = 0;
      let totalBuyVolume = 0;
      for (let j = startIdx; j < endIdx; j++) {
        const c = this.ohlcv[j];
        totalVolume += c.volume || 0;
        totalBuyVolume += c.buyVolume || 0;
      }
      const totalSellVolume = totalVolume - totalBuyVolume;

      let dominanceArrow = "";
      let arrowColor = "#aaa";
      if (totalBuyVolume > totalSellVolume) {
        dominanceArrow = " ▲";
        arrowColor = "green";
      } else if (totalSellVolume > totalBuyVolume) {
        dominanceArrow = " ▼";
        arrowColor = "red";
      }

      // Label & info
      const labelY = 14;
      const labelX = startX + 6;
      const infoBoxX = labelX + 7;
      const infoBoxY = labelY + 60;

      ctx.save();
      ctx.font = "10px monospace";
      ctx.fillStyle = textColor;
      ctx.textAlign = "left";

      const labelText = sessions
        .map((s) => (s === "NewYork" ? "New York" : s))
        .join(", ");
      ctx.fillText(labelText, labelX + 14, labelY + 52);

      ctx.fillStyle = "#888";
      const volumeText = `Vol: ${this.utils.formatVolume(totalVolume)}`;
      ctx.fillText(volumeText, infoBoxX + 6, infoBoxY + 14);

      if (dominanceArrow) {
        ctx.fillStyle = arrowColor;
        ctx.fillText(
          dominanceArrow,
          infoBoxX + 6 + ctx.measureText(volumeText).width + 4,
          infoBoxY + 14
        );
      }

      ctx.restore();
    };

    for (let i = 0; i < this.ohlcv.length; i++) {
      const candle = this.ohlcv[i];
      const sessionNames = candle.sessions || [];
      if (sessionNames.length === 0) continue;

      const sortedSessions = [...sessionNames].sort();
      const sessionsKey = sortedSessions.join(",");
      const x = this.timeToX(candle.time);

      if (sessionsKey !== prevSessionsKey) {
        if (prevSessionsKey !== null && sessionStartX !== null) {
          drawSessionZone(sessionStartX, x, prevSessions, sessionStartIndex, i);
        }
        sessionStartX = x;
        sessionStartIndex = i;
        prevSessionsKey = sessionsKey;
        prevSessions = sortedSessions;
      }

      // Handle last candle
      if (i === this.ohlcv.length - 1 && sessionStartX !== null) {
        const endX = this.canvas.width / dpr;
        drawSessionZone(
          sessionStartX,
          endX,
          prevSessions,
          sessionStartIndex,
          i + 1
        );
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
    const todayStart = now.startOf("day").toSeconds();
    const yesterdayStart = now.minus({ days: 1 }).startOf("day").toSeconds();
    const yesterdayEnd = now.startOf("day").toSeconds();
    const todayCandles = candles.filter((c) => c.time >= todayStart);
    const yesterdayCandles = candles.filter(
      (c) => c.time >= yesterdayStart && c.time < yesterdayEnd
    );

    ctx.save();
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 2]);
    ctx.font = "10px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const lineColor = "#999";
    const textColor = "#eeeeee";
    const boxColor = "#FF595E";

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
      ctx.quadraticCurveTo(
        rectX + rectW,
        rectY + rectH,
        rectX + rectW - radius,
        rectY + rectH
      );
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
      const prevHigh = Math.max(...yesterdayCandles.map((c) => c.high));
      const prevLow = Math.min(...yesterdayCandles.map((c) => c.low));

      [
        [prevHigh, "Prev High"],
        [prevLow, "Prev Low"],
      ].forEach(([price, label]) => {
        const y = this.priceToY(price);
        if (y !== undefined && y >= 0 && y <= height) {
          drawLabelLine(y, `${label}: ${price.toFixed(2)}`);
        }
      });
    }

    ctx.restore();
  }

  drawRRRBox(
    ctx,
    entryIndex,
    entryPrice,
    slPrice,
    tpPrice,
    time,
    direction = "long"
  ) {
    const x = this.timeToX(time);
    const yEntry = this.priceToY(entryPrice);
    const ySL = this.priceToY(slPrice);
    const yTP = this.priceToY(tpPrice);
    if (
      x === null ||
      x === undefined ||
      yEntry === null ||
      yEntry === undefined ||
      ySL === null ||
      ySL === undefined ||
      yTP === null ||
      yTP === undefined
    ) {
      return; // Skip if coordinates are invalid
    }
    const width = 90; // box width in pixels
    const rrr = Math.abs(
      (tpPrice - entryPrice) / (entryPrice - slPrice)
    ).toFixed(2);
    // Determine top and bottom bounds
    const yTop = Math.min(ySL, yTP);
    const yBottom = Math.max(ySL, yTP);
    // Colors
    const profitColor = "rgba(0, 200, 0, 0.08)"; // Always green for profit
    const lossColor = "rgba(200, 0, 0, 0.08)"; // Always red for loss
    const borderColor = "#ccc";
    const textColor = "#aaaaaa";

    ctx.save();
    ctx.lineWidth = 1;
    ctx.strokeStyle = borderColor;
    ctx.font = "10px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw profit/loss zones
    // For both long and short: profit zone is green, loss zone is red
    if (direction === "long") {
      // Long: TP above entry = profit (green), SL below entry = loss (red)
      ctx.fillStyle = profitColor; // Green for profit zone (entry to TP)
      ctx.fillRect(x, yTP, width, yEntry - yTP);
      ctx.fillStyle = lossColor; // Red for loss zone (entry to SL)
      ctx.fillRect(x, yEntry, width, ySL - yEntry);
    } else {
      // Short: TP below entry = profit (green), SL above entry = loss (red)
      ctx.fillStyle = profitColor; // Green for profit zone (entry to TP)
      ctx.fillRect(x, yEntry, width, yTP - yEntry);
      ctx.fillStyle = lossColor; // Red for loss zone (entry to SL)
      ctx.fillRect(x, ySL, width, yEntry - ySL);
    }
    // Border around total box
    // ctx.strokeRect(x, yTop, width, yBottom - yTop);
    // Labels
    ctx.fillStyle = textColor;
    ctx.fillText("Entry", x + width / 2, yEntry);
    ctx.fillText("SL", x + width / 2, ySL);
    ctx.fillText("TP", x + width / 2, yTP);
    ctx.fillText(`RRR ${rrr}`, x + width / 2, (yTP + ySL) / 2);
    ctx.restore();
  }

  drawRRRBoxWithPanels(
    ctx,
    entryIndex,
    entryPrice,
    slPrice,
    tpPrice,
    time,
    direction = "long"
  ) {
    const x = this.timeToX(time);
    const yEntry = this.priceToY(entryPrice);
    const ySL = this.priceToY(slPrice);
    const yTP = this.priceToY(tpPrice);
    if ([x, yEntry, ySL, yTP].some((v) => v === null || v === undefined))
      return;
    const width = 40;
    const textColor = this.utils.colors[this.theme].domTextPrimary; //'#fff';
    const profitColor = "rgba(0, 200, 0, 0.07)"; // Always green for profit
    const lossColor = "rgba(200, 0, 0, 0.07)"; // Always red for loss
    const rrr = Math.abs(
      (tpPrice - entryPrice) / (entryPrice - slPrice)
    ).toFixed(2);
    ctx.save();
    ctx.lineWidth = 1;
    ctx.font = "9px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw profit/loss zones
    // For both long and short: profit zone is green, loss zone is red
    if (direction === "long") {
      // Long: TP above entry = profit (green), SL below entry = loss (red)
      ctx.fillStyle = profitColor; // Green for profit zone (entry to TP)
      ctx.fillRect(x, yTP, width, yEntry - yTP);
      ctx.fillStyle = lossColor; // Red for loss zone (entry to SL)
      ctx.fillRect(x, yEntry, width, ySL - yEntry);
    } else {
      // Short: TP below entry = profit (green), SL above entry = loss (red)
      ctx.fillStyle = profitColor; // Green for profit zone (entry to TP)
      ctx.fillRect(x, yEntry, width, yTP - yEntry);
      ctx.fillStyle = lossColor; // Red for loss zone (entry to SL)
      ctx.fillRect(x, ySL, width, yEntry - ySL);
    }
    // Horizontal lines
    ctx.strokeStyle = "#999";
    // [yEntry, ySL, yTP].forEach(y => {
    //     ctx.beginPath();
    //     ctx.moveTo(x - 10, y);
    //     ctx.lineTo(ctx.canvas.width, y);
    //     ctx.stroke();
    // });

    // Labels
    ctx.fillStyle = textColor;
    ctx.fillText("Entry", x + width / 2, yEntry);
    ctx.fillText(`RRR ${rrr}`, x + width / 2, (yTP + ySL) / 2);
    ctx.restore();

    this.positionsM.createInteractiveElements(
      entryIndex,
      entryPrice,
      slPrice,
      tpPrice,
      time,
      direction,
      x,
      yEntry,
      ySL,
      yTP,
      rrr
    );
  }

  drawBasicLinePanel({ ctx, canvas, ohlcv, volumeData }) {
    const actualWidth = canvas.width;
    const actualHeight = canvas.height;

    // Panel configuration
    const panelHeight = 120; // Increased height for two rows
    const offsetY = actualHeight - panelHeight;
    const candleCount = ohlcv.length;
    const candleWidth = actualWidth / candleCount;
    const halfPanel = panelHeight / 2;

    ctx.save();

    // Clear and draw panel background
    ctx.clearRect(0, offsetY, actualWidth, panelHeight);
    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, offsetY, actualWidth, panelHeight);

    // Calculate max values for scaling
    const maxVolume = Math.max(...ohlcv.map((c) => c.volume || 0), 1);
    const deltas = ohlcv.map((c) => (c.buyVolume || 0) - (c.sellVolume || 0));
    const maxDelta = Math.max(...deltas.map(Math.abs), 1);

    // Draw grid lines
    ctx.strokeStyle = "#333333";
    ctx.lineWidth = 1;

    // Horizontal center line
    ctx.beginPath();
    ctx.moveTo(0, offsetY + halfPanel);
    ctx.lineTo(actualWidth, offsetY + halfPanel);
    ctx.stroke();

    // Volume bars (top half)
    for (let i = 0; i < candleCount; i++) {
      const x = i * candleWidth + candleWidth / 2;
      const volume = ohlcv[i].volume || 0;
      const barHeight = (volume / maxVolume) * halfPanel * 0.8;

      ctx.fillStyle = "#33ccff";
      ctx.fillRect(
        x - candleWidth * 0.4,
        offsetY + halfPanel - barHeight,
        candleWidth * 0.8,
        barHeight
      );
    }

    // Delta line (bottom half)
    ctx.beginPath();
    ctx.strokeStyle = "#ff6666";
    ctx.lineWidth = 1.5;

    for (let i = 0; i < candleCount; i++) {
      const x = i * candleWidth + candleWidth / 2;
      const delta = deltas[i];
      const y =
        offsetY +
        halfPanel +
        halfPanel * 0.8 -
        (delta / maxDelta) * (halfPanel * 0.8);

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Zero line for delta
    ctx.strokeStyle = "#666666";
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(0, offsetY + halfPanel * 1.8);
    ctx.lineTo(actualWidth, offsetY + halfPanel * 1.8);
    ctx.stroke();
    ctx.setLineDash([]);

    // Panel border
    ctx.strokeStyle = "#444444";
    ctx.lineWidth = 1;
    ctx.strokeRect(0, offsetY, actualWidth, panelHeight);

    // Labels
    ctx.fillStyle = "#ffffff";
    ctx.font = "10px Arial";
    ctx.textAlign = "left";
    ctx.fillText("Volume", 5, offsetY + 12);
    ctx.fillText("Delta", 5, offsetY + halfPanel + 12);

    ctx.restore();
  }
 

  setupCumulativeDeltaSeries({ set, chart, ohlcv }) {
    if (!ohlcv || ohlcv.length === 0) return null;
    // Compute cumulative delta
    const deltaSeriesData = [];
    let cumulative = 0;
    for (let i = 0; i < ohlcv.length; i++) {
      const candle = ohlcv[i];
      let delta = 0;
      if (Array.isArray(candle.ranges)) {
        for (const range of candle.ranges) {
          delta += (range.ask || 0) - (range.bid || 0);
        }
      }
      cumulative += delta;
      deltaSeriesData.push({
        time: candle.time,
        value: cumulative/1_000_000, // 1 million
      });
    }
    // Apply data
    //this.delta.series.setData(deltaSeriesData);
    // deltaSeriesData
    // after a candle close, we update delta instead of setting
    if( set ){
      this.delta.series.setData(deltaSeriesData);
    }else{
      const lastDelta = deltaSeriesData[deltaSeriesData.length-1]
     // lastDelta.value = lastDelta.value<0 ? 0 : lastDelta.value;
      console.log('lastDelta ', lastDelta )
      this.delta.series.update( lastDelta );
    }



  }

  render() {
    // Check if canvas context is available
    if (!this.ctx || !this.canvas) {
      console.warn("Canvas context not available");
      return;
    }
    // Update position manager with current OHLCV data
    this.positionsM.ohlcv = this.ohlcv;

    // Redraw minicandles on scroll/resize
    //this.setupCanvas();
    this.updateCanvas();
    //this.drawCreativeMarketSessions(this.ohlcv, 1)
    this.drawFakeCandles();
    this.drawBarContainers();
    //return ;

    if (this.ohlcv.length > 0) {
      this.drawMarketSessions({
        ctx: this.ctx,
        canvas: this.canvas,
        ohlcv: this.ohlcv,
        timeToX: this.timeToX,
        sessionHeight: 20,
      });
      //this.drawMarketSessions();
    }

    if (this.currentBounds && false) {
      this.drawCumulativeDeltaPanel({
        ctx: this.ovlCtx,
        canvas: this.ovlCanvas,
        ohlcv: this.ohlcv,
        bounds: this.currentBounds,
      });
    }

    if ((this.drawWhales = false)) {
      const animate = () => {
        this.whaleDrawer.ctx.clearRect(
          0,
          0,
          this.canvas.width,
          this.canvas.height
        );
        // whale orders
        this.whaleDrawer.drawWhales();
        // for( let i=0; i< this.whaleDrawer.orders.length; i++){
        //   const order = this.whaleDrawer.orders[i];
        //   const wx = this.timeToX( order.time );
        //   const yx = this.priceToY( order.price );
        //   // { side: "buy", label: "1.2M" }
        //   this.whaleDrawer.drawWhaleAt(wx, yx, { side: order.side, label: order.label });
        // }
        // const wx = this.timeToX(this.ohlcv[this.ohlcv.length - 2].time);
        // const yx = this.priceToY(this.ohlcv[this.ohlcv.length - 2].close);
        // this.whaleDrawer.drawWhaleAt(wx, yx, { side: "buy", label: "1.2M" });
        // this.whaleDrawer.drawWhaleAt(wx, yx + 4, {
        //   side: "buy",
        //   label: "1.3M",
        // });
        // this.whaleDrawer.drawWhaleAt(wx + 120, yx + 30, {
        //   side: "sell",
        //   label: "900.23K",
        // });
        requestAnimationFrame(animate);
      };
      if (this.whaleDrawer && this.ohlcv.length > 0) {
        // const wx = this.timeToX(this.ohlcv[this.ohlcv.length - 2].time);
        // const yx = this.priceToY(this.ohlcv[this.ohlcv.length - 2].close);
        // this.drawWhaleAt(wx, yx,  { side: 'buy' } )
        // this.drawWhaleAt(wx, yx,  { side: 'sell' } )
        animate();
      }
    }

    //this.drawChartHeightRectangle( )
    this.drawDOM();
    // this.drawNewsAnnotations([ { time: this.ohlcv[this.ohlcv.length-7].time, impact: 'high', text: 'CPI YoY: 3.4%' },
    // { time: this.ohlcv[this.ohlcv.length-3].time, impact: 'low', text: 'Tarrif on china 34%: 3.4%' }
    // ])
    // show market day high, low etc
    this.drawReferenceLevelsForIntraday(5); // for 15-minute chart
    this.drawVolumeProfile({ topOffset: 22 });
    // Only initialize news items once, not on every render
    if (this.newsItems.length === 0 && this.ohlcv.length >= 7) {
      this.newsItems = [
        {
          time: this.ohlcv[this.ohlcv.length - 7].time,
          text: "US NFP beats expectations",
          impact: "high",
        },
        {
          time: this.ohlcv[this.ohlcv.length - 2].time,
          text: "FOMC Meeting",
          impact: "low",
        },
      ];
    }
    if (this.ohlcv && this.ohlcv.length > 0) {
      const currentCandle = this.ohlcv[this.ohlcv.length - 1];
      const currentPrice = currentCandle.close; // or use `lastTrade.price`
      this.drawCurrentPriceLine(currentPrice);
     // this.drawDomCurrentPriceLine(currentPrice) 
    }
    // Update news annotation positions without recreating them
    if ((this.showNews = false)) {
      this.updateNewsAnnotationPositions();
      this.drawNewsAnnotations();
    }
    // Draw RRR box for a sample trade
    if (this.ohlcv.length >= 7) {
      const candle = this.ohlcv[this.ohlcv.length - 7];
      const entryPrice = candle.close;
      const slPrice = entryPrice - 40;
      const tpPrice = entryPrice + 140;
      // this.drawRRRBox(this.ctx, this.ohlcv.length - 7, entryPrice, slPrice, tpPrice, candle.time, 'long');
    }
    if ((this.showPositions = false)) {
      if (this.ohlcv.length >= 3) {
        const candle = this.ohlcv[this.ohlcv.length - 3];
        const entryPrice = candle.close;
        const slPrice = entryPrice - 30;
        const tpPrice = entryPrice + 140;
        // Check if we have an existing position for this candle
        const positionId = `${this.ohlcv.length - 3}-${candle.time}`;
        const existingPosition = this.positionsM.tradePositions.find(
          (p) => p.id === positionId
        );
        if (existingPosition) {
          // Use the current position data (which may have been modified by dragging)
          this.drawRRRBoxWithPanels(
            this.ctx,
            existingPosition.entryIndex,
            existingPosition.entryPrice,
            existingPosition.slPrice,
            existingPosition.tpPrice,
            existingPosition.time,
            existingPosition.direction
          );
        } else {
          // Create new position with default values
          this.drawRRRBoxWithPanels(
            this.ctx,
            this.ohlcv.length - 3,
            entryPrice,
            slPrice,
            tpPrice,
            candle.time,
            "long"
          );
          // this.drawRRRBoxWithPanels(this.ctx, this.ohlcv.length - 6, entryPrice, slPrice, tpPrice, candle.time, 'long');
        }
      }
    }
    if (this.hoveredNews) {
      this.drawNewsTooltip(this.hoveredNews);
    }
    //this.chart.resize(this.container.clientWidth, this.container.clientHeight);
    if (this.drawings.rectangle) {
      this.drawings.rectangle._redraw();
    }
    if (this.drawings.trendline) {
      //   this.drawings.trendline._redraw();
    }

    if (this.currentBounds && this.delta) {
  
      // this.drawCumulativeDeltaPanel({
      //   ctx: this.ovlCtx,
      //   canvas: this.ovlCanvas,
      //   ohlcv: this.ohlcv,
      //   bounds: this.currentBounds,
      // });

      /*
      this.chart.subscribeCrosshairMove((param) => {
        if (!param || !param.point) return;

        this.drawCumulativeDeltaPanel({
          ctx: this.ovlCtx,
          canvas: this.ovlCanvas,
          ohlcv: this.ohlcv,
          bounds: this.currentBounds,
          crosshairX: param.point.x,
        });
      });

      // Also draw initially
      this.drawCumulativeDeltaPanel({
          ctx: this.ovlCtx,
          canvas: this.ovlCanvas,
          ohlcv: this.ohlcv,
          bounds: this.currentBounds,
      });

      */
    }
  }

  updateNewsAnnotationPositions() {
    // Update positions of existing news annotations without recreating them
    const annotationsContainer = this.container.querySelector(
      ".news-annotations-container"
    );
    if (!annotationsContainer) return;
    const existingAnnotations =
      annotationsContainer.querySelectorAll(".news-annotation");
    existingAnnotations.forEach((annotation) => {
      const newsId = annotation.dataset.newsId;
      if (newsId) {
        // Extract time from newsId (format: "time-text")
        const timeStr = newsId.split("-")[0];
        const time = parseInt(timeStr);
        if (!isNaN(time)) {
          const x = this.timeToX(time);
          if (x !== null) {
            annotation.style.left = `${x}px`;
          }
        }
      }
    });
  }

  async update(closed, order, candle, type) {
    // console.log(closed, order, candle)
    if (type == "ohlcv") {
      //console.log(closed, order, candle, type)
      if (closed) {
        // we empty orders on candle close
        console.log("ohlcv close ☘️");
        this.currentCandle = null;
        // free its orders
        this.currentCandleOrders = [];
        this.DATA_STREAM.StreamController.enqueue({
          type: "candle-close",
          data: {},
        });
      } else {
        if (!this.currentCandle) {
          // create current candle, push last candle
          if (candle.time == this.ohlcv[this.ohlcv.length - 1].time) {
            console.log("the last candle has not closed yet ✋🏼");
            // this means we do not push a new candle,
            // we take that candle that has not closed and replace it
            const candleNow = this.ohlcv[this.ohlcv.length - 1];
            candleNow["high"] = candle.high;
            candleNow["low"] = candle.low;
            candleNow["open"] = candle.open;
            candleNow["close"] = candle.close;
            // replace last candle
            this.ohlcv[this.ohlcv.length - 1] = candleNow;
            this.currentCandle = candleNow;
          } else {
            console.log("candle was already closed ✔️");
            candle.orders = [];
            this.ohlcv.push(candle);
            this.currentCandle = this.ohlcv[this.ohlcv.length - 1];
            console.log(
              "length after adding current candle ",
              this.ohlcv.length,
              "last candle",
              this.ohlcv[this.ohlcv.length - 1]
            );
          }
        } else {
          // start adding orders
          this.ohlcv[this.ohlcv.length - 1].orders = [
            ...this.currentCandleOrders,
          ];
          this.ohlcv[this.ohlcv.length - 1]["high"] = candle.high;
          this.ohlcv[this.ohlcv.length - 1]["low"] = candle.low;
          this.ohlcv[this.ohlcv.length - 1]["open"] = candle.open;
          this.ohlcv[this.ohlcv.length - 1]["close"] = candle.close;
        }
      }
    }
    if (type == "morders") {
      this.DATA_STREAM.StreamController.enqueue({
        type: "morders",
        data: order,
      });
    }
    if (type == "dom") {
      this.DATA_STREAM.StreamController.enqueue({
        type: "dom",
        data: order,
      });
    }
    //
  }

  bindEvents() {
    // Throttle rendering to animation frame with better performance
    this.chart.timeScale().subscribeVisibleLogicalRangeChange(() => {
      if (!this.renderRequested) {
        this.renderRequested = true;
        requestAnimationFrame(() => {
          this.renderRequested = false;
          this.render();
          this.positionsM.updatePositionElementPositions();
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
          this.positionsM.updatePositionElementPositions();
        });
      }
    });
    resizeObserver.observe(this.container);
    // Store resize observer for cleanup
    this.resizeObserver = resizeObserver;
  }

  destroy() {
    // Clean up interactive elements
    this.tradePositions.forEach((position) => {
      Object.values(position.elements).forEach((element) => {
        if (element && element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
    });
    if (this.positionContainer && this.positionContainer.parentNode) {
      this.positionContainer.parentNode.removeChild(this.positionContainer);
    }
    // Clean up news annotations
    const newsAnnotations = this.container.querySelectorAll(
      ".news-annotation, .news-annotations-container"
    );
    newsAnnotations.forEach((el) => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    });
    // Clean up any remaining tooltips
    const tooltips = document.querySelectorAll(".news-tooltip");
    tooltips.forEach((tooltip) => {
      if (tooltip.parentNode) {
        tooltip.parentNode.removeChild(tooltip);
      }
    });
    // Clean up resize observer
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    // Remove event listeners
    document.removeEventListener("mousemove", this.handleDragMove);
    document.removeEventListener("mouseup", this.handleDragEnd);
    document.removeEventListener("touchmove", this.handleDragMove);
    document.removeEventListener("touchend", this.handleDragEnd);
    // Clean up CSS styles
    const newsStyles = document.querySelector("#news-annotations-styles");
    if (newsStyles) {
      newsStyles.remove();
    }
    const tooltipStyles = document.querySelector("#tooltip-animations");
    if (tooltipStyles) {
      tooltipStyles.remove();
    }

    if (this.chart) {
      this.chart.remove();
    }
  }
}
export default FootprintChart;
