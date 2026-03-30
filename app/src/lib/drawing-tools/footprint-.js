/*

// Basic usage with real-time simulation
const footprint = new FootprintChart(container, chart, candlestickSeries);
footprint.createFootprint(initialCandles);

// Start simulation with custom callback
footprint.startRealtimeSimulation(initialCandles, 500, (candle, depth) => {
    console.log('Updated depth:', depth);
});

ask: 2066.095
bid: 2066.095
close: 2066.095
high: 2067.58
low: 2059.095
open: 2059.336
real_volume: 6587
spread: 0
tick_volume: 6587
time: 1704182400
volume: 6587


// Feed live market data
const liveCandle = {
    time: Date.now() / 1000,
    open: 1900.50,
    high: 1901.20,
    low: 1900.30,
    close: 1901.00,
    volume: 1500
};

const liveDepth = [
    { price: 1901.00, bidVolume: 500, askVolume: 300 },
    { price: 1900.90, bidVolume: 400, askVolume: 600 },
    // ... more levels
];

footprint.updateMarketDepth(liveCandle, liveDepth);

*/


class FootprintChart {
    constructor(container, chart, candlestickSeries, options ) {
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
        this.ohlcv = [];
        // footprint needs mapping for each pair
        this.priceChunkSettings = {
            'XAUUSD': {
                chunkSize: 0.5,  // 50 cents per chunk
                candleSize: 5,   // $5 per candle
                scaleMargin: { top: 0.1, bottom: 0.1 }
            },
            'BTCUSD': {
                chunkSize: 60,  // 50 cents per chunk
                candleSize: 5,   // $5 per candle
                scaleMargin: { top: 0.1, bottom: 0.1 }
            },
            'default': {
                chunkSize: 0.00001,
                candleSize: 0.0001,
                scaleMargin: { top: 0.1, bottom: 0.1 }
            }
        };
        this.colors = {
            theme:`light`,
            light:{
                // ? 'rgba(210, 215, 210, 0.9)'
                // : 'rgba(237, 242, 237, 0.92)';
                activeBookBg: `rgba(49, 47, 47, 0.05)`,
                textPrimary: `rgb(103, 100, 100,0.5)`,
                textSecondary:`rgba(64, 64, 64, 0.9)`
            },
            dark:{
                activeBookBg: `rgba(255, 255, 255, 0.05)`,
                textPrimary:`rgba(210, 215, 210, 0.9)`,
                textSecondary:`rgba(237, 242, 237, 0.92)` 
            }
        }
        this.colors.theme = 'dark';
        this.symbol = 'default';
        this.activeCandle = null;  // Track current active candle
        this.animationFrame = null;  // Track animation frame
        this.lastUpdateTime = Date.now();
        this.volumeState = {
            momentum: 0,
            bias: 1,
            lastUpdate: Date.now()
        };
        this.isSimulationRunning = false;
        this.simulationInterval = null;
    }

    setScaling() {

        // i think i need to find bottom price and top price and set margins based on that
        console.log(' ohlcv ', this.ohlcv)
        // Get all series data (or only recent N)
        const candles = this.ohlcv; // returns [{ time, open, high, low, close }, ...]
        const lastN = candles.slice(-50); // focus on last 30 bars
        // Calculate min and max price in those bars
        const min = Math.min(...lastN.map(c => c.low));
        const max = Math.max(...lastN.map(c => c.high));
        // Now create a tight custom range around it
        const rangeMargin = (max - min) * 0.1; // add 10% margin
        const zoomMin = min - rangeMargin;
        const zoomMax = max + rangeMargin;
        console.log('zoomMin', zoomMin, 'zoomMax', zoomMax);
        // Optional: disable auto-scale so it doesn’t revert
        this.candlestickSeries.applyOptions({
            autoscaleInfoProvider: () => ({
                priceRange: {
                    minValue: zoomMin+21,
                    maxValue: zoomMax-21,
                }
            })
        });
        this.chart.priceScale('right').applyOptions({
            scaleMargins: {
                // 0.1, 0.1 must be less than 1
                top: 0.38,
                bottom: 0.04,
            },
        });
        this.chart.timeScale().applyOptions({
            // learning to find best scaling 70 good
            barSpacing: 66, // default is 6–8; higher = wider candles
            minBarSpacing: 62,
        });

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

    setSymbol(symbol) {
        this.symbol = symbol;
        const settings = this.priceChunkSettings[symbol] || this.priceChunkSettings.default;
        // Configure price scale
        this.candlestickSeries.priceScale().applyOptions({
            autoScale: false,
            scaleMargins: settings.scaleMargin,
            minMove: settings.chunkSize,
            fixLength: settings.candleSize
        });
        // Ensure chart stays fixed
        this.chart.applyOptions({
            handleScale: true,
            handleScroll: true
        });
    }

    disableChartScaling() {
        this.chart.applyOptions({
            handleScale: false,
            handleScroll: false
        });
    }

    generatePriceLevels(candle) {
        console.log('this.symbol',this.symbol)
        const key = `${candle.time}-${candle.high}-${candle.low}`;
        if (this.footprintData.has(key)) {
            return this.footprintData.get(key);
        }
        const settings = this.priceChunkSettings[this.symbol] || this.priceChunkSettings.default;
        const { chunkSize } = settings;
        // Calculate number of chunks based on candle range
        const candleRange = candle.high - candle.low;
        const numChunks = Math.ceil(candleRange / chunkSize);
        const levels = [];
        let currentPrice = candle.low;
        for (let i = 0; i < numChunks && currentPrice < candle.high; i++) {
            const chunkHigh = Math.min(currentPrice + chunkSize, candle.high);
            const chunkMid = (currentPrice + chunkHigh) / 2;
            // Generate realistic volumes for the chunk
            const totalVolume = candle.volume / numChunks; // Distribute volume across chunks
            const bidPercent = Math.random();
            const bidVolume = Math.floor(totalVolume * bidPercent);
            const askVolume = Math.floor(totalVolume * (1 - bidPercent));
            levels.push({
                price: parseFloat(chunkMid.toFixed(5)),
                priceRange: {
                    low: currentPrice,
                    high: chunkHigh
                },
                bidVolume,
                askVolume
            });
            currentPrice = chunkHigh;
        }
        // Sort levels by price
        levels.sort((a, b) => a.price - b.price);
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
        if (vol >= 1e9) {
            return `${(vol / 1e9).toFixed(0)}B`;
        } else if (vol >= 1e6) {
            return `${(vol / 1e6).toFixed(0)}M`;
        } else if (vol >= 1e3) {
            return `${(vol / 1e3).toFixed(0)}K`;
        }
        return vol.toFixed(0);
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
        const candleWidth = 2; // Increased from 3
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
        const maxWidth = 30;
        const width = Math.max(1, (volume / maxVolume) * maxWidth);
        const barHeight = 15;   
        ctx.fillStyle = isAsk ?
            'rgba(255, 82, 82, 0.45)' :
            'rgba(76, 175, 80, 0.45)';
        
        if (isAsk) {
            ctx.fillRect(x + 1, y - barHeight / 2, width, barHeight); // Reduced from x + 10
        } else {
            ctx.fillRect(x - 1 - width, y - barHeight / 2, width, barHeight); // Reduced from x - 10
        }
    }

    drawFootprintLevel(ctx, x, y, level, maxVolume) {
        // Draw volume bars first (background)
        this.drawVolumeBar(ctx, x, y, level.bidVolume, maxVolume, false);
        this.drawVolumeBar(ctx, x, y, level.askVolume, maxVolume, true);
        const textPrimary = this.colors.theme =='dark'? this.colors.dark.textPrimary:this.colors.light.textPrimary;
        const textSecondary = this.colors.theme =='dark'? this.colors.dark.textSecondary:this.colors.light.textSecondary;
        //console.log('theme:',this.colors,'\ntextPrimary', textPrimary, 'textSecondary', textSecondary);
        const bidColor = level.bidVolume > level.askVolume
            ? textPrimary
            : textSecondary;
        const askColor = level.askVolume > level.bidVolume
            ? textPrimary
            : textSecondary;
        // Draw text on top of bars
        ctx.fillStyle = bidColor;
        ctx.textAlign = 'right';
        ctx.fillText(this.formatVolume(level.bidVolume), x - 2, y + 4); // Reduced from x - 12

        //console.log( level.bidVolume)
        ctx.fillStyle = askColor;
        ctx.textAlign = 'left';
        ctx.fillText(this.formatVolume(level.askVolume), x + 2, y + 4); // Reduced from x + 12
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

    /**
     * Simulates market depth data for a price level
     * @param {number} baseVolume - Base volume to generate depth from 
     * @param {number} volatility - 0-1 volatility factor
     * @returns {{bidVolume: number, askVolume: number}}
     */
    simulateMarketDepth(baseVolume, volatility = 0.3) {
        // More realistic order book simulation
        const totalVolume = baseVolume * (1 + (Math.random() - 0.5) * volatility);
        // Simulate order book pressure (0.1-0.9 ratio)
        const pressure = Math.sin(Date.now() / 1000) * 0.4 + 0.5; // Oscillating pressure
        const bidVolume = Math.floor(totalVolume * pressure);
        const askVolume = Math.floor(totalVolume * (1 - pressure));

        return { bidVolume, askVolume };
    }

    /**
     * Generate realistic market depth for a candle
     * @param {Object} candle - OHLCV candle data
     * @returns {Array} Price levels with bid/ask volumes
     */
    generateMarketDepth(candle) {
        const levels = [];
        const priceStep = (candle.high - candle.low) / 10; // 10 price levels
        const volumePerLevel = candle.volume / 10;

        for (let price = candle.low; price <= candle.high; price += priceStep) {
            const { bidVolume, askVolume } = this.simulateMarketDepth(volumePerLevel);
            levels.push({
                price: parseFloat(price.toFixed(5)),
                bidVolume,
                askVolume,
                total: bidVolume + askVolume
            });
        }

        return levels.sort((a, b) => b.price - a.price); // Sort by price descending
    }

    /**
     * Update market depth for a specific candle
     * @param {Object} candle - Candle data with time and OHLCV
     * @param {Array} depthData - Array of {price, bidVolume, askVolume}
     */
    updateMarketDepth(candle, depthData) {
        const key = `${candle.time}-${candle.high}-${candle.low}`;
        this.originalCandles.set(candle.time, candle);

        // Update footprint data with timestamp
        const levels = depthData.map(level => ({
            ...level,
            priceRange: {
                low: level.price,
                high: level.price + (candle.high - candle.low) / 20
            }
        }));

        this.footprintData.set(key, levels);
        this.render();
    }

    /**
     * Start real-time simulation with custom update frequency
     * @param {Array} initialCandles - Initial OHLCV data
     * @param {number} updateMs - Update interval in milliseconds
     * @param {Function} onUpdate - Callback for each update
     */
    startRealtimeSimulation(initialCandles, updateMs = 50) {
        if (this.isSimulationRunning) {
            clearInterval(this.simulationInterval);
        }

        const lastCandle = initialCandles[initialCandles.length - 1];
        this.activeCandle = lastCandle;

        // Base volume ranges for forex
        const MIN_VOLUME = 100_000;
        const BASE_VOLUME = 1_000_000;
        const MAX_VOLUME = 10_000_000;

        this.isSimulationRunning = true;
        this.simulationInterval = setInterval(() => {
            const now = Date.now();
            
            // Update market bias and momentum more frequently for current candle
            this.volumeState.momentum += this.volumeState.bias * (Math.random() * 0.2);
            this.volumeState.momentum = Math.max(-1, Math.min(1, this.volumeState.momentum));
            
            // Occasionally flip market bias
            if (Math.random() < 0.1) this.volumeState.bias *= -1;

            const depthData = [];
            const range = lastCandle.high - lastCandle.low;
            const priceStep = range / 10;

            for (let i = 0; i < 10; i++) {
                const price = lastCandle.low + (priceStep * i);
                // More dynamic volume generation
                const baseVolume = BASE_VOLUME * (1 + Math.sin(now/1000 + i) * 0.5);
                
                // Price pressure affects volume distribution
                const pricePosition = i / 10;
                const volumeIntensity = 1 - Math.abs(pricePosition - ((1 + this.volumeState.momentum) / 2));

                // Generate bid/ask volumes with market bias
                const bidVolume = Math.max(MIN_VOLUME, Math.floor(baseVolume * (
                    1.0 + // Base multiplier
                    volumeIntensity * 0.8 + // Price level effect
                    this.volumeState.momentum * 0.5 + // Strong market bias effect
                    Math.random() * 0.4 // Random noise
                )));

                const askVolume = Math.max(MIN_VOLUME, Math.floor(baseVolume * (
                    1.0 +
                    volumeIntensity * 0.8 +
                    -this.volumeState.momentum * 0.5 + // Inverse market bias
                    Math.random() * 0.4
                )));

                depthData.push({
                    price: parseFloat(price.toFixed(5)),
                    bidVolume,
                    askVolume,
                    timestamp: now
                });
            }

            // Only update the current candle
            this.updateMarketDepth(lastCandle, depthData);
            this.render();
        }, updateMs);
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

        // Highlight active candle
        if (this.activeCandle) {
            const x = this.chart.timeScale().timeToCoordinate(this.activeCandle.time);
            if (x) {
                const bgActiveCandle = this.colors.theme === 'dark' ? this.colors.dark.activeBookBg : this.colors.light.activeBookBg;
                this.ctx.fillStyle = bgActiveCandle; // 
                this.ctx.fillRect(x - 30, 0, 60, height);
            }
        }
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
                volume: candle.volume * (0.8 + Math.random() * 0.4).toFixed(), // Random volume variation
                // Add more random variations as needed
            };

            this.updateCandle(modifiedCandle);
            index++;

            setTimeout(simulateUpdate, updateInterval);
        };

        simulateUpdate();
    }

    createFootprint(candles) {
        this.ohlcv = candles;
        this.originalCandles = new Map(
            candles.map(candle => [candle.time, candle])
        );
        this.hideOriginalCandles();

        candles.forEach(candle => {
            this.generatePriceLevels(candle);
        });
        this.render();
        this.setScaling();
    }

    destroy() {
        this.visible = false;
        this.footprintData.clear();
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
        if (this.simulationInterval) {
            clearInterval(this.simulationInterval);
        }
        this.isSimulationRunning = false;
    }
}

export default FootprintChart;
