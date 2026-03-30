class TradeArea {
  constructor(containerRef, candlestickChart, candlestickSeries, options) {
    this.trades = null;
    this.containerRef = containerRef;
    this.container = containerRef;
    this.candlestickChart = candlestickChart;
    this.candlestickSeries = candlestickSeries;
    this.infoBoxUI = {};
    this.timeScale = this.candlestickChart.timeScale();
    this.updateInterval = 15;
    this.options = options;
    this.theme = options.theme.options[options.theme.active];
    // --------------- create ctx
    this.createCanvas();
    this.setupCanvas();
  }

  createCanvas() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "20";
    canvas.style.willChange = "transform";
    canvas.style.position = "absolute";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    this.canvas = canvas;
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    return canvas;
  }

  setupCanvas() {
    const { width, height } = this.container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.dpr = dpr;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.ctx.scale(dpr, dpr);
    // Remove debug log
  }


  drawRRRBox(ctx, trade) {
    const entryPrice = trade.entry.close;
    const exitPrice = trade.exit.close;
    const slPrice = trade.sl;
    const tpPrice = trade.tp;
    const entryTime = trade.entry.time;
    const exitTime = trade.exit.time;
    const direction = trade.type;
    const profit = trade.profit || 0;
    const tradeId = trade.id || 1;

    const xStart = this.timeToX(entryTime);
    const xEnd = this.timeToX(exitTime);
    const yEntry = this.priceToY(entryPrice);
    const ySL = this.priceToY(slPrice);
    const yTP = this.priceToY(tpPrice);
    const yExit = this.priceToY(exitPrice);

    if (!xStart || !xEnd || !yEntry || !ySL || !yTP) return;

    const width = Math.abs(xEnd - xStart);
    const panelPadding = 8;
    const panelHeight = 14;
    const labelMargin = 5;

    // Calculate RRR and potential outcomes
    const rrr = Math.abs((tpPrice - entryPrice) / (entryPrice - slPrice)).toFixed(2);
    const riskAmount = Math.abs(entryPrice - slPrice).toFixed(2);
    const rewardAmount = Math.abs(tpPrice - entryPrice).toFixed(2);

    // Colors
    const profitZoneColor = "rgba(38, 166, 154, 0.3)";
    const lossZoneColor = "rgba(239, 83, 80, 0.3)";
    const earlyExitColor = "rgba(158, 158, 158, 0.12)"; // Gray for early exit
    const panelBgColor = "rgba(33, 33, 33, 0.9)";
    const textColor = "#FFFFFF";
    const profitTextColor = "#4CAF50";
    const lossTextColor = "#F44336";

    // Create arrow based on direction
    const arrow = direction === "long" ? "▲" : "▼";
    const arrowColor = direction === "long" ? profitTextColor : lossTextColor;

    // Format profit text
    const profitText = `${profit >= 0 ? '+' : ''}${profit.toLocaleString()}`;
    const profitColor = profit >= 0 ? profitTextColor : lossTextColor;

    // Check if trade closed early
    const isEarlyExit = (direction === "long" && exitPrice < tpPrice && exitPrice > slPrice) ||
      (direction === "short" && exitPrice > tpPrice && exitPrice < slPrice);

    ctx.save();

    // Draw profit/loss zones with solid fills
    if (direction === "long") {
      // Profit zone
      ctx.fillStyle = isEarlyExit ? earlyExitColor : profitZoneColor;
      ctx.fillRect(xStart, yTP, width, yEntry - yTP);

      // Loss zone
      ctx.fillStyle = lossZoneColor; //profitZoneColor;
      ctx.fillRect(xStart, yEntry, width, ySL - yEntry);

      // Early exit indicator
      if (isEarlyExit) {
        ctx.fillStyle = earlyExitColor;
        ctx.fillRect(xStart, yExit, width, yEntry - yExit);
      }
    } else {
      // Profit zone
      ctx.fillStyle = isEarlyExit ? earlyExitColor : profitZoneColor;
      ctx.fillRect(xStart, yEntry, width, yTP - yEntry);

      // Loss zone
      ctx.fillStyle = lossZoneColor //profitZoneColor;
      ctx.fillRect(xStart, ySL, width, yEntry - ySL);

      // Early exit indicator
      if (isEarlyExit) {
        ctx.fillStyle = earlyExitColor;
        ctx.fillRect(xStart, yEntry, width, yExit - yEntry);
      }
    }

    // Draw info panels
    const drawPanel = (text, x, y, isMain = false, options = {}) => {
      ctx.save();
      ctx.font = `${isMain ? 'bold' : 'normal'} 9px Inter, sans-serif`;

      if (options.isEntry) {
        // Calculate total width for positioning
        const arrowWidth = ctx.measureText(arrow).width;
        const idWidth = ctx.measureText(`#${tradeId}`).width;
        const priceWidth = ctx.measureText(`${entryPrice}`).width;
        const profitWidth = ctx.measureText(profitText).width;
        const totalWidth = arrowWidth + idWidth + priceWidth + profitWidth + panelPadding * 4;

        // Draw panel background
        /*
        ctx.fillStyle = panelBgColor;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 0.2;
        ctx.shadowOffsetY = 0.2;
        ctx.fillRect(x, y - panelHeight / 2, totalWidth, panelHeight);
        */

        // Draw components
        let xOffset = x + panelPadding;

        // Draw arrow
        /*
        ctx.fillStyle = arrowColor;
        ctx.fillText(arrow, xOffset, y + 2.6);
        xOffset += arrowWidth + 4;
        */

        // Draw ID
        ctx.fillStyle = textColor;
        ctx.fillText(`#${tradeId}`, xOffset, y + 2.6);
        xOffset += idWidth + 4;

        // Draw price
        ctx.fillText(`${ Math.fround(entryPrice).toFixed(3) }`, xOffset, y + 2.6);
        xOffset += priceWidth + 4;

        // Draw profit
        ctx.fillStyle = profitColor;
        ctx.fillText(profitText, xOffset, y + 2.6);
      } else {
        /*
        const metrics = ctx.measureText(text);
        const panelWidth = metrics.width + panelPadding * 2;

        ctx.fillStyle = panelBgColor;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 0.2;
        ctx.shadowOffsetY = 0.2;
        ctx.fillRect(x, y - panelHeight / 2, panelWidth, panelHeight);

        ctx.fillStyle = textColor;
        ctx.textAlign = "left";
        ctx.fillText(text, x + panelPadding, y + 2.6);
        */
      }

      ctx.restore();
    };

    // Position panels

    if (direction === "long") {
      drawPanel(`TP: ${tpPrice}`, xStart, yTP - labelMargin);
      drawPanel('', xStart, yEntry - labelMargin, false, { isEntry: true });
      drawPanel(`SL: ${slPrice}`, xStart, ySL + labelMargin + panelHeight);
      drawPanel(`R:R ${rrr}`, xStart, (yTP + ySL) / 2, true);
    } else {
      drawPanel(`SL: ${slPrice}`, xStart, ySL - labelMargin);
      drawPanel('', xStart, yEntry + labelMargin, false, { isEntry: true });
      drawPanel(`TP: ${tpPrice}`, xStart, yTP + labelMargin + panelHeight);
      drawPanel(`R:R ${rrr}`, xStart, (yTP + ySL) / 2, true);
    }


    ctx.restore();
  }


  timeToX(time) {
    const logical = this.candlestickChart.timeScale().timeToCoordinate(time);
    return logical;
  }

  priceToY(price) {
    return this.candlestickSeries.priceToCoordinate(price) || 0;
  }

  formatTime(time) {
    if (!time) return 0;
    // Convert to number
    time = Number(time);
    return time;
  }

  async plot() {
    // Only clear and redraw, do not resize canvas here
    this.setupCanvas();
    this.ctx.clearRect(
      0,
      0,
      this.canvas.width / this.dpr,
      this.canvas.height / this.dpr
    );
    if (!this.history || !this.history.length) return;
    this.history.forEach((trade) => {
      this.drawRRRBox(this.ctx, trade);
    });
  }

  async plotTrades(trades) {
    trades = trades.map((trade) => {
      //console.log("Processing trade:", trade);
      return {
        ...trade,
        entry: {
          time: Number(trade.openTime / 1000), // Ensure number
          close: Number(trade.openPrice),
        },
        exit: {
          time: Number(trade.closeTime / 1000),
          close: Number(trade.closePrice),
        },
        type: trade.type === "buy" ? "long" : "short",
        tp: Number(trade.takeProfit),
        sl: Number(trade.stopLoss),
        profit: trade.profit,
      };
    });

    this.history = trades;
    console.log("Plotting trades:", this.history);
    await this.plot();
    this.draw();
    return Promise.resolve();
  }

  draw() {
    let lastUpdateTime = 0;
    const updateInterval = this.updateInterval; // Update every 100ms
    const timeScale = this.candlestickChart.timeScale();
    const monitorPriceScale = () => {
      const now = performance.now();
      if (now - lastUpdateTime > updateInterval) {
        this.plot();
        lastUpdateTime = now;
      }
      requestAnimationFrame(monitorPriceScale);
    };

    monitorPriceScale(); // Start monitoring
    // Subscribe to chart updates
    this.candlestickChart.subscribeCrosshairMove(() => {
      this.plot();
    });
    timeScale.subscribeVisibleTimeRangeChange(() => {
      this.plot();
    });
    //console.log('price scale: ', priceScale, Object.entries(priceScale))
    // Handle resizing
    const resizeObserver = new ResizeObserver(() => {
      this.plot();
    });
    resizeObserver.observe(this.container);
  }

  // Add destructor to clean up
  destroy() {
    if (this.unsubscribers) {
      this.unsubscribers.forEach((fn) => fn());
      this.unsubscribers = [];
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this.canvas?.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }

  clearAllTrades() {
    return;
    const chartContainer = this.containerRef;
    const existingTrades = chartContainer.querySelectorAll(".trade-container");
    if (existingTrades) {
      existingTrades.forEach((trade) => trade.remove());
    }
  }
}
export default TradeArea;
