export class MarketAnalyzer {
    constructor() {
        this.lastSignal = null;
        this.lastSignalTime = 0;
        this.signalCooldown = 5000; // 5 seconds cooldown
        this.signalHistory = [];
        this.maxHistoryLength = 10;
    }

    analyze(data) {
        const {
            delta,
            cumulativeDelta,
            bidAskRatio,
            volumeImbalance,
            priceVolatility,
            avgPriceChange,
            volumeProfile
        } = data;

        // Calculate signal strength (-100 to 100)
        let signalStrength = 0;
        
        // Delta analysis (30% weight)
        signalStrength += (delta / Math.max(Math.abs(delta), 1)) * 30;
        
        // Cumulative delta analysis (20% weight)
        signalStrength += (cumulativeDelta / Math.max(Math.abs(cumulativeDelta), 1)) * 20;
        
        // Volume imbalance analysis (20% weight)
        signalStrength += (bidAskRatio > 1 ? 1 : -1) * volumeImbalance * 20;
        
        // Price movement analysis (15% weight)
        signalStrength += (avgPriceChange / Math.max(Math.abs(avgPriceChange), 0.1)) * 15;
        
        // Volatility adjustment (15% weight)
        const volatilityFactor = Math.min(priceVolatility, 1);
        signalStrength *= (1 - volatilityFactor * 0.15);

        // Apply smoothing and cooldown
        const currentTime = Date.now();
        const timeSinceLastSignal = currentTime - this.lastSignalTime;
        
        if (timeSinceLastSignal < this.signalCooldown) {
            return this.lastSignal;
        }

        // Determine signal with higher thresholds
        let signal = 'NEUTRAL';
        let confidence = 'LOW';
        let suggestion = 'Wait for clearer signals';

        if (Math.abs(signalStrength) >= 80) {
            signal = signalStrength > 0 ? 'STRONG_BUY' : 'STRONG_SELL';
            confidence = 'HIGH';
            suggestion = signalStrength > 0 ? 
                'Strong buying pressure with high volume support' : 
                'Strong selling pressure with high volume support';
        } else if (Math.abs(signalStrength) >= 60) {
            signal = signalStrength > 0 ? 'BUY' : 'SELL';
            confidence = 'MEDIUM';
            suggestion = signalStrength > 0 ?
                'Moderate buying pressure, consider entry' :
                'Moderate selling pressure, consider exit';
        } else if (Math.abs(signalStrength) >= 40) {
            signal = signalStrength > 0 ? 'WEAK_BUY' : 'WEAK_SELL';
            confidence = 'LOW';
            suggestion = 'Weak signal, wait for confirmation';
        }

        // Only update if signal is different or strong enough
        if (signal !== this.lastSignal || Math.abs(signalStrength) >= 80) {
            this.lastSignal = {
                signal,
                confidence,
                suggestion,
                signalStrength: Math.round(signalStrength),
                factors: {
                    deltaContribution: Math.round((delta / Math.max(Math.abs(delta), 1)) * 30),
                    cumulativeDeltaContribution: Math.round((cumulativeDelta / Math.max(Math.abs(cumulativeDelta), 1)) * 20),
                    volumeContribution: Math.round((bidAskRatio > 1 ? 1 : -1) * volumeImbalance * 20),
                    priceContribution: Math.round((avgPriceChange / Math.max(Math.abs(avgPriceChange), 0.1)) * 15)
                },
                timestamp: currentTime
            };
            this.lastSignalTime = currentTime;
            
            // Update history
            this.signalHistory.unshift(this.lastSignal);
            if (this.signalHistory.length > this.maxHistoryLength) {
                this.signalHistory.pop();
            }
        }

        return this.lastSignal;
    }

    getSignalHistory() {
        return this.signalHistory;
    }
} 