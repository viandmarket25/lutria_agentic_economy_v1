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

import { ChunkSettings } from "./utils/chunks";

import { ScaleSettings } from "./utils/scale";
import { MarketAnalyzer } from './utils/marketAnalysis';
import { futils } from './utils/utils'
class FootprintChart {
    constructor(container, chart, candlestickSeries, options ) {
        this.container = container;
        this.chart = chart;
        this.candlestickSeries = candlestickSeries;
        this.canvas = this.createCanvas();
        this.statsCanvas = this.createStatsCanvas(); // New canvas for stats
        this.ctx = this.canvas.getContext('2d');
        this.statsCtx = this.statsCanvas.getContext('2d');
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
        this.priceChunkSettings = ChunkSettings;
        this.colors = {
            theme: options.theme,
            light:{
                activeBookBg: `rgba(49, 47, 47, 0.05)`,
                textPrimary: `rgba(103, 100, 100, 0.5)`,
                textSecondary:`rgba(64, 64, 64, 0.9)`,
                statsBg: 'rgba(255, 255, 255, 0.95)',
                statsText: 'rgba(0, 0, 0, 0.8)',
                positiveDelta: 'rgba(76, 175, 80, 0.9)',
                negativeDelta: 'rgba(255, 82, 82, 0.9)'
            },
            dark:{
                activeBookBg: `rgba(255, 255, 255, 0.05)`,
                textPrimary:`rgba(210, 215, 210, 0.9)`,
                textSecondary:`rgba(237, 242, 237, 0.92)`,
                statsBg: 'rgba(30, 30, 30, 0.95)',
                statsText: 'rgba(255, 255, 255, 0.8)',
                positiveDelta: 'rgba(76, 175, 80, 0.9)',
                negativeDelta: 'rgba(255, 82, 82, 0.9)'
            }
        }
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
        this.stats = {
            delta: 0,
            cumulativeDelta: 0,
            volume: 0,
            lastUpdate: Date.now()
        };
        this.marketAnalyzer = new MarketAnalyzer();
        this.utils = new futils( this.container, this.statsCtx, this.statsCanvas, this.stats )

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
        // Optional: disable auto-scale so it doesn't revert
        const scaleSettings = ScaleSettings[this.symbol];
        this.candlestickSeries.applyOptions({
            autoscaleInfoProvider: () => ({
                priceRange: {
                    minValue: zoomMin+scaleSettings.priceRangePlus,
                    maxValue: zoomMax-scaleSettings.priceRangeMinus,
                }
            })
        });
        this.chart.priceScale('right').applyOptions({
            scaleMargins: {
                // 0.1, 0.1 must be less than 1
                top: scaleSettings.scaleMarginTop,
                bottom: scaleSettings.scaleMarginBottom,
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

    createStatsCanvas() {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.bottom = '10px';
        canvas.style.left = '10px';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '2';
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
        // Disable scaling but keep scrolling
        this.chart.applyOptions({
            handleScale: false,
            handleScroll: true,
            mouseWheel: {
                enabled: true,
                zoom: false
            }
        });

        // Disable price scale scaling
        this.candlestickSeries.priceScale().applyOptions({
            autoScale: false,
            scaleMargins: {
                top: 0.1,
                bottom: 0.1
            }
        });

        // Set fixed time scale
        this.chart.timeScale().applyOptions({
            barSpacing: 66,
            minBarSpacing: 62,
            rightOffset: 50,
            borderVisible: false,
            fixLeftEdge: true,
            fixRightEdge: true
        });
    }

    generatePriceLevels(candle) {
        const key = `${candle.time}-${candle.high}-${candle.low}`;
        if (this.footprintData.has(key)) {
            return this.footprintData.get(key);
        }
        const settings = this.priceChunkSettings[this.symbol] || this.priceChunkSettings.default;
        
        // Calculate candle range
        const candleRange = candle.high - candle.low;
        
        // Use fixed chunk size from settings
        const chunkSize = settings.chunkSize;
        
        // Calculate number of chunks based on candle range and chunk size
        const numChunks = Math.ceil(candleRange / chunkSize);
        
        const levels = [];
        let currentPrice = candle.low;
        
        // Track the last price to detect gaps
        let lastPrice = null;
        
        for (let i = 0; i < numChunks && currentPrice < candle.high; i++) {
            const chunkHigh = Math.min(currentPrice + chunkSize, candle.high);
            const chunkMid = (currentPrice + chunkHigh) / 2;
            
            // Check for price gaps
            if (lastPrice !== null) {
                const gap = currentPrice - lastPrice;
                if (gap > chunkSize * 1.2) { // If gap is significantly larger than chunk size
                    // Add an intermediate level to fill the gap
                    const gapMid = (lastPrice + currentPrice) / 2;
                    levels.push({
                        price: parseFloat(gapMid.toFixed(5)),
                        priceRange: {
                            low: lastPrice,
                            high: currentPrice
                        },
                        bidVolume: 0,
                        askVolume: 0,
                        isGap: true
                    });
                }
            }
            
            // Calculate volume distribution - more volume in the middle of the candle
            const position = i / numChunks; // 0 to 1
            const volumeMultiplier = 1 - Math.abs(position - 0.5) * 2; // 1 in middle, 0 at edges
            const totalVolume = (candle.volume / numChunks) * (0.5 + volumeMultiplier);
            
            // Generate bid/ask volumes with some randomness
            const bidPercent = 0.4 + Math.random() * 0.2; // 40-60% range
            const bidVolume = Math.floor(totalVolume * bidPercent);
            const askVolume = Math.floor(totalVolume * (1 - bidPercent));
            
            levels.push({
                price: parseFloat(chunkMid.toFixed(5)),
                priceRange: {
                    low: currentPrice,
                    high: chunkHigh
                },
                bidVolume,
                askVolume,
                isGap: false
            });
            
            lastPrice = chunkHigh;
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
        if (!level.isGap) {
            this.drawVolumeBar(ctx, x, y, level.bidVolume, maxVolume, false);
            this.drawVolumeBar(ctx, x, y, level.askVolume, maxVolume, true);
        } else {
            // Draw gap indicator with a subtle line
            ctx.strokeStyle = 'rgba(128, 128, 128, 0.2)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - 30, y);
            ctx.lineTo(x + 30, y);
            ctx.stroke();
        }

        const textPrimary = this.colors[this.colors.theme].textPrimary;
        const textSecondary = this.colors[this.colors.theme].textSecondary;

        if (!level.isGap) {
            const bidColor = level.bidVolume > level.askVolume
                ? textPrimary
                : textSecondary;
            const askColor = level.askVolume > level.bidVolume
                ? textPrimary
                : textSecondary;

            // Draw text on top of bars
            ctx.fillStyle = bidColor;
            ctx.textAlign = 'right';
            ctx.fillText(this.formatVolume(level.bidVolume), x - 2, y + 4);

            ctx.fillStyle = askColor;
            ctx.textAlign = 'left';
            ctx.fillText(this.formatVolume(level.askVolume), x + 2, y + 4);
        }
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
        const volumePerLevel = candle.volume+20000 / 10;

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

            // Generate price levels using the same method as footprint
            const settings = this.priceChunkSettings[this.symbol] || this.priceChunkSettings.default;
            const candleRange = lastCandle.high - lastCandle.low;
            const targetChunks = 25; // Match our footprint chunks
            let chunkSize = candleRange / targetChunks;
            chunkSize = Math.max(chunkSize, settings.chunkSize);
            const numChunks = Math.ceil(candleRange / chunkSize);

            const depthData = [];
            let currentPrice = lastCandle.low;
            let lastPrice = null;

            for (let i = 0; i < numChunks && currentPrice < lastCandle.high; i++) {
                const chunkHigh = Math.min(currentPrice + chunkSize, lastCandle.high);
                const chunkMid = (currentPrice + chunkHigh) / 2;

                // Check for price gaps (same as in generatePriceLevels)
                if (lastPrice !== null) {
                    const gap = currentPrice - lastPrice;
                    if (gap > chunkSize * 1.2) {
                        const gapMid = (lastPrice + currentPrice) / 2;
                        depthData.push({
                            price: parseFloat(gapMid.toFixed(5)),
                            priceRange: {
                                low: lastPrice,
                                high: currentPrice
                            },
                            bidVolume: 0,
                            askVolume: 0,
                            isGap: true,
                            timestamp: now
                        });
                    }
                }

                // Calculate volume distribution similar to footprint
                const position = i / numChunks;
                const volumeMultiplier = 1 - Math.abs(position - 0.5) * 2;
                const baseVolume = BASE_VOLUME * (0.5 + volumeMultiplier);

                // Add market bias and momentum effects
                const volumeIntensity = 1 - Math.abs(position - ((1 + this.volumeState.momentum) / 2));
                const bidVolume = Math.max(MIN_VOLUME, Math.floor(baseVolume * (
                    1.0 +
                    volumeIntensity * 0.8 +
                    this.volumeState.momentum * 0.5 +
                    Math.random() * 0.4
                )));

                const askVolume = Math.max(MIN_VOLUME, Math.floor(baseVolume * (
                    1.0 +
                    volumeIntensity * 0.8 +
                    -this.volumeState.momentum * 0.5 +
                    Math.random() * 0.4
                )));

                depthData.push({
                    price: parseFloat(chunkMid.toFixed(5)),
                    priceRange: {
                        low: currentPrice,
                        high: chunkHigh
                    },
                    bidVolume,
                    askVolume,
                    isGap: false,
                    timestamp: now
                });

                lastPrice = chunkHigh;
                currentPrice = chunkHigh;
            }

            // Sort levels by price
            depthData.sort((a, b) => a.price - b.price);

            // Update the current candle
            this.updateMarketDepth(lastCandle, depthData);
            this.render();
        }, updateMs);
    }

    calculateStats(levels) {
        let delta = 0;
        let volume = 0;
        let bidVolume = 0;
        let askVolume = 0;
        let maxBidLevel = { price: 0, volume: 0 };
        let maxAskLevel = { price: 0, volume: 0 };
        let priceRange = { min: Infinity, max: -Infinity };
        let volumeProfile = { bids: [], asks: [] };
        let priceChanges = [];
        let lastPrice = null;
        
        levels.forEach(level => {
            if (!level.isGap) {
                const levelDelta = level.bidVolume - level.askVolume;
                delta += levelDelta;
                bidVolume += level.bidVolume;
                askVolume += level.askVolume;
                volume += level.bidVolume + level.askVolume;

                // Track max bid/ask levels
                if (level.bidVolume > maxBidLevel.volume) {
                    maxBidLevel = { price: level.price, volume: level.bidVolume };
                }
                if (level.askVolume > maxAskLevel.volume) {
                    maxAskLevel = { price: level.price, volume: level.askVolume };
                }

                // Track price range
                priceRange.min = Math.min(priceRange.min, level.price);
                priceRange.max = Math.max(priceRange.max, level.price);

                // Track volume profile
                if (level.bidVolume > 0) {
                    volumeProfile.bids.push({ price: level.price, volume: level.bidVolume });
                }
                if (level.askVolume > 0) {
                    volumeProfile.asks.push({ price: level.price, volume: level.askVolume });
                }

                // Track price changes
                if (lastPrice !== null) {
                    priceChanges.push(level.price - lastPrice);
                }
                lastPrice = level.price;
            }
        });

        // Calculate additional metrics
        const avgPriceChange = priceChanges.reduce((a, b) => a + b, 0) / priceChanges.length || 0;
        const priceVolatility = Math.sqrt(priceChanges.reduce((a, b) => a + b * b, 0) / priceChanges.length) || 0;
        const bidAskRatio = bidVolume / (askVolume || 1);
        const volumeImbalance = Math.abs(bidVolume - askVolume) / volume;

        // Sort volume profiles
        volumeProfile.bids.sort((a, b) => b.volume - a.volume);
        volumeProfile.asks.sort((a, b) => b.volume - a.volume);

        // Calculate market analysis using the analyzer
        const marketAnalysis = this.marketAnalyzer.analyze({
            delta,
            cumulativeDelta: (this.stats?.cumulativeDelta || 0) + delta,
            bidAskRatio,
            volumeImbalance,
            priceVolatility,
            avgPriceChange,
            volumeProfile
        });

        this.stats = {
            delta,
            cumulativeDelta: (this.stats?.cumulativeDelta || 0) + delta,
            volume,
            bidVolume,
            askVolume,
            maxBidLevel,
            maxAskLevel,
            priceRange,
            volumeProfile,
            metrics: {
                avgPriceChange,
                priceVolatility,
                bidAskRatio,
                volumeImbalance
            },
            marketAnalysis,
            lastUpdate: Date.now()
        };
    }

    drawStatsTable() {
        const { width, height } = this.container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        // Scale canvas for retina displays - wider and shorter
        this.statsCanvas.width = 1200 * dpr;
        this.statsCanvas.height = 90 * dpr;
        this.statsCanvas.style.width = '1200px';
        this.statsCanvas.style.height = '90px';
        this.statsCtx.scale(dpr, dpr);

        // Clear canvas
        this.statsCtx.clearRect(0, 0, 1200, 90);

        // Draw background with blur effect
        const theme = this.colors[this.colors.theme];
        this.statsCtx.fillStyle = theme.statsBg;
        this.statsCtx.fillRect(0, 0, 1200, 90);

        // Draw stats in columns
        this.statsCtx.font = '11px Arial';
        this.statsCtx.textAlign = 'left';
        
        // Column 1: Volume Analysis
        this.statsCtx.fillStyle = theme.textSecondary;
        this.statsCtx.fillText('Volume Analysis:', 10, 20);
        this.statsCtx.fillStyle = theme.textPrimary;
        this.statsCtx.fillText(`Total: ${this.formatVolume(this.stats.volume)}`, 10, 35);
        this.statsCtx.fillStyle = theme.positiveDelta;
        this.statsCtx.fillText(`Bid: ${this.formatVolume(this.stats.bidVolume)}`, 10, 50);
        this.statsCtx.fillStyle = theme.negativeDelta;
        this.statsCtx.fillText(`Ask: ${this.formatVolume(this.stats.askVolume)}`, 10, 65);
        this.statsCtx.fillStyle = theme.textPrimary;
        this.statsCtx.fillText(`Imbalance: ${(this.stats.metrics.volumeImbalance * 100).toFixed(1)}%`, 10, 80);

        // Column 2: Delta Analysis
        this.statsCtx.fillStyle = theme.textSecondary;
        this.statsCtx.fillText('Delta Analysis:', 200, 20);
        this.statsCtx.fillStyle = this.stats.delta >= 0 ? theme.positiveDelta : theme.negativeDelta;
        this.statsCtx.fillText(`Current: ${this.formatVolume(this.stats.delta)}`, 200, 35);
        this.statsCtx.fillStyle = this.stats.cumulativeDelta >= 0 ? theme.positiveDelta : theme.negativeDelta;
        this.statsCtx.fillText(`Cumulative: ${this.formatVolume(this.stats.cumulativeDelta)}`, 200, 50);
        this.statsCtx.fillStyle = theme.textPrimary;
        this.statsCtx.fillText(`Bid/Ask Ratio: ${this.stats.metrics.bidAskRatio.toFixed(2)}`, 200, 65);

        // Column 3: Price Analysis
        this.statsCtx.fillStyle = theme.textSecondary;
        this.statsCtx.fillText('Price Analysis:', 400, 20);
        this.statsCtx.fillStyle = theme.textPrimary;
        this.statsCtx.fillText(`Range: ${this.stats.priceRange.min.toFixed(2)} - ${this.stats.priceRange.max.toFixed(2)}`, 400, 35);
        this.statsCtx.fillText(`Avg Change: ${this.stats.metrics.avgPriceChange.toFixed(2)}`, 400, 50);
        this.statsCtx.fillText(`Volatility: ${this.stats.metrics.priceVolatility.toFixed(2)}`, 400, 65);

        // Column 4: Market Analysis
        this.statsCtx.fillStyle = theme.textSecondary;
        this.statsCtx.fillText('Market Analysis:', 600, 20);
        
        // Draw signal
        const signal = this.stats.marketAnalysis.signal;
        const signalColor = signal.includes('BUY') ? theme.positiveDelta : 
                          signal.includes('SELL') ? theme.negativeDelta : 
                          theme.textPrimary;
        
        this.statsCtx.fillStyle = signalColor;
        this.statsCtx.font = 'bold 11px Arial';
        this.statsCtx.fillText(`${signal} (${this.stats.marketAnalysis.confidence})`, 600, 35);
        
        // Draw suggestion
        this.statsCtx.font = '11px Arial';
        this.statsCtx.fillStyle = theme.textPrimary;
        this.statsCtx.fillText(this.stats.marketAnalysis.suggestion, 600, 70);

        // Signal History (Compact)
        this.statsCtx.fillStyle = theme.textSecondary;
        this.statsCtx.fillText('Recent Signals:', 850, 20);
        
        const history = this.marketAnalyzer.getSignalHistory();
        history.forEach((signal, index) => {
            if (index < 3) { // Show last 3 signals
                const y = 35 + (index * 15);
                const time = new Date(signal.timestamp).toLocaleTimeString();
                this.statsCtx.fillStyle = signal.signal.includes('BUY') ? theme.positiveDelta : 
                                        signal.signal.includes('SELL') ? theme.negativeDelta : 
                                        theme.textPrimary;
                this.statsCtx.fillText(`${time} - ${signal.signal}`, 850, y);
            }
        });

        // Last update time
        this.statsCtx.fillStyle = theme.textSecondary;
        this.statsCtx.font = '10px Arial';
        this.statsCtx.fillText(`Updated: ${new Date(this.stats.lastUpdate).toLocaleTimeString()}`, 1000, 20);
    }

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
            levels.forEach(level => {
                const y = this.candlestickSeries.priceToCoordinate(level.price);
                if (!y) return;
                this.drawFootprintLevel(this.ctx, x, y, level, maxVolume);
            });

            // Calculate stats for visible candles
            this.calculateStats(levels);
        });

        // Draw stats table
        this.drawStatsTable();


       // this.utils.drawStatsTable( this.container, this.statsCtx, this.statsCanvas, this.stats );





        // Highlight active candle
        if (this.activeCandle) {
            const x = this.chart.timeScale().timeToCoordinate(this.activeCandle.time);
            if (x) {
                const bgActiveCandle = this.colors[this.colors.theme].activeBookBg;
                this.ctx.fillStyle = bgActiveCandle;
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

  

    calculateOptimalScale(candles) {
        if (!candles || candles.length === 0) return;

        // Settings for chunk size and number of chunks
        const settings = this.priceChunkSettings[this.symbol] || this.priceChunkSettings.default;
        const chunkSize = settings.chunkSize || 5; // fallback to $5
        const numChunks = 50; // You can make this configurable
        const totalRange = chunkSize * numChunks;

        // Center price: use latest close or average of last N candles
        const centerPrice = candles.length ? candles[candles.length - 1].close : 0;
        const minValue = centerPrice - totalRange / 2;
        const maxValue = centerPrice + totalRange / 2;

        this.candlestickSeries.priceScale().applyOptions({
            autoScale: false,
            scaleMargins: { top: 0.05, bottom: 0.05 }
        });
        this.candlestickSeries.applyOptions({
            autoscaleInfoProvider: () => ({
                priceRange: { minValue, maxValue }
            })
        });
        this.chart.timeScale().fitContent();
        this.chart.resize(
            this.container.clientWidth,
            this.container.clientHeight
        );
    }

    createFootprint(candles) {
        this.ohlcv = candles;
        this.originalCandles = new Map(
            candles.map(candle => [candle.time, candle])
        );
        this.hideOriginalCandles();
        // Calculate and set optimal scale before generating footprint
        this.calculateOptimalScale(candles);
        candles.forEach(candle => {
            this.generatePriceLevels(candle);
        });
        this.render();
      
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

    updateLiveData(tick) {
        if (!tick?.time) return;

        let candle;
        if (tick.candle) {
            // Handle closed candle
            candle = tick.candle;
            this.ohlcv.push(candle);
            this.originalCandles.set(candle.time, candle);
            this.generatePriceLevels(candle);
        } else {
            // Handle live tick
            candle = {
                time: tick.time,
                open: tick.open,
                high: tick.high,
                low: tick.low,
                close: tick.close,
                volume: tick.volume || 0
            };
            this.activeCandle = candle;
        }

        // Update the chart
        this.candlestickSeries.update(candle);
        
        // Generate or update footprint data
        if (tick.candle) {
            const levels = this.generatePriceLevels(candle);
            const key = `${candle.time}-${candle.high}-${candle.low}`;
            this.footprintData.set(key, levels);
        }

        // Request render
        this.render();
    }
}

export default FootprintChart;
