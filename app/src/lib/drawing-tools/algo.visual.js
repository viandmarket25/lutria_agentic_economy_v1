class ZoneMarker {
  constructor(containerRef, candlestickChart, candlestickSeries, options = {}) {
    this.containerRef = containerRef; // HTML element that wraps the chart
    this.container = containerRef;
    this.candlestickChart = candlestickChart;
    this.candlestickSeries = candlestickSeries;
    this.options = options;

    this.points = [];   // [{ time, price }]
    this.zones = [];    // [{ fromTime, fromPrice, toTime, toPrice }]

    this.timeScale = this.candlestickChart.timeScale();
    this.dpr = window.devicePixelRatio || 1;

    this.createCanvas();
    this.setupCanvas();
    this.subscribeToChart();
  }

  /**
   * Public API
   * ------------------------------------------------------------------
   */
  markPoint(time, price) {
    if (time == null || price == null) return;
    this.points.push({ time: Number(time), price: Number(price) });
    this.redraw();
  }

  markZone(fromTime, fromPrice, toTime, toPrice) {
    if (
      fromTime == null ||
      fromPrice == null ||
      toTime == null ||
      toPrice == null
    )
      return;
    this.zones.push({
      fromTime: Number(fromTime),
      fromPrice: Number(fromPrice),
      toTime: Number(toTime),
      toPrice: Number(toPrice),
    });
    this.redraw();
  }

  // --------------------------------------------------
  // Bulk setters
  // --------------------------------------------------
  /**
   * Pass an array of point objects: [{ time, price }]
   */
  setPoints(points = []) {
    points.forEach(({ time, price }) => {
      if (time == null || price == null) return;
      this.points.push({ time: this.normalizeTime(time), price: Number(price) });
    });
    this.redraw();
  }

  /**
   * Pass an array of zone objects: [{ fromTime, fromPrice, toTime, toPrice }]
   */
  setZones(zones = []) {
    zones.forEach(({ fromTime, fromPrice, toTime, toPrice }) => {
      if (
        fromTime == null ||
        fromPrice == null ||
        toTime == null ||
        toPrice == null
      )
        return;
      this.zones.push({
        fromTime: this.normalizeTime(fromTime),
        fromPrice: Number(fromPrice),
        toTime: this.normalizeTime(toTime),
        toPrice: Number(toPrice),
      });
    });
    this.redraw();
  }

  /**
   * Accept a mixed array of points and zones.
   * Zone objects must contain fromTime & toTime; otherwise treated as point.
   */
  setData(items = []) {
    items.forEach((item) => {
      if (item && "fromTime" in item && "toTime" in item) {
        // zone
        this.setZones([item]);
      } else {
        // point
        this.setPoints([item]);
      }
    });
  }

  clear() {
    this.points = [];
    this.zones = [];
    this.redraw();
  }

  /**
   * Internal helpers
   * ------------------------------------------------------------------
   */
  createCanvas() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "30"; // above TradeArea (20)
    canvas.style.willChange = "transform";
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    this.canvas = canvas;
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
  }

  setupCanvas() {
    const { width, height } = this.container.getBoundingClientRect();
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;

    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(this.dpr, this.dpr);
  }

  subscribeToChart() {
    const timeScale = this.candlestickChart.timeScale();
    // Redraw on every visible change
    this.candlestickChart.subscribeCrosshairMove(() => this.redraw());
    timeScale.subscribeVisibleTimeRangeChange(() => this.redraw());

    // Redraw on resize
    this.resizeObserver = new ResizeObserver(() => {
      this.setupCanvas();
      this.redraw();
    });
    this.resizeObserver.observe(this.container);
  }

  /**
   * Drawing
   * ------------------------------------------------------------------
   */
  redraw() {
    if (!this.canvas) return;
    this.setupCanvas();
    // clear
    this.ctx.clearRect(0, 0, this.canvas.width / this.dpr, this.canvas.height / this.dpr);

    // Draw zones first (behind points)
    this.zones.forEach((z) => this.drawZone(z));
    this.points.forEach((p) => this.drawPoint(p));
  }

  drawPoint({ time, price }) {
    const x = this.timeToX(time);
    const y = this.priceToY(price);
    if (x == null || y == null) return;

    const radius = 8;
    this.ctx.save();
    // inner lighter fill
    const fill = this.options.pointFillColor || "rgba(255, 193, 7, 0.3)"; // light amber
    const stroke = this.options.pointBorderColor || "#FFC107"; // solid amber border
    this.ctx.fillStyle = fill;
    this.ctx.strokeStyle = stroke;
    this.ctx.lineWidth = 0.8;
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.stroke();
    this.ctx.restore();
  }

  drawZone({ fromTime, fromPrice, toTime, toPrice }) {
    const x1 = this.timeToX(fromTime);
    const y1 = this.priceToY(fromPrice);
    const x2 = this.timeToX(toTime);
    const y2 = this.priceToY(toPrice);
    if ([x1, y1, x2, y2].some((v) => v == null)) return;

    const left = Math.min(x1, x2);
    const top = Math.min(y1, y2);
    const width = Math.abs(x2 - x1);
    const height = Math.abs(y2 - y1);

    this.ctx.save();
    this.ctx.fillStyle = this.options.zoneFillColor || "rgba(12, 72, 102, 0.4)"; // blue with alpha
    this.ctx.strokeStyle = this.options.zoneStrokeColor || "rgba(24, 62, 119, 0.0)";
    this.ctx.lineWidth = 1;
    this.ctx.fillRect(left, top, width, height);
    this.ctx.strokeRect(left, top, width, height);
    this.ctx.restore();
  }

  /**
   * Utility
   */
  normalizeTime(t) {
    const n = Number(t);
    return n > 1e12 ? Math.floor(n / 1000) : n; // if ms convert to s
  }

  /**
   * Conversion helpers
   */
  timeToX(time) {
    return this.candlestickChart.timeScale().timeToCoordinate(Number(time));
  }

  priceToY(price) {
    return this.candlestickSeries.priceToCoordinate(Number(price));
  }

  destroy() {
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.canvas?.parentNode) this.canvas.parentNode.removeChild(this.canvas);
  }
}

export default ZoneMarker;
