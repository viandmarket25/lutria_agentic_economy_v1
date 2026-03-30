// Major Forex Pairs
const MAJOR_PAIRS = [
    'XAUUSD', 'XAGUSD', 'EURGBP', 'EURJPY', 'EURCHF', 'AUDJPY', 'AUDCHF',
    'EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'USDCAD', 'NZDUSD'
];

// Minor Forex Pairs
const MINOR_PAIRS = [
    'EURJPY', 'GBPJPY', 'CHFJPY', 'EURGBP', 'EURCHF', 'AUDNZD', 'EURCAD',
    'EURNZD', 'GBPAUD', 'GBPCAD', 'GBPCHF', 'AUDCAD', 'AUDCHF', 'AUDJPY',
    'CADJPY', 'NZDJPY', 'NZDCAD', 'NZDCHF'
];

// Exotic Forex Pairs
const EXOTIC_PAIRS = [
    'EURTRY', 'USDTRY', 'USDSEK', 'USDNOK', 'USDDKK', 'USDSGD', 'USDHKD',
    'EURPLN', 'USDPLN', 'EURHUF', 'USDHUF', 'USDMXN', 'EURNOK', 'EURSEK',
    'USDZAR', 'EURZAR', 'USDTHB', 'EURDKK', 'USDCZK', 'EURCZK'
];

// Major Crypto Pairs
const CRYPTO_MAJOR = [
    'BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'PAXGUSDT',  'ADAUSDT',

    'BTCUSD', 'ETHUSD', 'XRPUSD', 'LTCUSD', 'BCHUSD', 'ADAUSD', 'DOTUSD',
    'SOLUSD', 'DOGEUSD', 'MATICUSD', 'LINKUSD', 'UNIUSD', 'AVAXUSD', 'BNBUSD'
];

// Alt Crypto Pairs
const CRYPTO_ALT = [
    'ATOMUSD', 'ALGOUSD', 'FILUSD', 'XTZUSD', 'XMRUSD', 'NEOUSD', 'VETUSD',
    'TRXUSD', 'EOSUSD', 'XLMUSD', 'ICPUSD', 'MANAUSD', 'SANDUSD', 'SHIBUSD'
];

// Crypto/BTC Pairs
const CRYPTO_BTC = [
    'ETHBTC', 'XRPBTC', 'LTCBTC', 'ADABTC', 'DOTBTC', 'SOLBTC', 'LINKBTC',
    'UNIBTC', 'BNBBTC', 'ATOMBTC', 'XMRBTC', 'TRXBTC', 'XLMBTC'
];

// Combined arrays
const ALL_FOREX = [...MAJOR_PAIRS, ...MINOR_PAIRS, ...EXOTIC_PAIRS];
const ALL_CRYPTO = [...CRYPTO_MAJOR, ...CRYPTO_ALT, ...CRYPTO_BTC];
const ALL_SYMBOLS = [...ALL_FOREX, ...ALL_CRYPTO];

// Helper function to generate symbol info
const generateSymbolInfo = (symbol, category) => {
    const base = symbol.slice(0, 3);
    const quote = symbol.slice(3);
    const type = category.includes('crypto') ? 'crypto' : 'forex';
    const description = `${getCurrencyName(base)} / ${getCurrencyName(quote)}`;
    
    return {
        symbol,
        type,
        category,
        base,
        quote,
        description
    };
};

// Currency names mapping
const CURRENCY_NAMES = {
    // Fiat
    EUR: 'Euro',
    USD: 'US Dollar',
    GBP: 'British Pound',
    JPY: 'Japanese Yen',
    CHF: 'Swiss Franc',
    AUD: 'Australian Dollar',
    CAD: 'Canadian Dollar',
    NZD: 'New Zealand Dollar',
    TRY: 'Turkish Lira',
    SEK: 'Swedish Krona',
    NOK: 'Norwegian Krone',
    DKK: 'Danish Krone',
    SGD: 'Singapore Dollar',
    HKD: 'Hong Kong Dollar',
    PLN: 'Polish Złoty',
    HUF: 'Hungarian Forint',
    MXN: 'Mexican Peso',
    ZAR: 'South African Rand',
    THB: 'Thai Baht',
    CZK: 'Czech Koruna',
    // Crypto
    BTC: 'Bitcoin',
    ETH: 'Ethereum',
    XRP: 'Ripple',
    LTC: 'Litecoin',
    BCH: 'Bitcoin Cash',
    ADA: 'Cardano',
    DOT: 'Polkadot',
    SOL: 'Solana',
    DOGE: 'Dogecoin',
    MATIC: 'Polygon',
    LINK: 'Chainlink',
    UNI: 'Uniswap',
    AVAX: 'Avalanche',
    BNB: 'Binance Coin',
    ATOM: 'Cosmos',
    ALGO: 'Algorand',
    FIL: 'Filecoin',
    XTZ: 'Tezos',
    XMR: 'Monero',
    NEO: 'NEO',
    VET: 'VeChain',
    TRX: 'TRON',
    EOS: 'EOS',
    XLM: 'Stellar',
    ICP: 'Internet Computer',
    MANA: 'Decentraland',
    SAND: 'The Sandbox',
    SHIB: 'Shiba Inu'
};

const getCurrencyName = (code) => CURRENCY_NAMES[code] || code;

// Generate complete SYMBOLS_INFO
const SYMBOLS_INFO = [
    ...MAJOR_PAIRS.map(s => generateSymbolInfo(s, 'major')),
    ...MINOR_PAIRS.map(s => generateSymbolInfo(s, 'minor')),
    ...EXOTIC_PAIRS.map(s => generateSymbolInfo(s, 'exotic')),
    ...CRYPTO_MAJOR.map(s => generateSymbolInfo(s, 'crypto-major')),
    ...CRYPTO_ALT.map(s => generateSymbolInfo(s, 'crypto-alt')),
    ...CRYPTO_BTC.map(s => generateSymbolInfo(s, 'crypto-btc'))
];

// Helper functions
const getSymbolInfo = (symbol) => SYMBOLS_INFO.find(info => info.symbol === symbol);
const getSymbolsByType = (type) => SYMBOLS_INFO.filter(info => info.type === type);
const getSymbolsByCategory = (category) => SYMBOLS_INFO.filter(info => info.category === category);
const getBaseSymbols = (quote) => SYMBOLS_INFO.filter(info => info.quote === quote);
const SYMBOLS_INFO_MAP = SYMBOLS_INFO.reduce((acc, info) => ({...acc, [info.symbol]: info}), {});

// Export everything in a clean interface
export default {
    symbols: SYMBOLS_INFO,
    map: SYMBOLS_INFO_MAP,
    get: getSymbolInfo,
    byType: getSymbolsByType,
    byCategory: getSymbolsByCategory,
    byBase: getBaseSymbols,
    // Original arrays also available
    lists: {
        MAJOR_PAIRS,
        MINOR_PAIRS,
        EXOTIC_PAIRS,
        CRYPTO_MAJOR,
        CRYPTO_ALT,
        CRYPTO_BTC,
        ALL_FOREX,
        ALL_CRYPTO,
        ALL_SYMBOLS
    }
};

