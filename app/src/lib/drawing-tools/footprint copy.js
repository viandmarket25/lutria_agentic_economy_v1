class FootprintChart {
    constructor(container, chart, candlestickSeries) {
        this.container = container;
        this.chart = chart;
        this.candlestickSeries = candlestickSeries;
        this.canvas = this.createCanvas();
        this.ctx = this.canvas.getContext('2d');
        this.footprintData = new Map(); // Cache for footprint data
        this.visible = true;
        this.renderRequested = false;
        this.lastRenderTime = 0;
        this.frameInterval = 1000 / 20; // 30 FPS target
        this.scaleChangeInProgress = false;
        this.scaleXInProgress = false;
        this.scaleYInProgress = false;
        this.lastScaleTime = 0;
        this.scaleThrottle = 16; // ~60fps
        this.bindEvents();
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

    bindEvents() {
        let rafId;
        let lastRenderTime = 0;
        const renderThrottle = 16; // ~60fps

        const throttledRender = (timestamp) => {
            if (!this.renderRequested) {
                this.renderRequested = true;
                rafId = requestAnimationFrame((now) => {
                    if (now - lastRenderTime >= renderThrottle) {
                        this.render();
                        lastRenderTime = now;
                    }
                    this.renderRequested = false;
                });
            }
        };

        // Handle both X and Y scaling through logical range changes
        this.chart.timeScale().subscribeVisibleLogicalRangeChange(() => {
            this.scaleInProgress = true;
            throttledRender();
            clearTimeout(this.scaleTimeout);
            this.scaleTimeout = setTimeout(() => {
                this.scaleInProgress = false;
                this.render();
            }, 100);
        });

        // Subscribe to crosshair and click events
        this.chart.subscribeClick(throttledRender);
        this.chart.subscribeCrosshairMove(throttledRender);

        // Handle resize
        const resizeObserver = new ResizeObserver(throttledRender);
        resizeObserver.observe(this.container);
    }

    generatePriceLevels(candle) {
        // Cache check
        const key = `${candle.time}-${candle.high}-${candle.low}`;
        if (this.footprintData.has(key)) {
            return this.footprintData.get(key);
        }

        const levels = [];
        const numLevels = 10;
        const priceStep = (candle.high - candle.low) / numLevels;

        for (let i = 0; i < numLevels; i++) {
            const price = candle.low + (priceStep * i);
            levels.push({
                price: parseFloat(price.toFixed(5)),
                bidVolume: Math.floor(Math.random() * 20) * 100 + 100,
                askVolume: Math.floor(Math.random() * 20) * 100 + 100
            });
        }

        // Cache the result
        this.footprintData.set(key, levels);
        return levels;
    }

    getVisibleRange() {
        const timeScale = this.chart.timeScale();
        const visibleRange = timeScale.getVisibleRange();

        if (!visibleRange) return null;

        return {
            from: Math.floor(visibleRange.from),
            to: Math.ceil(visibleRange.to)
        };
    }

    formatVolume(vol) {
        return vol >= 1000 ? `${(vol/1000).toFixed(1)}K` : vol.toString();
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

    drawMiniCandle(ctx, x, candle) {
        const candleWidth = 3; // Slim candle width
        const y_open = this.candlestickSeries.priceToCoordinate(candle.open);
        const y_close = this.candlestickSeries.priceToCoordinate(candle.close);
        const y_high = this.candlestickSeries.priceToCoordinate(candle.high);
        const y_low = this.candlestickSeries.priceToCoordinate(candle.low);
        if (!y_open || !y_close || !y_high || !y_low) return;
        const isGreen = candle.close >= candle.open;
        // Draw wick
        ctx.beginPath();
        ctx.strokeStyle = isGreen ? 'rgba(76, 175, 80, 0.6)' : 'rgba(255, 82, 82, 0.6)';
        ctx.lineWidth = 1;
        ctx.moveTo(x - 30, y_high);
        ctx.lineTo(x - 30, y_low);
        ctx.stroke();
        // Draw body
        ctx.fillStyle = isGreen ? 'rgba(76, 175, 80, 1)' : 'rgba(255, 82, 82, 1)';
        const bodyHeight = Math.abs(y_close - y_open);
        ctx.fillRect(x - 30 - candleWidth, Math.min(y_open, y_close), candleWidth * 2, bodyHeight);
    }

    drawVolumeBar(ctx, x, y, volume, maxVolume, isAsk) {
        const maxWidth = 20; // Maximum bar width
        const width = Math.max(1, (volume / maxVolume) * maxWidth);
        const barHeight = 12;

        ctx.fillStyle = isAsk ?
            'rgba(255, 82, 82, 0.45)' :
            'rgba(76, 175, 80, 0.45)';

        if (isAsk) {
            ctx.fillRect(x + 5, y - barHeight/2, width, barHeight);
        } else {
            ctx.fillRect(x - 5 - width, y - barHeight/2, width, barHeight);
        }
    }

    drawFootprintLevel(ctx, x, y, level, maxVolume) {
        // Draw volume bars first (background)
        this.drawVolumeBar(ctx, x, y, level.bidVolume, maxVolume, false);
        this.drawVolumeBar(ctx, x, y, level.askVolume, maxVolume, true);

        // const bidColor = level.bidVolume > level.askVolume
        //     ? 'rgba(76, 175, 80, 0.9)'
        //     : 'rgba(76, 175, 80, 0.4)';
        // const askColor = level.askVolume > level.bidVolume
        //     ? 'rgba(255, 82, 82, 0.9)'
        //     : 'rgba(255, 82, 82, 0.4)';
        const bidColor = level.bidVolume > level.askVolume
            ? 'rgba(210, 215, 210, 0.9)'
            : 'rgba(237, 242, 237, 0.92)';
        const askColor = level.askVolume > level.bidVolume
            ? 'rgba(210, 215, 210, 0.9)'
            : 'rgba(237, 242, 237, 0.92)';

        // Draw text on top of bars
        ctx.fillStyle = bidColor;
        ctx.textAlign = 'right';
        ctx.fillText(this.formatVolume(level.bidVolume), x - 7, y + 4);

        ctx.fillStyle = askColor;
        ctx.textAlign = 'left';
        ctx.fillText(this.formatVolume(level.askVolume), x + 7, y + 4);
    }

    // Add method for real-time updates
    updateCandle(candle) {
        const key = `${candle.time}-${candle.high}-${candle.low}`;
        this.originalCandles.set(candle.time, candle);

        // Generate or update footprint data
        const levels = this.generatePriceLevels(candle);
        this.footprintData.set(key, levels);

        requestAnimationFrame(() => this.render());
    }

    // Optimize render loop
    render() {
        if (!this.visible) return;

        const now = performance.now();
        if (this.scaleInProgress) {
            if (now - this.lastScaleTime < this.scaleThrottle) {
                requestAnimationFrame(() => this.render());
                return;
            }
        }
        this.lastScaleTime = now;

        const { width, height } = this.container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        // Scale canvas for retina displays
        this.canvas.width = width * dpr;
        this.canvas.height = height * dpr;
        this.canvas.style.width = `${width}px`;
        this.canvas.style.height = `${height}px`;

        this.ctx.scale(dpr, dpr);

        const visibleRange = this.getVisibleRange();
        if (!visibleRange) return;

        // Optimize rendering during scaling
        const levelStep = (this.scaleXInProgress || this.scaleYInProgress) ? 2 : 1;
        const skipDetailsDuringScale = this.scaleXInProgress || this.scaleYInProgress;

        // Calculate max volume for scaling
        let maxVolume = 0;
        this.footprintData.forEach(levels => {
            levels.forEach(level => {
                maxVolume = Math.max(maxVolume, level.bidVolume, level.askVolume);
            });
        });

        const visibleCandles = Array.from(this.footprintData.entries())
            .filter(([key]) => {
                const time = parseInt(key.split('-')[0]);
                return time >= visibleRange.from && time <= visibleRange.to;
            });

        // Draw in reverse to handle overlapping
        [...visibleCandles].reverse().forEach(([key, levels]) => {
            const [time] = key.split('-');
            const x = this.chart.timeScale().timeToCoordinate(parseInt(time));
            if (!x) return;

            // Draw mini candle
            const candle = this.originalCandles.get(parseInt(time));
            if (candle) {
                this.drawMiniCandle(this.ctx, x, candle);
            }

            // Draw footprint levels
            if (skipDetailsDuringScale) {
                // Render fewer levels during scaling
                const reducedLevels = levels.filter((_, i) => i % 2 === 0);
                reducedLevels.forEach(level => {
                    const y = this.candlestickSeries.priceToCoordinate(level.price);
                    if (!y) return;
                    this.drawFootprintLevel(this.ctx, x, y, level, maxVolume);
                });
            } else {
                // Render all levels when not scaling
                levels.forEach(level => {
                    const y = this.candlestickSeries.priceToCoordinate(level.price);
                    if (!y) return;
                    this.drawFootprintLevel(this.ctx, x, y, level, maxVolume);
                });
            }
        });
    }

    // Method to simulate real-time updates
    startSimulation(initialCandles) {
        let index = 0;
        const updateInterval = 1000; // 1 second intervals

        const simulateUpdate = () => {
            if (index >= initialCandles.length) {
                index = 0; // Reset to create continuous loop
            }

            const candle = initialCandles[index];
            // Simulate real-time changes
            const modifiedCandle = {
                ...candle,
                volume: candle.volume * (0.8 + Math.random() * 0.4), // Random volume variation
                // Add more random variations as needed
            };

            this.updateCandle(modifiedCandle);
            index++;

            setTimeout(simulateUpdate, updateInterval);
        };

        simulateUpdate();
    }

    createFootprint(candles) {
        this.originalCandles = new Map(
            candles.map(candle => [candle.time, candle])
        );
        this.hideOriginalCandles();

        candles.forEach(candle => {
            this.generatePriceLevels(candle);
        });
        this.render();
    }

    destroy() {
        this.visible = false;
        this.footprintData.clear();
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

export default FootprintChart;
