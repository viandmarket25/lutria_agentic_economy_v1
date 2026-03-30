export const ChunkSettings = {
    'XAUUSD': {
        chunkSize: 1.0,  // $1 per chunk for better readability
        candleSize: 5,   // $5 per candle
        scaleMargin: { top: 0.1, bottom: 0.1 }
    },
    'BTCUSD': {
        chunkSize: 40,   // $10 per chunk for better readability
        candleSize: 500, // $500 per candle
        scaleMargin: { top: 0.1, bottom: 0.1 }
    },
    'ETHUSD': {
        chunkSize: 1.0,  // $1 per chunk for better readability
        candleSize: 50,  // $50 per candle
        scaleMargin: { top: 0.1, bottom: 0.1 }
    },
    'default': {
        chunkSize: 0.00001,
        candleSize: 0.0001,
        scaleMargin: { top: 0.1, bottom: 0.1 }
    }
}