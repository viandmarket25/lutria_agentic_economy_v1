class Marker {
        /*
{
    "duration": "100h 30m",
    "type": "buy",
    "openPrice": 2047.213,
    "closePrice": 2017.213,
    "stopLoss": 2017.213,
    "takeProfit": 2117.213,
    "volume": 0.03,
    "openTime": 1704321900000,
    "closeTime": 1704683700000,
    "profit": -89.94000000000005,
    "exitReason": "SL",
    "symbol": "XAUUSD",
    "signature": "",
    "price": 9,
    "amount": -89.94000000000005
}

*/


    static SYMBOLS = {
        BUY: '▲',
        SELL: '▼',
    };

    static COLORS = {
        BUY: '#1cb454',
        SELL: '#e11d48',
    };

    constructor(containerRef, chart, series) {
        this.containerRef = containerRef;
        this.chart = chart;
        this.series = series;
        this.timeScale = chart.timeScale();

        this.svg = this._createSVGOverlay();
        this.containerRef.appendChild(this.svg);

        this.trades = [];
        this.markerPool = [];
        this._needsUpdate = false;

        // Attach update triggers
        chart.subscribeCrosshairMove(this.requestUpdate.bind(this));
        this.timeScale.subscribeVisibleTimeRangeChange(this.requestUpdate.bind(this));
        window.addEventListener('resize', this.requestUpdate.bind(this));
    }

    _createSVGOverlay() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        Object.assign(svg.style, {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 199,
        });
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        return svg;
    }

    _priceToY(price) {
        return this.series.priceToCoordinate(price) ?? 0;
    }

    _timeToX(time) {
        return this.timeScale.timeToCoordinate(time / 1000) ?? 0;
    }

    addMarkers(tradeData) {
        this.trades = tradeData;
        this.requestUpdate();
    }

    requestUpdate() {
        if (this._needsUpdate) return;
        this._needsUpdate = true;
        requestAnimationFrame(() => this._render());
    }

    _render() {
        this._needsUpdate = false;
        const totalMarkers = this.trades.length * 2;

        // Expand marker pool if needed
        while (this.markerPool.length < totalMarkers) {
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            this.svg.appendChild(text);
            this.markerPool.push(text);
        }

        // Update markers
        let i = 0;
        for (const trade of this.trades) {
            this._drawMarker(this.markerPool[i++], this._timeToX(trade.openTime), this._priceToY(trade.openPrice), trade.type, false);
            this._drawMarker(this.markerPool[i++], this._timeToX(trade.closeTime), this._priceToY(trade.closePrice), trade.type, true);
        }

        // Hide extra markers
        for (; i < this.markerPool.length; i++) {
            this.markerPool[i].style.display = 'none';
        }
    }

    _drawMarker(elem, x, y, type, isExit) {
        const color = type === 'buy' ? Marker.COLORS.BUY : Marker.COLORS.SELL;
        const symbol = type === 'buy' ? Marker.SYMBOLS.BUY : Marker.SYMBOLS.SELL;
        const fontSize = isExit ? 12 : 16;

        elem.setAttribute('x', x);
        elem.setAttribute('y', y + fontSize / 3);
        elem.setAttribute('fill', color);
        elem.setAttribute('font-size', fontSize);
        elem.setAttribute('font-family', 'Arial, sans-serif');
        elem.setAttribute('font-weight', 'bold');
        elem.setAttribute('text-anchor', 'middle');
        elem.setAttribute('pointer-events', 'none');
        elem.textContent = symbol;
        elem.style.display = '';
    }
}

export default Marker;