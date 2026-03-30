class Marker {
    static SYMBOLS = {
        UP: '&#9650;',   // HTML entity for triangle up
        DOWN: '&#9660;'  // HTML entity for triangle down
    };

    static COLORS = {
        BUY: '#52aa8a',  // Green
        SELL: '#fb5607'  // Orange/Red
    };

    constructor(containerRef, candlestickChart, candlestickSeries) {
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.timeScale = this.candlestickChart.timeScale();
        this.updateInterval = 20;
        this.svgContainer = this.createSVGContainer();
        this.containerRef.appendChild(this.svgContainer);
    }

    createSVGContainer() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.style.cssText = `
            position: absolute;
            top: -2.6px;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 199;
        `;
        return svg;
    }

    createSVGLine(x1, y1, x2, y2, color) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-dasharray', '5,5');
        return line;
    }

    priceToY(price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    }

    timeToX(time) {
        const formattedTime = Number(time) || 0;
        return this.timeScale.timeToCoordinate(formattedTime) || 0;
    }

    plotTradeOrder(tradeOrder, index) {
        const { time, close, info } = tradeOrder;
        const isBuy = info?.type === 'ORDER_TYPE_BUY';
        const color = isBuy ? Marker.COLORS.BUY : Marker.COLORS.SELL;
        const symbol = isBuy ? Marker.SYMBOLS.UP : Marker.SYMBOLS.DOWN;

        const entryX = this.timeToX(time);
        const entryY = this.priceToY(close);

        const tradeContainer = document.createElement('div');
        tradeContainer.className = 'trade-marker-container';
        tradeContainer.id = `trade-marker-${index}-${time}`;
        tradeContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: ${200 + index};
        `;

        const marker = document.createElement('div');
        marker.className = 'trade-marker';
        marker.innerHTML = symbol;
        marker.style.cssText = `
            position: absolute;
            left: ${entryX - 6}px;
            top: ${entryY - 6}px;
            font-size: 16px;
            line-height: 1;
            color: ${color};
            pointer-events: none;
            font-weight: bold;
            font-family: Arial, sans-serif;
        `;

        tradeContainer.appendChild(marker);
        this.containerRef.appendChild(tradeContainer);

        this.startMonitoring(tradeOrder, tradeContainer);
        return tradeContainer;
    }

    plotTrade(trade, index) {
        const { entry, exit } = trade;
        const entryContainer = this.plotTradeOrder(entry, index);
        const exitContainer = this.plotTradeOrder(exit, index);

        const entryX = this.timeToX(entry.time);
        const entryY = this.priceToY(entry.close);
        const exitX = this.timeToX(exit.time);
        const exitY = this.priceToY(exit.close);

        const lineColor = entry.info?.type === 'ORDER_TYPE_BUY' ? Marker.COLORS.BUY : Marker.COLORS.SELL;
        const line = this.createSVGLine(entryX, entryY, exitX, exitY, lineColor);
        this.svgContainer.appendChild(line);

        this.startMonitoringLine(line, entry, exit);
        return { entryContainer, exitContainer, line };
    }

    startMonitoringLine(line, entry, exit) {
        const updateLine = () => {
            const entryX = this.timeToX(entry.time);
            const entryY = this.priceToY(entry.close);
            const exitX = this.timeToX(exit.time);
            const exitY = this.priceToY(exit.close);

            line.setAttribute('x1', entryX);
            line.setAttribute('y1', entryY);
            line.setAttribute('x2', exitX);
            line.setAttribute('y2', exitY);

            requestAnimationFrame(updateLine);
        };

        updateLine();
        this.candlestickChart.subscribeCrosshairMove(updateLine);
        this.timeScale.subscribeVisibleTimeRangeChange(updateLine);
    }

    updateElements(entry, tradeContainer) {
        const newX = this.timeToX(entry.time);
        const newY = this.priceToY(entry.close);

        const marker = tradeContainer.querySelector('.trade-marker');
        if (marker) {
            marker.style.left = `${newX - 6}px`;
            marker.style.top = `${newY - 6}px`;
        }
    }

    startMonitoring(entry, tradeContainer) {
        const update = () => {
            this.updateElements(entry, tradeContainer);
            requestAnimationFrame(update);
        };

        update();
        const resizeObserver = new ResizeObserver(() => this.updateElements(entry, tradeContainer));
        resizeObserver.observe(this.containerRef);
    }
}

export default Marker;