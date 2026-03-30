class TechnicalIndicators {
    /**
     * Calculates Simple Moving Average (SMA)
     * @param {Object[]} data - Array of candles with { close }
     * @param {number} period - Lookback period
     * @returns {number[]} Array of SMA values
     */
    SMA(data, period) {
        if (!this.#validateInput(data, period)) return [];
        return data.map((_, i, arr) => {
            if (i < period - 1) return null;
            const slice = arr.slice(i - period + 1, i + 1);
            return slice.reduce((sum, candle) => sum + candle.close, 0) / period;
        });
    }

    /**
     * Calculates Exponential Moving Average (EMA)
     * @param {Object[]} data - Array of candles with { close }
     * @param {number} period - Lookback period
     * @returns {number[]} Array of EMA values
     */
    EMA(data, period) {
        if (!this.#validateInput(data, period)) return [];
        const k = 2 / (period + 1);
        const ema = Array(data.length).fill(null);
        const sma = this.SMA(data.slice(0, period), period)[period - 1];
        ema[period - 1] = sma;
        for (let i = period; i < data.length; i++) {
            ema[i] = data[i].close * k + ema[i - 1] * (1 - k);
        }
        return ema;
    }

    /**
     * Calculates Relative Strength Index (RSI)
     * @param {Object[]} data - Array of candles with { close }
     * @param {number} period - Lookback period (typically 14)
     * @returns {number[]} Array of RSI values (0-100)
     */
    RSI(data, period) {
        if (!this.#validateInput(data, period)) return [];
        const rsi = Array(data.length).fill(null);
        let avgGain = 0, avgLoss = 0;
        for (let i = 1; i < period; i++) {
            const change = data[i].close - data[i - 1].close;
            avgGain += change > 0 ? change : 0;
            avgLoss += change < 0 ? -change : 0;
        }
        avgGain /= period;
        avgLoss /= period;
        for (let i = period; i < data.length; i++) {
            const change = data[i].close - data[i - 1].close;
            avgGain = (avgGain * (period - 1) + (change > 0 ? change : 0)) / period;
            avgLoss = (avgLoss * (period - 1) + (change < 0 ? -change : 0)) / period;
            rsi[i] = avgLoss === 0 ? 100 : 100 - (100 / (1 + avgGain / avgLoss));
        }
        return rsi;
    }

    /**
     * Calculates Moving Average Convergence Divergence (MACD)
     * @param {Object[]} data - Array of candles with { close }
     * @param {number} fastPeriod - Fast EMA period (e.g., 12)
     * @param {number} slowPeriod - Slow EMA period (e.g., 26)
     * @param {number} signalPeriod - Signal line period (e.g., 9)
     * @returns {Object} Object with { macdLine, signalLine, histogram } arrays
     */
    MACD(data, fastPeriod, slowPeriod, signalPeriod) {
        if (!this.#validateInput(data, Math.max(fastPeriod, slowPeriod, signalPeriod))) return {};
        const fastEMA = this.EMA(data, fastPeriod);
        const slowEMA = this.EMA(data, slowPeriod);
        const macdLine = fastEMA.map((fast, i) => fast && slowEMA[i] ? fast - slowEMA[i] : null);
        const signalLine = this.EMA(macdLine.map((val, i) => ({ close: val })), signalPeriod);
        const histogram = macdLine.map((macd, i) => macd && signalLine[i] ? macd - signalLine[i] : null);
        return { macdLine, signalLine, histogram };
    }

    /**
     * Calculates Bollinger Bands
     * @param {Object[]} data - Array of candles with { close }
     * @param {number} period - Lookback period (e.g., 20)
     * @param {number} multiplier - Standard deviation multiplier (e.g., 2)
     * @returns {Object} Object with { middle, upper, lower } arrays
     */
    BollingerBands(data, period, multiplier) {
        if (!this.#validateInput(data, period)) return {};
        const sma = this.SMA(data, period);
        const bands = sma.map((middle, i) => {
            if (i < period - 1) return { middle: null, upper: null, lower: null };
            const slice = data.slice(i - period + 1, i + 1).map(c => c.close);
            const stdDev = Math.sqrt(slice.reduce((sum, val) => sum + Math.pow(val - middle, 2), 0) / period);
            return {
                middle,
                upper: middle + multiplier * stdDev,
                lower: middle - multiplier * stdDev
            };
        });
        return {
            middle: bands.map(b => b.middle),
            upper: bands.map(b => b.upper),
            lower: bands.map(b => b.lower)
        };
    }

    /**
     * Calculates Average True Range (ATR)
     * @param {Object[]} data - Array of candles with { high, low, close }
     * @param {number} period - Lookback period (e.g., 14)
     * @returns {number[]} Array of ATR values
     */
    ATR(data, period) {
        if (!this.#validateInput(data, period, ['high', 'low', 'close'])) return [];
        const tr = data.map((candle, i) => {
            if (i === 0) return null;
            const highLow = candle.high - candle.low;
            const highPrevClose = Math.abs(candle.high - data[i - 1].close);
            const lowPrevClose = Math.abs(candle.low - data[i - 1].close);
            return Math.max(highLow, highPrevClose, lowPrevClose);
        });
        return this.SMA(tr.map((val, i) => ({ close: val })), period);
    }

    /**
     * Validates input data and period
     * @private
     * @param {Object[]} data - Array of candles
     * @param {number} period - Lookback period
     * @param {string[]} [requiredFields=['close']] - Required candle properties
     * @returns {boolean} True if valid
     */
    #validateInput(data, period, requiredFields = ['close']) {
        if (!Array.isArray(data) || data.length < period || period < 1) return false;
        return data.every(candle => requiredFields.every(field => typeof candle[field] === 'number'));
    }

    /**
     * Calculates Volume Weighted Average Price (VWAP)
     * @param {Object[]} data - Array of candles with { close, volume }
     * @param {number} resetPeriod - Optional period (in candles) to reset VWAP calculation (e.g., daily = 1440 for 1-minute candles)
     * @returns {number[]} Array of VWAP values
     */
    VWAP(data, resetPeriod = null) {
        if (!this.#validateInput(data, 1, ['close', 'volume'])) return [];
        const vwap = [];
        let cumulativePV = 0; // Cumulative Price-Volume Product
        let cumulativeVolume = 0;
        for (let i = 0; i < data.length; i++) {
            // Reset cumulative values if resetPeriod is defined and reached
            if (resetPeriod && i > 0 && i % resetPeriod === 0) {
                cumulativePV = 0;
                cumulativeVolume = 0;
            }
            // Calculate price-volume product and update cumulative values
            const price = data[i].close; // Use close for simplicity
            const volume = data[i].volume;
            cumulativePV += price * volume;
            cumulativeVolume += volume;
            // Compute VWAP (handle zero volume case)
            vwap[i] = cumulativeVolume > 0 ? cumulativePV / cumulativeVolume : null;
        }
        return vwap;
    }

    /**
    * Calculates Time-Weighted Average Price (TWAP)
    * @param {Object[]} data - Array of candles with { high, low, close }
    * @param {number} period - Lookback period
    * @param {number} [resetPeriod=null] - Optional period (in candles) to reset TWAP calculation
    * @returns {number[]} Array of TWAP values
    */
    TWAP(data, period, resetPeriod = null) {
        if (!this.#validateInput(data, period, ['high', 'low', 'close'])) return [];
        const twap = [];
        let sum = 0;
        let count = 0;
        for (let i = 0; i < data.length; i++) {
            // Reset calculation if resetPeriod is defined and reached
            if (resetPeriod && i > 0 && i % resetPeriod === 0) {
                sum = 0;
                count = 0;
            }
            // Calculate typical price (high + low + close) / 3
            const typicalPrice = (data[i].high + data[i].low + data[i].close) / 3;
            sum += typicalPrice;
            count++;
            // Calculate TWAP
            if (i >= period - 1) {
                twap[i] = sum / count;
                // Remove oldest price if we're past the period
                if (i >= period) {
                    const oldestPrice = (data[i - period].high + data[i - period].low + data[i - period].close) / 3;
                    sum -= oldestPrice;
                    count--;
                }
            } else {
                twap[i] = null;
            }
        }
        return twap;
    }

    /**
     * Calculates Fair Value Gaps (FVG)
     * @param {Object[]} data - Array of candles with { high, low, close }
     * @returns {Object[]} Array of FVG objects with { top, bottom, type, index }
     */
    FVG(data) {
        if (!this.#validateInput(data, 3, ['high', 'low', 'close'])) return [];
        const fvgs = [];
        for (let i = 1; i < data.length - 1; i++) {
            const prev = data[i - 1];
            const curr = data[i];
            const next = data[i + 1];
            // Bullish FVG
            if (prev.low > next.high) {
                fvgs.push({
                    top: prev.low,
                    bottom: next.high,
                    type: 'bullish',
                    index: i
                });
            }
            // Bearish FVG
            else if (prev.high < next.low) {
                fvgs.push({
                    top: next.low,
                    bottom: prev.high,
                    type: 'bearish',
                    index: i
                });
            }
        }
        return fvgs;
    }

    /**
     * Identifies swing high and low points
     * @param {Object[]} data - Array of candles with { high, low, close }
     * @param {number} lookback - Number of candles to look back for swing points
     * @returns {Object} Object with { bullish, bearish } arrays of swing zones
     */
    SwingZones(data, lookback = 5) {
        if (!this.#validateInput(data, lookback * 2 + 1, ['high', 'low', 'close'])) return { bullish: [], bearish: [] };
        const bullish = [];
        const bearish = [];
        for (let i = lookback; i < data.length - lookback; i++) {
            const curr = data[i];
            const leftSlice = data.slice(i - lookback, i);
            const rightSlice = data.slice(i + 1, i + lookback + 1);
            // Bullish swing (higher lows)
            if (curr.low < Math.min(...leftSlice.map(c => c.low)) &&
                curr.low < Math.min(...rightSlice.map(c => c.low))) {
                bullish.push({
                    price: curr.low,
                    time: curr.time,
                    index: i,
                    strength: Math.min(...rightSlice.map(c => c.low)) - curr.low
                });
            }
            // Bearish swing (lower highs)
            if (curr.high > Math.max(...leftSlice.map(c => c.high)) &&
                curr.high > Math.max(...rightSlice.map(c => c.high))) {
                bearish.push({
                    price: curr.high,
                    time: curr.time,
                    index: i,
                    strength: curr.high - Math.max(...rightSlice.map(c => c.high))
                });
            }
        }
        return { bullish, bearish };
    }

    /**
     * Identifies premium buy and sell zones
     * @param {Object[]} data - Array of candles with { high, low, close, volume }
     * @param {number} period - Lookback period for volume analysis
     * @returns {Object} Object with { buy, sell } arrays of premium zones
     */
 
    PremiumZones(data, options = {}) {
        const defaults = {
            period: 20,               // SMA period for volume
            volMult: 1.5,             // min volume spike multiplier vs SMA
            wickRatioMin: 0.35,       // wick / range ratio threshold
            followThroughBars: 3,     // bars allowed to confirm displacement
            minImpulsePct: 0.003,     // min % impulse after anchor
            maxZoneWidthPct: 0.006,   // clamp zone width as % of price
            minBarsBetweenAnchors: 8, // throttle new zones
            overlapFrac: 0.5,         // merge if overlap >= fraction
            getTime: null             // optional: (candle) => time value
        };
        const opt = { ...defaults, ...options };
        if (!data || data.length < opt.period + 2) return { buy: [], sell: [] };

        // --- time accessor (auto-detect or custom) ---
        const autoGetTime = (c) =>
            (c.time ?? c.timestamp ?? c.date ?? c.datetime ?? c.ts ?? c.t ?? null);
        const getTime = typeof opt.getTime === 'function' ? opt.getTime : autoGetTime;

        // --- SMA helper ---
        function sma(values, period) {
            const out = new Array(values.length).fill(undefined);
            let sum = 0;
            for (let i = 0; i < values.length; i++) {
                sum += values[i];
                if (i >= period) sum -= values[i - period];
                if (i >= period - 1) out[i] = sum / period;
            }
            return out;
        }

        // --- utils ---
        const width = z => z.upper - z.lower;
        const overlap = (a, b) => Math.max(0, Math.min(a.upper, b.upper) - Math.max(a.lower, b.lower));
        const clampZoneWidth = (lower, upper, refPrice) => {
            const maxWidth = refPrice * opt.maxZoneWidthPct;
            if (upper - lower <= maxWidth) return [lower, upper];
            const mid = (lower + upper) / 2;
            return [mid - maxWidth / 2, mid + maxWidth / 2];
        };

        const volSMA = sma(data.map(c => c.volume), opt.period);
        const allZones = [];
        const activeBuy = [];
        const activeSell = [];
        let lastBuyAnchor = -Infinity;
        let lastSellAnchor = -Infinity;

        // add with merging
        function addZone(z) {
            const list = z.type === 'buy' ? activeBuy : activeSell;
            for (const ex of list) {
                const ov = overlap(ex, z);
                const minW = Math.min(width(ex), width(z));
                const frac = minW > 0 ? ov / minW : 0;
                if (frac >= opt.overlapFrac) {
                    // merge into stronger zone; preserve/union bounds + times
                    if (z.score > ex.score) {
                        ex.lower = Math.min(ex.lower, z.lower);
                        ex.upper = Math.max(ex.upper, z.upper);
                        ex.score = z.score;
                        ex.anchorIndex = z.anchorIndex;
                        ex.anchorTime = z.anchorTime;
                        ex.startIndex = Math.min(ex.startIndex, z.startIndex);
                        ex.startTime = ex.startIndex === z.startIndex ? z.startTime : (ex.startTime ?? z.startTime);
                        ex.anchorHigh = z.anchorHigh;
                        ex.anchorLow = z.anchorLow;
                    } else {
                        ex.lower = Math.min(ex.lower, z.lower);
                        ex.upper = Math.max(ex.upper, z.upper);
                    }
                    return;
                }
            }
            list.push(z);
            allZones.push(z);
        }

        // main loop
        for (let i = opt.period; i < data.length; i++) {
            const curr = data[i], prev = data[i - 1];
            const vSMA = volSMA[i];
            if (vSMA == null) continue;

            const currTime = getTime(curr);

            // update lifecycle
            function update(z) {
                if (z.status !== 'active') return;
                const touched = curr.low <= z.upper && curr.high >= z.lower;
                if (touched) {
                    z.touches++;
                    z.lastTouchIndex = i;
                    z.lastTouchTime = currTime;
                    if (z.firstTouchIndex === undefined) {
                        z.firstTouchIndex = i;
                        z.firstTouchTime = currTime;
                    }
                }
                if (z.type === 'buy') {
                    if (curr.close < z.lower) { z.status = 'invalidated'; z.endIndex = i; z.endTime = currTime; return; }
                    if (z.touches > 0 && curr.close > z.anchorHigh) { z.status = 'mitigated'; z.endIndex = i; z.endTime = currTime; return; }
                } else {
                    if (curr.close > z.upper) { z.status = 'invalidated'; z.endIndex = i; z.endTime = currTime; return; }
                    if (z.touches > 0 && curr.close < z.anchorLow) { z.status = 'mitigated'; z.endIndex = i; z.endTime = currTime; return; }
                }
            }
            activeBuy.forEach(update);
            activeSell.forEach(update);

            // candidate anchor checks
            const range = Math.max(1e-9, curr.high - curr.low);
            const lowerWick = Math.min(curr.open, curr.close) - curr.low;
            const upperWick = curr.high - Math.max(curr.open, curr.close);
            const wickDown = lowerWick / range;
            const wickUp = upperWick / range;
            const volSpike = curr.volume > vSMA * opt.volMult;

            // follow-through check
            const endFT = Math.min(data.length - 1, i + opt.followThroughBars);
            let maxClose = curr.close, minClose = curr.close;
            for (let j = i + 1; j <= endFT; j++) {
                if (data[j].close > maxClose) maxClose = data[j].close;
                if (data[j].close < minClose) minClose = data[j].close;
            }
            const buyFollow = maxClose > curr.high * (1 + opt.minImpulsePct);
            const sellFollow = minClose < curr.low * (1 - opt.minImpulsePct);

            // BUY zone
            if (
                volSpike &&
                curr.close > curr.open &&
                curr.low < prev.low &&
                wickDown >= opt.wickRatioMin &&
                buyFollow &&
                i - lastBuyAnchor >= opt.minBarsBetweenAnchors
            ) {
                let lower = curr.low;
                let upper = Math.min(curr.open, curr.close);
                [lower, upper] = clampZoneWidth(lower, upper, curr.close);
                const score = (curr.volume / vSMA) * (wickDown / opt.wickRatioMin);
                const z = {
                    type: 'buy',
                    lower, upper,
                    anchorIndex: i,
                    anchorTime: currTime,
                    startIndex: i,
                    startTime: currTime,
                    endIndex: undefined,
                    endTime: undefined,
                    status: 'active',
                    score,
                    touches: 0,
                    firstTouchIndex: undefined,
                    firstTouchTime: undefined,
                    lastTouchIndex: undefined,
                    lastTouchTime: undefined,
                    anchorHigh: curr.high,
                    anchorLow: curr.low
                };
                addZone(z);
                lastBuyAnchor = i;
            }

            // SELL zone
            if (
                volSpike &&
                curr.close < curr.open &&
                curr.high > prev.high &&
                wickUp >= opt.wickRatioMin &&
                sellFollow &&
                i - lastSellAnchor >= opt.minBarsBetweenAnchors
            ) {
                let lower = Math.max(curr.open, curr.close);
                let upper = curr.high;
                [lower, upper] = clampZoneWidth(lower, upper, curr.close);
                const score = (curr.volume / vSMA) * (wickUp / opt.wickRatioMin);
                const z = {
                    type: 'sell',
                    lower, upper,
                    anchorIndex: i,
                    anchorTime: currTime,
                    startIndex: i,
                    startTime: currTime,
                    endIndex: undefined,
                    endTime: undefined,
                    status: 'active',
                    score,
                    touches: 0,
                    firstTouchIndex: undefined,
                    firstTouchTime: undefined,
                    lastTouchIndex: undefined,
                    lastTouchTime: undefined,
                    anchorHigh: curr.high,
                    anchorLow: curr.low
                };
                addZone(z);
                lastSellAnchor = i;
            }
        }

        return {
            buy: allZones.filter(z => z.type === 'buy'),
            sell: allZones.filter(z => z.type === 'sell')
        };
    }

    // works very well
    classifyTrend(swings, tolerance = 0.001) {
        // Sort all swings by index
        const points = [
            ...swings.bullish.map(s => ({ ...s, type: 'L' })),
            ...swings.bearish.map(s => ({ ...s, type: 'H' }))
        ].sort((a, b) => a.index - b.index);

        if (points.length < 4) return { trend: 'unknown', reason: 'Not enough swings' };

        // Find last two highs and lows
        const highs = points.filter(p => p.type === 'H').slice(-2);
        const lows = points.filter(p => p.type === 'L').slice(-2);

        if (highs.length < 2 || lows.length < 2)
            return { trend: 'unknown', reason: 'Not enough swing highs/lows' };

        const [prevHigh, lastHigh] = highs;
        const [prevLow, lastLow] = lows;

        // Tolerance check
        const higher = (a, b) => a > b * (1 + tolerance);
        const lower = (a, b) => a < b * (1 - tolerance);

        let trend = 'range';
        let reason = '';

        if (higher(lastHigh.price, prevHigh.price) && higher(lastLow.price, prevLow.price)) {
            trend = 'up';
            reason = 'HH + HL';
        } else if (lower(lastHigh.price, prevHigh.price) && lower(lastLow.price, prevLow.price)) {
            trend = 'down';
            reason = 'LH + LL';
        } else {
            trend = 'range';
            reason = 'Mixed structure';
        }

        return {
            trend,
            reason,
            lastHigh,
            prevHigh,
            lastLow,
            prevLow
        };
    }

    /**
     * Identifies double top and bottom patterns
     * @param {Object[]} data - Array of candles with { high, low, close }
     * @param {number} tolerance - Price tolerance for considering levels equal (in percentage)
     * @returns {Object} Object with { tops, bottoms } arrays of double patterns
     */
    DoublePatterns(data, tolerance = 0.1) {
        if (!this.#validateInput(data, 20, ['high', 'low', 'close'])) return { tops: [], bottoms: [] };
        const tops = [];
        const bottoms = [];
        for (let i = 10; i < data.length - 10; i++) {
            const curr = data[i];
            // Look for potential double top
            for (let j = i + 5; j < data.length - 5; j++) {
                const next = data[j];
                const priceDiff = Math.abs(curr.high - next.high) / curr.high * 100;
                if (priceDiff <= tolerance) {
                    const middleLow = Math.min(...data.slice(i, j).map(c => c.low));
                    if (middleLow < curr.high * 0.95) { // Confirmation of pattern
                        tops.push({
                            price: curr.high,
                            index1: i,
                            index2: j,
                            confirmation: middleLow
                        });
                    }
                }
            }
            // Look for potential double bottom
            for (let j = i + 5; j < data.length - 5; j++) {
                const next = data[j];
                const priceDiff = Math.abs(curr.low - next.low) / curr.low * 100;
                if (priceDiff <= tolerance) {
                    const middleHigh = Math.max(...data.slice(i, j).map(c => c.high));
                    if (middleHigh > curr.low * 1.05) { // Confirmation of pattern
                        bottoms.push({
                            price: curr.low,
                            index1: i,
                            index2: j,
                            confirmation: middleHigh
                        });
                    }
                }
            }
        }
        return { tops, bottoms };
    }

}

const indicators = new TechnicalIndicators();
export default indicators;