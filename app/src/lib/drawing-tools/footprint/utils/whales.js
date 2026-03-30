class WhaleDrawer {
  constructor(ctx, chart, candlestickSeries) {
    this.candlestickSeries = candlestickSeries;
    this.chart = chart;
    this.ctx = ctx;
    this.frame = 0;
    this.orders = [];

  }

  formatVolume(vol) {
    //return 'm'
    if (vol >= 1e9) {
      return `${(vol / 1e9).toFixed(1)}B`;
    } else if (vol >= 1e6) {
      return `${(vol / 1e6).toFixed(1)}M`;
    } else if (vol >= 1e3) {
      return `${(vol / 1e3).toFixed(1)}K`;
    }
    if (vol <= 0) {
      return vol.toFixed();
    }
    return (vol = 0 ? 0 : vol.toFixed(2)); //> 0? vol.toFixed(1) : vol.toFixed(0);
  }

  addOrder(order) {
    // check order size to determine whale activity
    //function getWhaleTier(orderSizeUsd) {
    if (order.size * order.price >= 1_000_000)
      this.orders.push({
        label: this.formatVolume(order.size * order.price),
        price: order.price,
        time: order.time,
        size: order.size,
        side: order.side,
        emoji: "🐳",
        sound: "boom",
        glow: "strong",
      }); // return { emoji: '🐋', sound: 'boom', glow: 'strong' };
    if (order.size * order.price >= 200_000)
      this.orders.push({
        label: this.formatVolume(order.size * order.price),
        price: order.price,
        time: order.time,
        size: order.size,
        side: order.side,
        emoji: "🐋",
        sound: "thump",
        glow: "medium",
      }); // return { emoji: '🐳', sound: 'thump', glow: 'medium' };
    if (order.size * order.price >= 50_000)
      this.orders.push({
        label: this.formatVolume(order.size * order.price),
        price: order.price,
        time: order.time,
        size: order.size,
        size: order.side,
        emoji: "🦐",
        sound: "blip",
        glow: "soft",
      }); // return { emoji: '🐬', sound: 'blip', glow: 'soft' };
    //

    if  (this.orders.length>100)  this.orders.shift()
    return;
  }

  timeToX(time) {
    const logical = this.chart.timeScale().timeToCoordinate(time);
    return logical;
  }

  priceToY(price) {
    return this.candlestickSeries.priceToCoordinate(price) || 0;
  }

  drawWhales() {
    if (this.chart) {
      for (let i = 0; i < this.orders.length; i++) {
        const order = this.orders[i];
        const wx = this.timeToX(order.time);
        const yx = this.priceToY(order.price);
        // { side: "buy", label: "1.2M" }
        this.drawWhaleAt(wx, yx, { side: order.side, label: order.label }, order.emoji);
      }
    } else {
      console.log('chart not found', this.chart)
    }
  }

  drawWhaleAt(x, y, { side = "buy", label = "" } = {}, emoji) {
    const ctx = this.ctx;
    const whaleOffset = 40;
    // Animate floating offset
    const amplitude = 6;
    const speed = 0.07;
    const floatOffset = Math.sin(this.frame * speed) * amplitude;

    const whaleX = x + (side === "buy" ? -30 : 30);
    const whaleY = y - whaleOffset + floatOffset;

    // Draw glowing bezier curve
    ctx.save();
    ctx.strokeStyle = side === "buy" ? "#00C896" : "#FF5C5C";
    ctx.lineWidth = 0.8;
    ctx.shadowColor = ctx.strokeStyle + "88";
    ctx.shadowBlur = 0.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x,
      y - whaleOffset / 2,
      whaleX,
      whaleY + 15,
      whaleX,
      whaleY
    );
    ctx.stroke();
    ctx.restore();

    // Draw whale emoji with shadow
    ctx.save();
    ctx.font = "28px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "#000000AA";
    ctx.shadowBlur = 4;
    ctx.fillText(emoji, whaleX, whaleY);
    ctx.restore();

    // Draw label bubble
    if (label) {
      ctx.save();
      ctx.font = "10px Arial";
      const paddingX = 4;
      const paddingY = 4;
      const textWidth = ctx.measureText(label).width;
      const labelWidth = textWidth + paddingX * 2;
      const labelHeight = 20;

      const labelX = whaleX - labelWidth / 2;
      const labelY = whaleY - 35;

      // Bubble background
      ctx.fillStyle = side === "buy" ? "#00C896DD" : "#FF5C5CDD";
      ctx.strokeStyle = "#00000055";
      ctx.lineWidth = 1;
     // ctx.shadowColor = "#00000055";
      ctx.shadowBlur = 1;

      ctx.beginPath();
      ctx.roundRect(labelX, labelY, labelWidth, labelHeight, 8);
      ctx.fill();
      ctx.stroke();

      // Label text
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, whaleX, labelY + labelHeight / 2);
      ctx.restore();
    }

    this.frame++;
  }
}

// Polyfill for roundRect if not supported (optional)
CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  this.beginPath();
  this.moveTo(x + r, y);
  this.arcTo(x + w, y, x + w, y + h, r);
  this.arcTo(x + w, y + h, x, y + h, r);
  this.arcTo(x, y + h, x, y, r);
  this.arcTo(x, y, x + w, y, r);
  this.closePath();
  return this;
};

export default WhaleDrawer;
