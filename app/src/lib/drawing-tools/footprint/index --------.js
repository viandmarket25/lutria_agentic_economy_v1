import { DateTime } from "luxon";
import { futils } from "./utils/utils";
import { marketSessions } from "./utils/market.sessions";
//import { TradePositionManager } from './utils/positions.manager';
import { TradePositionManager } from "./utils/positions.manager/index";
import Trendline from "../trendline";
import Rectangle from "../rectangle";

import ToolManager from "../drawings/index.js";
import TrendlineTool from "../drawings/trendline.js";

export class FootprintChart {
  constructor(container, chart, candlestickSeries, options = {}) {
    this.container = container;
    this.chart = chart;
    this.candlestickSeries = candlestickSeries;
    this.OrderFlowSignalInstance = options.OrderFlowSignalInstance;
    this.QSignal = options.QSignal;
    this.DATA_STREAM = options.DATA_STREAM;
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
    this.symbolChunkSizing = 7; // 7 // 14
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
    this.rowMargin = 0.7;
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
    this.drawingsTools = false;
    this.domRanges = {
      markets: {
        top: [ ],
        mid: [ ],
        bottom: [ ]
      },
      limits: {
        top: [ ],
        mid: [ ],
        bottom: [ ]
      }
    };
    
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

  createOverlayCanvas() {
    const overlay = document.createElement("canvas");
    overlay.style.position = "absolute";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.zIndex = "10";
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
    this.ovlCanvas = this.createOverlayCanvas();
    this.ovlCtx = this.ovlCanvas.getContext("2d");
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

  async createFootprint(candles) {
    //const ohlcv = this.ohlcv.slice( this.ohlcv.length-this.footprintCutoff, this.ohlcv.length )
    this.ohlcv = candles.slice(
      candles.length - this.footprintCutoff,
      candles.length
    );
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
          numOrders: 400,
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

    // setInterval(() => {
    //   const used = window.performance?.memory?.usedJSHeapSize;
    //   const mb = used ? (used / 1024 / 1024).toFixed(2) : "unsupported";
    //   console.log("[RAM]", mb, "MB");
    // }, 5000);

    this.limitOrders = [];
    this.marketOrders = [];
    this.orderflowReady = true;
    console.log(" ohlcv == ", this.ohlcv);
    // Update the position manager with new OHLCV data
    this.positionsM.ohlcv = this.ohlcv;
    this.setupCanvas();
    this.hideOriginalCandles();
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

    const groupedRanges =( orders, bounds )=>{
      const topR =  this.utils.buildOrderRanges( 
        orders,
        { high: bounds.top.high, low: bounds.top.low },
        this.symbolChunkSizing
      );
      const midR = this.utils.buildOrderRanges( 
        orders,
        { high: bounds.mid.high, low: bounds.mid.low },
        this.symbolChunkSizing
      );
      const bottomR =  this.utils.buildOrderRanges( 
        orders,
        { high: bounds.mid.high, low: bounds.bottom.low },
        this.symbolChunkSizing
      );

      //console.log(  'top ', topR, 'mid ', midR, 'bot', bottomR )

      //const rs = [ ...topR.reverse(), ...midR.reverse(), ...bottomR.reverse() ];


      const rs = [ ...bottomR, ...midR,  ...topR   ];
      //console.log( 'rs. ',rs ) 

      return rs; // [ ];

    }

    if (this.dev) {

      this.marketRanges = groupedRanges( this.ohlcv[this.ohlcv.length - 1].orders, {
        top:{
          high: this.currentBounds.high,
          low: tbounds.high-0.5
        },
        mid:{
          high: tbounds.high,
          low: tbounds.low
        },
        bottom:{
          high: tbounds.low+0.5,
          low: this.currentBounds.low
        }
      } ) 
      // [ ...topR, ...midR, ...bottomR ];

      // this.marketRanges = this.utils.buildOrderRanges( 
      //   this.ohlcv[this.ohlcv.length - 1].orders,
      //   this.currentBounds,
      //   this.symbolChunkSizing
      // );
      // this.utils.buildMarketOrderRanges( this.ohlcv, this.symbolChunkSizing) // this.ohlcv[this.ohlcv.length-1].ranges;
    
      this.limitRanges = groupedRanges( this.ohlcv[this.ohlcv.length - 1].orders, {
        top:{
          high: this.currentBounds.high,
          low: tbounds.high
        },
        mid:{
          high: tbounds.high,
          low: tbounds.low
        },
        bottom:{
          high: tbounds.low,
          low: this.currentBounds.low
        }
      } ) 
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

    // market order computation stream
    if (!this.dev) {
      this.OrderFlowSignalInstance.subscribe("/compute/data", async (data) => {
        const computeResult = JSON.parse(data.data);
        if (typeof computeResult.result !== "undefined") {
          if (computeResult.result.marketRanges) {
            this.marketRanges = [...computeResult.result.marketRanges];
            // set last candle ranges?
          }
          if (computeResult.result.limitRanges) {
            //this.limitRanges = [];
            this.limitRanges = [...computeResult.result.limitRanges];
          }
          // update candle market orders
          if (this.currentCandle) {
            this.currentCandleOrders = [...computeResult.result.marketOrders];
          }
          this.OrderFlowSignalInstance.publish({
            topic: "compute/params",
            data: JSON.stringify({
              bounds: { ...this.currentBounds },
              ohlcv: [], // [...this.ohlcv] not needed there
              symbolChunkSizing: this.symbolChunkSizing,
            }),
          });
        }
      });
    }

    let lastTime = 0;
    const targetFPS = 60; // Desired frames per second
    const frameDuration = 1000 / targetFPS; // Duration of one frame in ms
    const draw = async (timestamp) => {
      if (!lastTime) lastTime = timestamp; // Initialize on first call

      tbounds = {
        high: this.ohlcv[this.ohlcv.length - 1].high,
        low: this.ohlcv[this.ohlcv.length - 1].low,
      };
      //this.currentBounds = this.chartPriceHeight();
      // if this is set then height will be affected because of high, low
      //this.currentBounds = tbounds;

      if (!this.currentBounds) return;
      const delta = timestamp - lastTime;
      if (delta >= frameDuration) {
        lastTime = timestamp;
        const lastCandle = await this.utils.buildMarketOrderRanges(
          [this.ohlcv[this.ohlcv.length - 1]],
          this.symbolChunkSizing
        );
        const ranges = lastCandle[0]["ranges"];
        this.ohlcv[this.ohlcv.length - 1]["ranges"] = [...ranges];

        if (this.dev) {

            this.marketRanges = groupedRanges( this.ohlcv[this.ohlcv.length - 1].orders, {
              top:{
                high: this.currentBounds.high,
                low: tbounds.high
              },
              mid:{
                high: tbounds.high,
                low: tbounds.low
              },
              bottom:{
                high: tbounds.low,
                low: this.currentBounds.low
              }
            } ) 
       
            
            //this.marketRanges = groupedRanges( this.ohlcv[this.ohlcv.length - 1].orders, this.currentBounds  )

          // this.marketRanges = this.utils.buildOrderRanges(
          //   this.ohlcv[this.ohlcv.length - 1].orders,
          //   this.currentBounds,
          //   this.symbolChunkSizing
          // ); 
          
        this.limitRanges = groupedRanges( this.ohlcv[this.ohlcv.length - 1].orders, {
          top:{
            high: this.currentBounds.high,
            low: tbounds.high
          },
          mid:{
            high: tbounds.high,
            low: tbounds.low
          },
          bottom:{
            high: tbounds.low,
            low: this.currentBounds.low
          }
        } ) 

          // this.utils.buildMarketOrderRanges( this.ohlcv, this.symbolChunkSizing) // this.ohlcv[this.ohlcv.length-1].ranges;
          // this.limitRanges = await this.utils.buildLimitOrderRanges(
          //   this.ohlcv[this.ohlcv.length - 1].orders,
          //   this.symbolChunkSizing,
          //   this.currentBounds.low,
          //   this.currentBounds.high
          // );
          
          //this.ohlcv[this.ohlcv.length-1].ranges;
          //console.log('🎉 mkts - lmts', this.marketRanges , this.limitRanges )
        }

        this.render();
        //}
      }
      requestAnimationFrame(draw);
    };
    // Start animation loop
    requestAnimationFrame(draw);
    const readFromStream = () => {
      this.DATA_STREAM.reader
        .read()
        .then(async ({ done, value }) => {
          if (!done) {
            //console.log('stream ',value)
            // ::::::::::: data stream
            // market, limit orders
            if (value.type == "candle-close") {
              // send ohlcv,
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
            }
            readFromStream();
          }
        })
        .catch((error) => {
          console.error("Error reading from stream:", error);
        });
    };
    // Start reading from the stream
    readFromStream();
    // test order publish
    if (!this.dev) {
      this.OrderFlowSignalInstance.publish({
        topic: "compute",
        data: JSON.stringify({
          bounds: { ...this.currentBounds },
          ohlcv: [...this.ohlcv],
          symbolChunkSizing: this.symbolChunkSizing,
        }),
      });
    }

    if (this.drawingsTools) {
      this.manager = new ToolManager(this.ovlCanvas, this.ovlCtx);
      this.manager.registerTool("trendline", TrendlineTool);
      // // UI buttons
      document.querySelectorAll("[data-tool]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.manager.activateTool(btn.dataset.tool);
        });
      });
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
    const lineColor = "#EB4511";
    const labelBgColor = "#EB4511";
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

  drawCandleFootprint(x, candle, params) {
    const { candleWidth, wickTop, wickHeight } = params;
    const ctx = this.ctx;
    const textColor = this.utils.colors[this.theme].textPrimary;
    const textSecondaryColor = this.utils.colors[this.theme].textSecondary;
    const colPadding = 2;
    const colWidth = (candleWidth - colPadding) / 2;
    if (candle.tit) {
      console.log("candle target", candle);
    }
    if (typeof candle.ranges == "undefined") return;
    const numRows = candle.ranges.length;
    const rowHeight = wickHeight / numRows;
    const ranges = [...candle.ranges].reverse();
    let volumesLeft = [],
      volumesRight = [],
      totalVolume = 0,
      deltaVolume = 0,
      weightedPrice = 0;
    for (let j = 0; j < ranges.length; j++) {
      const order = ranges[j];
      volumesLeft.push(order.bid ?? 0);
      volumesRight.push(order.ask ?? 0);
    }
    volumesLeft = volumesLeft.reverse();
    volumesRight = volumesRight.reverse();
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
      const ask = volumesRight[i + 1];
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
    // --- Highlight top N volume clusters ---
    const totalVolumes = volumesLeft.map(
      (bid, i) => bid + (volumesRight[i] ?? 0)
    );
    // Find top 2 clusters (indices)
    const clusterIndices = totalVolumes
      .map((v, i) => ({ v, i }))
      .sort((a, b) => b.v - a.v)
      .slice(0, 2)
      .map((obj) => obj.i);

    const maxVolume = Math.max(...totalVolumes, 1);
    const pocIndex = totalVolumes.indexOf(Math.max(...totalVolumes));
    ctx.font = "9px monospace";
    ctx.textBaseline = "middle";
    for (let i = 0; i < numRows; i++) {
      const rowTop = wickTop + (numRows - 1 - i) * rowHeight;
      const innerTop = rowTop + 0;
      const innerHeight = rowHeight - this.rowMargin;
      const bidVol = volumesLeft[i] ?? 0;
      const askVol = volumesRight[i] ?? 0;
      const levelVol = bidVol + askVol;
      const bidWidthRatio = Math.min(1, bidVol / maxVolume);
      const askWidthRatio = Math.min(1, askVol / maxVolume);
      const bidBarWidth = colWidth * bidWidthRatio;
      const askBarWidth = colWidth * askWidthRatio;
      // VWAP calc
      const midPrice =
        candle.low + ((numRows - 1 - i) * (candle.high - candle.low)) / numRows;
      weightedPrice += midPrice * levelVol;
      totalVolume += levelVol;
      deltaVolume += bidVol - askVol;
      // Draw bars
      ctx.fillStyle = "rgba(82, 216, 239, 0.14)"; //"rgba(102, 234, 129, 0.24)" // "rgba(87, 204, 153, 0.34)";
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
      const imbalanceColor = "#FF7D00";
      const aimbalanceColor = "#06D6A0";
      const bimbalanceColor = "rgba(235, 93, 62, 1)"; //"rgba(235, 94, 122, 1)"//"#EF233C";
      const btunedTextColor = bidVol < 1 ? textSecondaryColor : textColor;
      const atunedTextColor = askVol < 1 ? textSecondaryColor : textColor;

      const askTextColor = imbalanceCols.asks[i].imb
        ? aimbalanceColor
        : atunedTextColor;
      const bidTextColor = imbalanceCols.bids[i].imb
        ? bimbalanceColor
        : btunedTextColor;
      // Draw text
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

      // Draw improved border for top clusters (no overlap to other rows)
      if (clusterIndices.includes(i) && numRows > 1) {
        ctx.save();
        ctx.strokeStyle = this.utils.colors[this.theme].highVColor; // "#eb5e28";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        // Only draw a border around the current row, not overlapping others
        const borderY = rowTop + 0.5;
        const borderH = rowHeight - 1;
        const borderX = x - candleWidth / 2 + 0.5;
        const borderW = candleWidth - 1;
        ctx.rect(borderX, borderY, borderW, borderH);
        ctx.stroke();
        ctx.restore();
      }

      // Highlight POC (optional: keep or remove if using cluster border)
      if (i === pocIndex) {
        ctx.fillStyle = "rgba(128, 128, 128, 0.1)";
        ctx.fillRect(x - candleWidth / 2, rowTop, candleWidth, rowHeight);
      }
    }
    const vwap = totalVolume > 0 ? weightedPrice / totalVolume : 0;
    // ➕ Total volume and delta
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

  async xdrawDOM() {
    const offset = 150;
    const width = 220;
    const ctx = this.ctx;
    const chunkSize = this.symbolChunkSizing;
    const bounds = this.currentBounds;

    if (!bounds) return;
    let { high, low } = bounds;

    // high = this.ohlcv[this.ohlcv.length-1].high;
    // low = this.ohlcv[this.ohlcv.length-1].low;

    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh === null || yLow === null) return;
    const rectTop = Math.min(yHigh, yLow) + 22; //+ this.domTop;
    const rectHeight = Math.abs(yHigh - yLow); // this.domTop;
    let limitRanges = [...this.limitRanges];
    let marketRanges = [...this.marketRanges];
    limitRanges = [...limitRanges.reverse()];
    marketRanges = [...marketRanges.reverse()];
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
    const colNarrow = colTotal * 0.18; // increased from 0.15 to 0.23
    const colGap = colTotal * 0.01;
    const colX = [];
    colX[0] = x - width / 2 + colPadding; // Limit Bid
    colX[1] = colX[0] + colWide + colGap; // Market Sell
    colX[2] = colX[1] + colNarrow + colGap; // Market Buy
    colX[3] = colX[2] + colNarrow + colGap; // Limit Ask

    // Colors
    const bidColor = "rgba(58,134,255,0.4)";
    const askColor = "rgba(230, 57, 70, 0.5)";
    const sellColor = "rgba(255,0,0,0.7)";
    const buyColor = "rgba(0,255,0,0.4)";
    const textColor = this.utils.colors[this.theme].domTextPrimary;
    const bgSellCol = "rgba(193, 102, 107, 0.0)";
    const bgBuyCol = "rgba(72, 169, 166, 0.0)";
    // Backgrounds behind market sell/buy columns
    ctx.fillStyle = bgSellCol;
    ctx.fillRect(colX[1], rectTop, colNarrow, rectHeight);
    ctx.fillStyle = bgBuyCol;
    ctx.fillRect(colX[2], rectTop, colNarrow, rectHeight);

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "rgba(193, 102, 107, 0.82)"; // or any color you want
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

    // Set your known max volume here
    const MAX_VOLUME = 10_000_000_000; // 1 billion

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

      // Normalize bar widths using MAX_VOLUME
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

      // Limit Bid
      ctx.fillStyle = bidColor;
      ctx.fillRect(colX[0] + colWide - bidW, y, bidW, barHeight);
      ctx.fillStyle = this.utils.colors[this.theme].domPassiveText;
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
      // Limit Ask
      ctx.fillStyle = askColor;
      ctx.fillRect(colX[3], y, askW, barHeight);
      ctx.fillStyle = this.utils.colors[this.theme].domPassiveText;
      ctx.textAlign = "left";
      const askV = ask > 0 ? this.utils.formatVolume(ask) : "";
      ctx.fillText(askV, colX[3] + 3, y + barHeight / 2);
    }
  }

  async ydrawDOM() {
    const offset = 166;
    const width = 190;
    const ctx = this.ctx;
    const chunkSize = this.symbolChunkSizing;
    const bounds = this.currentBounds;

    if (!bounds) return;
    let { high, low } = bounds;

    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh === null || yLow === null) return;
    const rectTop = Math.min(yHigh, yLow) + 22; //+ this.domTop;
    const rectHeight = Math.abs(yHigh - yLow); // this.domTop;
    let limitRanges = [...this.limitRanges];
    let marketRanges = [...this.marketRanges];
    limitRanges = [...limitRanges.reverse()];
    marketRanges = [...marketRanges.reverse()];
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
    const colNarrow = colTotal * 0.18; // increased from 0.15 to 0.23
    const colGap = colTotal * 0.01;
    const colX = [];
    colX[0] = x - width / 2 + colPadding; // Limit Bid
    colX[1] = colX[0] + colWide + colGap; // Market Sell
    colX[2] = colX[1] + colNarrow + colGap; // Market Buy
    colX[3] = colX[2] + colNarrow + colGap; // Limit Ask

    // Colors
    const bidColor = "rgba(58,134,255,0.4)";
    const askColor = "rgba(230, 57, 70, 0.5)";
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
      ctx.fillStyle = this.utils.colors[this.theme].domPassiveText;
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
      ctx.fillStyle = this.utils.colors[this.theme].domPassiveText;
      ctx.textAlign = "left";
      const askV = ask > 0 ? this.utils.formatVolume(ask) : "";
      ctx.fillText(askV, colX[3] + 3, y + barHeight / 2);
    }
  }

  async drawDOM() {
    const offset = 178;
    const width = 190;
    const ctx = this.ctx;
    const chunkSize = this.symbolChunkSizing;
    const bounds = this.currentBounds;

    if (!bounds) return;
    let { high, low } = bounds;
    // high = this.ohlcv[this.ohlcv.length - 1].high;
    // low = this.ohlcv[this.ohlcv.length - 1].low;

    //   const topR = this.marketRanges = this.utils.buildOrderRanges( 
    //   this.ohlcv[this.ohlcv.length - 1].orders,
    //   { high: originalBounds.high, low: this.currentBounds.high },
    //   this.symbolChunkSizing
    // );
    // const midR = this.marketRanges = this.utils.buildOrderRanges( 
    //   this.ohlcv[this.ohlcv.length - 1].orders,
    //   { high:  this.currentBounds.high, low: this.currentBounds.low },
    //   this.symbolChunkSizing
    // );
    // const bottomR = this.marketRanges = this.utils.buildOrderRanges( 
    //   this.ohlcv[this.ohlcv.length - 1].orders,
    //   { high:  this.currentBounds.high, low: originalBounds.low },
    //   this.symbolChunkSizing
    // );

    // this.marketRanges = [ ...topR, ...midR, ...bottomR ];
    






    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh === null || yLow === null) return;
    const rectTop = Math.min(yHigh, yLow) + 22; //+ this.domTop;
    const rectHeight = Math.abs(yHigh - yLow); // this.domTop;
    let limitRanges = [...this.limitRanges];
    let marketRanges = [...this.marketRanges];
    limitRanges = [...limitRanges.reverse()];
    marketRanges = [...marketRanges.reverse()];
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
    const bidColor = "rgba(58,134,255,0.0)"; //
    const askColor = "rgba(230, 57, 70, 0.0)"; // "rgba(230, 57, 70, 0.5)"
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

    if (!candles || candles.length === 0 || !bounds) return;

    const { high, low } = bounds;
    const yHigh = this.priceToY(high);
    const yLow = this.priceToY(low);
    if (yHigh == null || yLow == null) return;

    const visibleTop = Math.min(yHigh, yLow);
    const visibleBottom = Math.max(yHigh, yLow);
    const rowHeight = this.symbolChunkSizing;
    const barHeight = rowHeight - this.rowMargin;
    const profileLeftX = 0;
    const profileWidth = 52;

    const barColor = "rgba(58,134,255,0.7)"; //"rgba(89, 206, 197, 1)" // "rgba(0, 143, 0, 1)" // "rgba(58,134,255,0.7)"; //"rgba(58,134,255,0.7)";
    const minorBarColor = "#cccccc"; //"rgba(254, 140, 24,0.7)" // rgba(155, 234, 151,1)//"rgba(120,120,120,0.45)";
    const pocBarColor = "rgba(255, 215, 0, 0.5)";
    const textColor = this.utils.colors[this.theme]?.textPrimary || "#bbb";

    const zoneColors = {
      demand: "rgba(72, 169, 166, 0.22)",
      supply: "rgba(230, 57, 70, 0.22)",
      demandRight: "rgba(72, 169, 166, 0.08)",
      supplyRight: "rgba(230, 57, 70, 0.08)",
    };

    const priceBuckets = new Map();
    const deltaMap = new Map();

    for (const candle of candles) {
      if (!candle.ranges || candle.high == null || candle.low == null) continue;
      const numRows = candle.ranges.length;
      for (let i = 0; i < numRows; i++) {
        const range = candle.ranges[i];
        const vol = (range.bid ?? 0) + (range.ask ?? 0);
        const delta = (range.bid ?? 0) - (range.ask ?? 0);
        if (vol === 0) continue;

        const price = candle.low + (i * (candle.high - candle.low)) / numRows;
        if (price < low || price > high) continue;

        priceBuckets.set(price, (priceBuckets.get(price) || 0) + vol);
        deltaMap.set(price, (deltaMap.get(price) || 0) + delta);
      }
    }

    if (priceBuckets.size === 0) return;

    const sortedPrices = Array.from(priceBuckets.keys()).sort((a, b) => b - a);
    const maxVol = Math.max(...priceBuckets.values(), 1);

    // POC, VAH, VAL
    let pocPrice = null,
      pocVolume = 0;
    for (const [price, vol] of priceBuckets) {
      if (vol > pocVolume) {
        pocVolume = vol;
        pocPrice = price;
      }
    }

    const totalVol = Array.from(priceBuckets.values()).reduce(
      (a, b) => a + b,
      0
    );
    const priceVolumePairs = Array.from(priceBuckets.entries()).sort(
      (a, b) => b[1] - a[1]
    );
    let running = 0,
      included = [];
    for (const [p, v] of priceVolumePairs) {
      running += v;
      included.push(p);
      if (running >= totalVol * 0.7) break;
    }
    const vah = Math.max(...included);
    const val = Math.min(...included);

    const minVolThreshold = maxVol * 0.15;
    const demandZones = [],
      supplyZones = [];

    for (const price of sortedPrices) {
      const vol = priceBuckets.get(price);
      const delta = deltaMap.get(price) || 0;
      if (vol < minVolThreshold) continue;
      if (delta > vol * 0.3) demandZones.push(price);
      if (delta < -vol * 0.3) supplyZones.push(price);
    }

    const canvasWidth = this.canvas.width / dpr;

    const drawZone = (price, type) => {
      const y = this.priceToY(price) + topOffset;
      const height = rowHeight;

      ctx.fillStyle = zoneColors[type];
      ctx.fillRect(profileLeftX, y - height / 2, profileWidth + 100, height);

      ctx.fillStyle = zoneColors[type + "Right"];
      ctx.fillRect(
        profileLeftX + profileWidth + 100,
        y - height / 2,
        canvasWidth - (profileLeftX + profileWidth + 100),
        height
      );

      ctx.fillStyle = textColor;
      ctx.font = "8px monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(
        type === "demand" ? "Demand" : "Supply",
        profileLeftX + 40,
        y
      );
    };

    demandZones.slice(0, 3).forEach((p) => drawZone(p, "demand"));
    supplyZones.slice(0, 3).forEach((p) => drawZone(p, "supply"));

    ctx.save();
    ctx.font = "9px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    const barGap = 1.2; // Tiny margin between bars

    for (const price of sortedPrices) {
      const y = this.priceToY(price);
      if (y == null || y < visibleTop || y > visibleBottom) continue;

      const yAdj = y + topOffset;
      const vol = priceBuckets.get(price);
      const barLen = Math.max(2, (vol / maxVol) * profileWidth);

      const isPOC = price === pocPrice;
      const isMinor = vol < minVolThreshold;

      // Adjusted bar height and position for margin
      const barY = yAdj - barHeight / 2 + barGap / 2;
      const barH = barHeight - barGap;

      ctx.fillStyle = isPOC ? pocBarColor : isMinor ? minorBarColor : barColor;
      ctx.fillRect(profileLeftX, barY, barLen, barH);

      // Draw bottom border for each bar (adjusted for margin)
      ctx.save();
      ctx.strokeStyle = "#101010";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(profileLeftX, barY + barH);
      ctx.lineTo(profileLeftX + barLen, barY + barH);
      ctx.stroke();
      ctx.restore();

      if (!isMinor && barLen > profileWidth * 0.6) {
        ctx.fillStyle = textColor;
        ctx.fillText(
          this.utils.formatVolume(vol),
          profileLeftX + barLen + 4,
          yAdj
        );
      }
    }

    // Draw POC, VAH, VAL Lines
    const drawLine = (price, color) => {
      const y = this.priceToY(price) + topOffset;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(profileLeftX - 4, y);
      ctx.lineTo(profileLeftX + profileWidth + 100, y);
      ctx.stroke();
    };

    drawLine(pocPrice, "rgba(255, 255, 0, 0.4)");
    drawLine(vah, "rgba(0, 255, 0, 0.4)");
    drawLine(val, "rgba(255, 0, 0, 0.4)");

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
    //
    this.drawCandleFootprint(x, candle, {
      candleWidth: candleWidth,
      wickTop,
      wickHeight,
    });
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

  drawMarketSessions() {
    const ctx = this.ctx;
    const dpr = window.devicePixelRatio || 1;
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;

    const sessionColors = {
      Sydney: "rgba(173,216,230,0.5)",
      Tokyo: "rgba(100, 100, 255, 0.5)",
      London: "rgba(100, 255, 100, 0.5)",
      NewYork: "rgba(255, 100, 100, 0.5)",
    };

    const drawn = new Set();

    for (let candle of this.ohlcv) {
      const sessionNames = marketSessions.getSessionNames(candle.time * 1000); // candle.time is in seconds

      for (const session of sessionNames) {
        const key = `${session}-${DateTime.fromSeconds(
          candle.time
        ).toISODate()}`;
        if (drawn.has(key)) continue;
        drawn.add(key);

        const def = marketSessions.sessionDefs.find((s) => s.name === session);
        if (!def) continue;

        const localDate = DateTime.fromSeconds(candle.time)
          .setZone(def.tz)
          .startOf("day");
        const startUTC = localDate.set({ hour: def.start, minute: 0 }).toUTC();
        const endUTC = localDate.set({ hour: def.end, minute: 0 }).toUTC();

        const startX = this.timeToX(startUTC.toSeconds());
        const endX = this.timeToX(endUTC.toSeconds());

        if (startX == null || endX == null || isNaN(startX) || isNaN(endX))
          continue;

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
        ctx.textAlign = "left";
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

    this.drawMarketSessions();
    // Generate and draw orderbook once per render
    // console.log( ' this.ohlcv[this.ohlcv.length - 1]', this.ohlcv )

    //this.drawChartHeightRectangle( )
    this.drawDOM();
    // this.drawNewsAnnotations([ { time: this.ohlcv[this.ohlcv.length-7].time, impact: 'high', text: 'CPI YoY: 3.4%' },
    //     { time: this.ohlcv[this.ohlcv.length-3].time, impact: 'low', text: 'Tarrif on china 34%: 3.4%' }
    //  ])
    this.drawReferenceLevelsForIntraday(15); // for 15-minute chart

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
    }
    // Update news annotation positions without recreating them
    if (this.showNews) {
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
