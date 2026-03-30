class WhaleDrawer {
  constructor(ctx, chart, candlestickSeries) {
    this.candlestickSeries = candlestickSeries;
    this.chart = chart;
    this.ctx = ctx;
    this.frame = 0;
    this.orders = [];
    this.audioContext = null;
    this.soundsLoaded = false;
    this.sounds = {};

    // Initialize audio if supported
    this.initAudio();
  }

  initAudio() {
    try {
      // Create audio context only if browser supports it
      if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
        this.audioContext = new (AudioContext || webkitAudioContext)();
        //this.loadSounds();
      }
    } catch (e) {
      console.warn('Audio not supported in this browser');
    }
  }

  loadSounds() {
    const soundMap = {
      'boom': 'https://example.com/sounds/boom.mp3',  // Replace with actual URLs
      'thump': 'https://example.com/sounds/thump.mp3',
      'blip': 'https://example.com/sounds/blip.mp3'
    };

    const loadPromises = Object.entries(soundMap).map(([name, url]) => {
      return fetch(url)
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => this.audioContext.decodeAudioData(arrayBuffer))
        .then(audioBuffer => {
          this.sounds[name] = audioBuffer;
        })
        .catch(error => console.error(`Error loading sound ${name}:`, error));
    });

    Promise.all(loadPromises)
      .then(() => {
        this.soundsLoaded = true;
        console.log('All whale sounds loaded');
      })
      .catch(error => console.error('Error loading sounds:', error));
  }

  playSound(soundName) {
    if (!this.audioContext || !this.soundsLoaded || !this.sounds[soundName]) return;

    const source = this.audioContext.createBufferSource();
    source.buffer = this.sounds[soundName];
    source.connect(this.audioContext.destination);
    source.start(0);
  }

  formatVolume(vol) {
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
    return vol === 0 ? '0' : vol.toFixed(2);
  }

  addOrder(order) {
    //console.log(order)
    const orderValue = order.size * order.price;
    let whaleData = null;

    // Determine whale tier based on order size
    if (orderValue >= 1_000_000) {
      whaleData = {
        label: this.formatVolume(orderValue),
        price: order.price,
        time: order.time,
        size: order.size,
        emoji: "🐳",
        sound: "boom",
        glow: "strong",
        side: order.side || "buy",
        createdAt: Date.now(),
        lifespan: 15000, // 15 seconds lifespan
        opacity: 1,
        offsetFactor: Math.random() * 0.6 + 0.7, // Random offset factor between 0.7-1.3
      };
    } else if (orderValue >= 200_000) {
      whaleData = {
        label: this.formatVolume(orderValue),
        price: order.price,
        time: order.time,
        size: order.size,
        emoji: "🐋",
        sound: "thump",
        glow: "medium",
        side: order.side || "buy",
        createdAt: Date.now(),
        lifespan: 10000, // 10 seconds lifespan
        opacity: 1,
        offsetFactor: Math.random() * 0.4 + 0.8, // Random offset factor between 0.8-1.2
      };
    } else if (orderValue >= 50_000) {
      whaleData = {
        label: this.formatVolume(orderValue),
        price: order.price,
        time: order.time,
        size: order.size,
        emoji: "🦐",
        sound: "blip",
        glow: "soft",
        side: order.side || "buy",
        createdAt: Date.now(),
        lifespan: 7000, // 7 seconds lifespan
        opacity: 1,
        offsetFactor: Math.random() * 0.3 + 0.9, // Random offset factor between 0.9-1.2
      };
    }

    if (whaleData) {
      this.orders.push(whaleData);
      this.playSound(whaleData.sound);

      // Limit the number of orders to prevent performance issues
      if (this.orders.length > 30) {
        this.orders.shift(); // Remove oldest order
      }
    }
  }

  timeToX(time) {
    const logical = this.chart.timeScale().timeToCoordinate(time);
    return logical;
  }

  priceToY(price) {
    return this.candlestickSeries.priceToCoordinate(price) || 0;
  }

  drawWhales() {
    if (!this.chart) {
      console.log('chart not found', this.chart);
      return;
    }

    const now = Date.now();
    const visibleOrders = [];

    // Update order states and filter out expired ones
    for (let i = this.orders.length - 1; i >= 0; i--) {
      const order = this.orders[i];
      const age = now - order.createdAt;

      // Calculate opacity based on age
      if (age > order.lifespan) {
        // Remove expired orders
        this.orders.splice(i, 1);
        continue;
      }

      // Fade out as the order gets older
      if (age > order.lifespan * 0.7) {
        order.opacity = 1 - ((age - (order.lifespan * 0.7)) / (order.lifespan * 0.3));
      }

      visibleOrders.push(order);
    }

    // Sort orders by time to ensure consistent drawing order
    visibleOrders.sort((a, b) => a.time - b.time);

    // Draw each visible order
    for (const order of visibleOrders) {
      const wx = this.timeToX(order.time);
      const yx = this.priceToY(order.price);

      if (wx !== null && wx !== undefined && !isNaN(wx) &&
        yx !== null && yx !== undefined && !isNaN(yx)) {
        this.drawWhaleAt(
          wx,
          yx,
          {
            side: order.side,
            label: order.label,
            opacity: order.opacity,
            glow: order.glow,
            offsetFactor: order.offsetFactor
          },
          order.emoji
        );
      }
    }
  }

  drawWhaleAt(x, y, { side = "buy", label = "", opacity = 1, glow = "medium", offsetFactor = 1 } = {}, emoji) {
    const ctx = this.ctx;

    // Apply dynamic offset based on offsetFactor to prevent stacking
    const baseWhaleOffset = 40 * offsetFactor;
    const horizontalOffset = (side === "buy" ? -30 : 30) * offsetFactor;

    // Create more natural animation with multiple sine waves
    const primaryAmplitude = 6;
    const secondaryAmplitude = 3;
    const primarySpeed = 0.07;
    const secondarySpeed = 0.03;

    // Combine two sine waves with different frequencies for more organic movement
    const floatOffset =
      (Math.sin(this.frame * primarySpeed) * primaryAmplitude) +
      (Math.sin(this.frame * secondarySpeed + 1) * secondaryAmplitude);

    // Add slight horizontal movement for more lifelike effect
    const horizontalFloat = Math.sin(this.frame * 0.04) * 3;

    const whaleX = x + horizontalOffset + horizontalFloat;
    const whaleY = y - baseWhaleOffset + floatOffset;

    // Apply opacity to all drawn elements
    ctx.globalAlpha = opacity;

    // Draw dynamic bezier curve with varying control points
    ctx.save();
    const curveColor = side === "buy" ? "#00C896" : "#FF5C5C";
    ctx.strokeStyle = curveColor;
    ctx.lineWidth = 3;

    // Adjust glow strength based on whale tier
    let glowStrength = 8;
    if (glow === "strong") glowStrength = 12;
    if (glow === "soft") glowStrength = 5;

    ctx.shadowColor = curveColor + "88";
    ctx.shadowBlur = glowStrength;

    // Create dynamic curve with slight variation
    const curveVariation = Math.sin(this.frame * 0.02) * 5;

    ctx.beginPath();
    ctx.moveTo(x, y);

    // Dynamic control points for more natural curve
    const cp1x = x + (whaleX - x) * 0.2;
    const cp1y = y - baseWhaleOffset * 0.3 + curveVariation;
    const cp2x = x + (whaleX - x) * 0.7;
    const cp2y = whaleY + 15 - curveVariation;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, whaleX, whaleY);
    ctx.stroke();
    ctx.restore();

    // Draw whale emoji with shadow and slight rotation
    ctx.save();
    const rotation = Math.sin(this.frame * 0.03) * 0.1; // Subtle rotation
    ctx.translate(whaleX, whaleY);
    ctx.rotate(rotation);
    ctx.font = "28px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "#000000AA";
    ctx.shadowBlur = 4;
    ctx.fillText(emoji, 0, 0);
    ctx.restore();

    // Draw label bubble with animation
    if (label) {
      ctx.save();
      ctx.font = "10px Arial";
      const paddingX = 8;
      const labelHeight = 20;
      const textWidth = ctx.measureText(label).width;
      const labelWidth = textWidth + paddingX * 2;

      // Animate label position slightly
      const labelBobbing = Math.sin(this.frame * 0.1) * 2;
      const labelX = whaleX - labelWidth / 2;
      const labelY = whaleY - 35 + labelBobbing;

      // Bubble background with glow effect
      ctx.fillStyle = side === "buy" ? "#00C896DD" : "#FF5C5CDD";
      ctx.strokeStyle = "#00000055";
      ctx.lineWidth = 1;
      ctx.shadowColor = side === "buy" ? "#00C89677" : "#FF5C5C77";
      ctx.shadowBlur = glowStrength * 0.7;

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

    // Reset global alpha
    ctx.globalAlpha = 1;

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
