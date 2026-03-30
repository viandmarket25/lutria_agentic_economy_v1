

class TStrategy extends DefaultTStrategy {
    constructor(Client, config) {
        super(Client, config);
    }


    // limit orders
    OnOrderBook = (order) => {

    }

    OnTick = (price) => {
        if (!this.state.initialized) return null;
        this.state.ohlcv.push(price);
        let data = [...this.state.ohlcv];
        data = data.map((datum) => {
            return {
                ...datum,
                timestamp: datum.time
            }
        })

        //console.log(data)

        return null;

    }



    calculateTakeProfit = (type, price, symbol, pips) => {
        // gold
        const value = Number((pips * 100 * 0.01).toFixed(5));
        const tp = type === 'BUY' ?
            Number((price + value).toFixed(5)) :
            Number((price - value).toFixed(5));
        return tp;
    };

    calculateStopLoss = (type, price, symbol, pips) => {
        // gold
        const value = Number((pips * 100 * 0.01).toFixed(5));
        const sl =
            type === 'BUY'
                ? Number((price - value).toFixed(5))
                : Number((price + value).toFixed(5));
        return sl;
    };


}



