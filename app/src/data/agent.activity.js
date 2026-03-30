const agentActivity = [{
        timestamp: new Date("2026-01-24T09:15:00").getTime(),
        type: "buy_order",
        symbol: "BTC/USDC",
        amount: 0.25,
        price: 42000,
        total: 10500,
        status: "executed",
        strategy: "momentum",
        confidence: 0.87,
        profitLoss: null,
        notes: "AI detected bullish momentum breakout",
        marketAnalysis: {
            trend: "bullish",
            volume: "high",
            volatility: "medium",
            indicators: ["RSI: 65", "MACD: Bullish crossover", "Volume: +25%"],
            sentiment: "positive",
            timeframe: "1h"
        },
        decisionProcess: [
            "Analyzing 1h chart: Strong upward momentum detected",
            "Volume analysis: Significant buying pressure",
            "Technical indicators: RSI not overbought, MACD bullish",
            "Risk assessment: Low risk entry with tight stop loss",
            "Decision: Execute buy order at $42,000"
        ]
    },
    {
        timestamp: new Date("2026-01-24T10:30:00").getTime(),
        type: "sell_order",
        symbol: "ETH/USDC",
        amount: 5.2,
        price: 2850,
        total: 14820,
        status: "executed",
        strategy: "mean_reversion",
        confidence: 0.92,
        profitLoss: 620,
        notes: "Profit taking at resistance level",
        marketAnalysis: {
            trend: "consolidating",
            volume: "medium",
            volatility: "low",
            indicators: ["RSI: 72", "Resistance: $2,850", "Support: $2,750"],
            sentiment: "neutral",
            timeframe: "4h"
        },
        decisionProcess: [
            "Price reached key resistance level at $2,850",
            "RSI approaching overbought territory (72)",
            "Volume declining on approach to resistance",
            "Profit target achieved: +4.3% return",
            "Decision: Take profits and wait for next setup"
        ]
    },
    {
        timestamp: new Date("2026-01-24T11:45:00").getTime(),
        type: "signal",
        symbol: "SOL/USDC",
        amount: null,
        price: 95.5,
        total: null,
        status: "alert",
        strategy: "volatility",
        confidence: 0.78,
        profitLoss: null,
        notes: "High volatility detected - monitoring for entry",
        marketAnalysis: {
            trend: "volatile",
            volume: "very high",
            volatility: "high",
            indicators: ["Bollinger Bands: Expanding", "ATR: +40%", "Volume spike"],
            sentiment: "mixed",
            timeframe: "15m"
        },
        decisionProcess: [
            "Volatility spike detected: Bollinger bands expanding rapidly",
            "Volume analysis: Unusual activity suggests potential breakout",
            "Risk assessment: High volatility requires careful position sizing",
            "Monitoring: Waiting for clear directional signal",
            "Alert: Prepare for potential entry on confirmed breakout"
        ]
    },
    {
        timestamp: new Date("2026-01-24T13:20:00").getTime(),
        type: "position_update",
        symbol: "BTC/USDC",
        amount: 0.25,
        price: 42350,
        total: 10587.5,
        status: "active",
        strategy: "momentum",
        confidence: 0.85,
        profitLoss: 87.5,
        notes: "Position performing well, holding for target",
        marketAnalysis: {
            trend: "bullish",
            volume: "stable",
            volatility: "low",
            indicators: ["Price: +0.8%", "Volume: Stable", "Momentum: Positive"],
            sentiment: "positive",
            timeframe: "live"
        },
        decisionProcess: [
            "Position update: Current P&L +$87.50 (+0.8%)",
            "Momentum remains positive with stable volume",
            "No signs of reversal - trend intact",
            "Target price: $43,500 (+3.6% from entry)",
            "Decision: Hold position, adjust stop loss to $41,500"
        ]
    },
    {
        timestamp: new Date("2026-01-24T14:55:00").getTime(),
        type: "buy_order",
        symbol: "PYUSD/USDC",
        amount: 1000,
        price: 1.001,
        total: 1001,
        status: "pending",
        strategy: "arbitrage",
        confidence: 0.95,
        profitLoss: null,
        notes: "Small arbitrage opportunity detected",
        marketAnalysis: {
            trend: "stable",
            volume: "low",
            volatility: "very low",
            indicators: ["Spread: 0.1%", "Liquidity: High", "Stability: 99.9%"],
            sentiment: "stable",
            timeframe: "real-time"
        },
        decisionProcess: [
            "Arbitrage opportunity: PYUSD trading at 0.1% premium",
            "Risk-free profit opportunity with high liquidity",
            "Execution: Immediate swap for guaranteed profit",
            "Position size: Small due to narrow spread",
            "Decision: Execute arbitrage trade"
        ]
    },
    {
        timestamp: new Date("2026-01-24T16:10:00").getTime(),
        type: "stop_loss",
        symbol: "ETH/USDC",
        amount: 3.8,
        price: 2750,
        total: 10450,
        status: "triggered",
        strategy: "risk_management",
        confidence: 0.89,
        profitLoss: -350,
        notes: "Stop loss triggered to limit downside",
        marketAnalysis: {
            trend: "bearish",
            volume: "high",
            volatility: "high",
            indicators: ["Price: -3.2%", "Volume: Sell pressure", "Support broken"],
            sentiment: "negative",
            timeframe: "live"
        },
        decisionProcess: [
            "Price broke below key support level at $2,750",
            "Increased selling volume indicates bearish momentum",
            "Risk management: Stop loss triggered to protect capital",
            "Loss limited to -3.2% of position value",
            "Decision: Exit position and reassess market conditions"
        ]
    },
    {
        timestamp: new Date("2026-01-24T17:30:00").getTime(),
        type: "portfolio_update",
        symbol: "PORTFOLIO",
        amount: null,
        price: null,
        total: 25678.5,
        status: "summary",
        strategy: "overall",
        confidence: 0.82,
        profitLoss: 567.5,
        notes: "Daily performance: +2.26%",
        marketAnalysis: {
            trend: "mixed",
            volume: "varied",
            volatility: "medium",
            indicators: ["Overall: +2.26%", "Winners: 3", "Losers: 1"],
            sentiment: "positive",
            timeframe: "daily"
        },
        decisionProcess: [
            "Portfolio performance: +2.26% for the day",
            "3 winning trades, 1 losing trade (stop loss)",
            "Risk-adjusted return: Strong performance",
            "Market conditions: Mixed but favorable for strategy",
            "Decision: Continue current strategy with minor adjustments"
        ]
    },
    {
        timestamp: new Date("2026-01-24T18:45:00").getTime(),
        type: "signal",
        symbol: "BTC/USDC",
        amount: null,
        price: 42500,
        total: null,
        status: "warning",
        strategy: "technical",
        confidence: 0.76,
        profitLoss: null,
        notes: "Approaching overbought territory - consider taking profits",
        marketAnalysis: {
            trend: "extended",
            volume: "declining",
            volatility: "increasing",
            indicators: ["RSI: 68", "Divergence: Price/Volume", "Resistance: $43,000"],
            sentiment: "cautious",
            timeframe: "4h"
        },
        decisionProcess: [
            "Technical analysis: RSI approaching overbought (68)",
            "Volume divergence: Price rising but volume declining",
            "Key resistance ahead at $43,000",
            "Risk assessment: High probability of pullback",
            "Warning: Consider taking partial profits"
        ]
    }
];

export default agentActivity;