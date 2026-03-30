export class TradePositionManager {
    constructor(container, chart, candlestickSeries, theme = 'dark') {
        this.container = container;
        this.chart = chart;
        this.candlestickSeries = candlestickSeries;
        this.theme = theme;
        this.tradePositions = [];
        this.draggedElement = null;
        this.isDragging = false;
        this.dragStartY = 0;
        this.dragStartPrice = 0;
        this.positionContainer = null;
        this.renderRequested = false;
        this.ohlcv = [];
        this.createPositionContainer();
        this.handleDragMove = this.handleDragMove.bind(this);
        this.handleDragEnd = this.handleDragEnd.bind(this);
        this.render = null;
    }

    setRender(render) {
        this.render = render;
    }

    timeToX(time) {
        return this.chart.timeScale().timeToCoordinate(time);
    }

    priceToY(price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    }

    createPositionContainer() {
        const container = document.createElement('div');
        container.style.position = 'absolute';
        container.style.top = '0';
        container.style.left = '0';
        container.style.width = '100%';
        container.style.height = '100%';
        container.style.pointerEvents = 'none';
        container.style.zIndex = '10';
        this.container.appendChild(container);
        this.positionContainer = container;
        return container;
    }

    createInteractiveElements(entryIndex, entryPrice, slPrice, tpPrice, time, direction, x, yEntry, ySL, yTP, rrr) {
        if (!this.positionContainer) {
            this.createPositionContainer();
        }
        const positionId = `${entryIndex}-${time}`;
        let position = this.tradePositions.find(p => p.id === positionId);
        if (!position) {
            position = {
                id: positionId,
                entryIndex,
                entryPrice,
                slPrice,
                tpPrice,
                time,
                direction,
                elements: {},
                rrr
            };
            this.tradePositions.push(position);
        } else {
            position.entryPrice = entryPrice;
            position.slPrice = slPrice;
            position.tpPrice = tpPrice;
            position.rrr = rrr;
        }
        this.createDraggableLineWithHandle('entry', position, x, yEntry, entryPrice, '#2196F3', false); // #4CAF50
        this.createDraggableLineWithHandle('sl', position, x, ySL, slPrice, '#F44336', true); // #F44336
        this.createDraggableLineWithHandle('tp', position, x, yTP, tpPrice, '#4CAF50', true); // #2196F3
    }

    createDraggableLineWithHandle(type, position, x, y, price, color, isDraggable = true) {
        let line = position.elements[type];
        if (!line) {
            line = document.createElement('div');
            line.className = `trade-line-${type}`;
            line.style.position = 'absolute';
            line.style.left = '0';
            line.style.top = `${y - 1}px`;
            line.style.width = '100%';
            line.style.height = '1px';
            line.style.backgroundColor = color;
            line.style.cursor = isDraggable ? 'ns-resize' : 'default';
            line.style.pointerEvents = isDraggable ? 'auto' : 'none';
            line.style.zIndex = '15';
            line.style.userSelect = 'none';
            line.style.transition = 'background-color 0.2s, height 0.2s';

            if (isDraggable) {
                line.addEventListener('mouseenter', () => {
                    line.style.height = '2.4px';
                    line.style.backgroundColor = this.lightenColor(color, 20);
                });
                line.addEventListener('mouseleave', () => {
                    line.style.height = '1px';
                    line.style.backgroundColor = color;
                });

                line.dataset.type = type;
                line.dataset.positionId = position.id;
                line.dataset.price = price;
                this.addDragListeners(line, type, position);
            }

            this.positionContainer.appendChild(line);
            position.elements[type] = line;
            const handle = document.createElement('div');
            handle.className = `price-handle-${type}`;
            handle.style.position = 'absolute';
            handle.style.left = `${x + 50}px`;
            handle.style.marginTop = `3px`;
            handle.style.top = `${y - 10}px`;
            handle.style.height = '14px';
            handle.style.backgroundColor = color;
            //handle.style.border = `1.6px solid ${color}`;
            //handle.style.backgroundColor = '#fff';

            handle.style.borderRadius = '2.6px';
            handle.style.padding = '0 6px';
            handle.style.display = 'flex';
            handle.style.alignItems = 'center';
            handle.style.gap = '4px';
            handle.style.color = '#fff';
            //handle.style.color = color;
            handle.style.fontSize = '9px';
            handle.style.fontFamily = 'monospace';
            handle.style.cursor = isDraggable ? 'ns-resize' : 'default';
            handle.style.pointerEvents = isDraggable ? 'auto' : 'none';
            handle.style.zIndex = '50';
            handle.style.userSelect = 'none';
            
            const priceText = document.createElement('span');
            this.updatePriceText(priceText, type, position, price);
            handle.appendChild(priceText);
            if (type === 'entry') {
                const closeBtn = document.createElement('div');
                closeBtn.innerHTML = '×';
                closeBtn.style.width = '12px';
                closeBtn.style.height = '12px';
                closeBtn.style.borderLeft ='0.6px solid #f1f1f1';
                closeBtn.style.color = '#fff';
                closeBtn.style.fontSize = '12.1px';
                closeBtn.style.paddingLeft = '5px';
                closeBtn.style.marginLeft ='2px';
                closeBtn.style.display = 'flex';
                closeBtn.style.paddingBottom ='2.2px';
                closeBtn.style.alignItems = 'center';
                closeBtn.style.justifyContent = 'center';
                closeBtn.style.cursor = 'pointer';
                closeBtn.addEventListener('mouseenter', () => {
                    closeBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                });
                closeBtn.addEventListener('mouseleave', () => {
                    closeBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                });
                closeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.removeTradePosition(position.id);
                });
                handle.appendChild(closeBtn);
            }

            if (isDraggable) {
                handle.dataset.type = type;
                handle.dataset.positionId = position.id;
                handle.dataset.price = price;
                this.addDragListeners(handle, type, position);
            }

            this.positionContainer.appendChild(handle);
            position.elements[`${type}Handle`] = handle;

            if (type !== 'entry') {
               // this.createLineLabel(type, position, x, y, price, color);
            }
        } else {
            line.style.top = `${y - 1}px`;
            line.dataset.price = price;
            
            const handle = position.elements[`${type}Handle`];
            if (handle) {
                handle.style.top = `${y - 10}px`;
                this.updatePriceText(handle.firstChild, type, position, price);
                handle.dataset.price = price;
            }

            const label = position.elements[`${type}Label`];
            if (label) {
                label.style.top = `${y - 8}px`;
                this.updateLineLabelText(type, position, price, label);
            }
        }
    }

    updatePriceText(element, type, position, price) {
        let pnl = 0;
        if (type === 'sl') {
            pnl = position.entryPrice - price;
        } else if (type === 'tp') {
            pnl = price - position.entryPrice;
        }
        const typeLabel = type.toUpperCase();
        const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
        element.textContent = `${typeLabel}: ${price.toFixed(1)}${pnlText}`;
    }

    createLineLabel(type, position, x, y, price, color) {
        const label = document.createElement('div');
        label.className = `line-label-${type}`;
        label.style.position = 'absolute';
        label.style.left = `${x + 10}px`;
        label.style.top = `${y - 8}px`;
        label.style.backgroundColor = color;
        label.style.border = '1px solid rgba(0,0,0,0.2)';
        label.style.borderRadius = '2px';
        label.style.color = '#fff';
        label.style.fontSize = '9px';
        label.style.fontFamily = 'monospace';
        label.style.padding = '1px 3px';
        label.style.pointerEvents = 'none';
        label.style.zIndex = '25';
        label.style.userSelect = 'none';
        label.style.whiteSpace = 'nowrap';

        this.updateLineLabelText(type, position, price, label);
        this.positionContainer.appendChild(label);
        position.elements[`${type}Label`] = label;
    }

    updateLineLabelText(type, position, price, label) {
        let pnl = 0;
        let labelText = '';
        
        if (type === 'sl') {
            pnl = position.entryPrice - price;
            labelText = `SL: ${price.toFixed(1)} (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})`;
        } else if (type === 'tp') {
            pnl = price - position.entryPrice;
            labelText = `TP: ${price.toFixed(1)} (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})`;
        }
        
        label.textContent = labelText;
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }

    addDragListeners(element, type, position) {
        element.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.startDrag(element, type, position, e);
        });

        element.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startDrag(element, type, position, e.touches[0]);
        });
    }

    startDrag(element, type, position, event) {
        this.isDragging = true;
        this.draggedElement = element;
        this.dragStartY = event.clientY;
        this.dragStartPrice = parseFloat(element.dataset.price);

        document.addEventListener('mousemove', this.handleDragMove);
        document.addEventListener('mouseup', this.handleDragEnd);
        document.addEventListener('touchmove', this.handleDragMove);
        document.addEventListener('touchend', this.handleDragEnd);

        element.style.opacity = '0.8';
    }

    handleDragMove(event) {
        if (!this.isDragging || !this.draggedElement) return;

        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        if (!clientY) return;

        const deltaY = clientY - this.dragStartY;
        const deltaPrice = this.pixelToPrice(deltaY);
        const newPrice = this.dragStartPrice + deltaPrice;
        
        const type = this.draggedElement.dataset.type;
        const positionId = this.draggedElement.dataset.positionId;
        const position = this.tradePositions.find(p => p.id === positionId);

        if (position) {
            if (type === 'sl') {
                position.slPrice = newPrice;
            } else if (type === 'tp') {
                position.tpPrice = newPrice;
            }

            position.rrr = Math.abs((position.tpPrice - position.entryPrice) / (position.entryPrice - position.slPrice)).toFixed(2);

            const isLine = this.draggedElement.classList.contains(`trade-line-${type}`);
            const handle = position.elements[`${type}Handle`];
            const line = position.elements[type];

            if (isLine) {
                line.style.top = `${this.priceToY(newPrice) - 1}px`;
                line.dataset.price = newPrice;
                if (handle) {
                    handle.style.top = `${this.priceToY(newPrice) - 10}px`;
                    handle.dataset.price = newPrice;
                    this.updatePriceText(handle.firstChild, type, position, newPrice);
                }
            } else {
                handle.style.top = `${this.priceToY(newPrice) - 10}px`;
                handle.dataset.price = newPrice;
                this.updatePriceText(handle.firstChild, type, position, newPrice);
                if (line) {
                    line.style.top = `${this.priceToY(newPrice) - 1}px`;
                    line.dataset.price = newPrice;
                }
            }

            const label = position.elements[`${type}Label`];
            if (label) {
                label.style.top = `${this.priceToY(newPrice) - 8}px`;
                this.updateLineLabelText(type, position, newPrice, label);
            }

            this.redrawPositions();
        }
    }

    handleDragEnd() {
        if (this.draggedElement) {
            this.draggedElement.style.opacity = '1';
        }

        this.isDragging = false;
        this.draggedElement = null;

        document.removeEventListener('mousemove', this.handleDragMove);
        document.removeEventListener('mouseup', this.handleDragEnd);
        document.removeEventListener('touchmove', this.handleDragMove);
        document.removeEventListener('touchend', this.handleDragEnd);
    }

    pixelToPrice(pixelDelta) {
        if (!this.ohlcv || this.ohlcv.length === 0) return 0;
        
        const currentPrice = this.ohlcv[this.ohlcv.length - 1].close;
        const y1 = this.priceToY(currentPrice);
        if (y1 === null || y1 === undefined) return 0;
        
        const testPrice = currentPrice + 1;
        const y2 = this.priceToY(testPrice);
        if (y2 === null || y2 === undefined) return 0;
        
        const pricePerPixel = 1 / Math.abs(y2 - y1);
        return -pixelDelta * pricePerPixel;
    }

    redrawPositions() {
        if (!this.renderRequested) {
            this.renderRequested = true;
            requestAnimationFrame(() => {
                this.renderRequested = false;
                if (this.onRedrawRequested) {
                    this.onRedrawRequested();
                } else if (this.render) {
                    this.render();
                }
            });
        }
    }

    removeTradePosition(positionId) {
        const index = this.tradePositions.findIndex(p => p.id === positionId);
        if (index !== -1) {
            const position = this.tradePositions[index];
            Object.values(position.elements).forEach(element => {
                if (element && element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            });
            this.tradePositions.splice(index, 1);
        }
    }

    updatePositionElementPositions() {
        this.tradePositions.forEach(position => {
            const x = this.timeToX(position.time);
            const yEntry = this.priceToY(position.entryPrice);
            const ySL = this.priceToY(position.slPrice);
            const yTP = this.priceToY(position.tpPrice);

            if ([x, yEntry, ySL, yTP].some(v => v === null || v === undefined)) return;

            if (position.elements.entry) {
                position.elements.entry.style.top = `${yEntry - 1}px`;
            }
            if (position.elements.sl) {
                position.elements.sl.style.top = `${ySL - 1}px`;
            }
            if (position.elements.tp) {
                position.elements.tp.style.top = `${yTP - 1}px`;
            }

            if (position.elements.entryHandle) {
                position.elements.entryHandle.style.left = `${x + 50}px`;
                position.elements.entryHandle.style.top = `${yEntry - 10}px`;
            }
            if (position.elements.slHandle) {
                position.elements.slHandle.style.left = `${x + 50}px`;
                position.elements.slHandle.style.top = `${ySL - 10}px`;
            }
            if (position.elements.tpHandle) {
                position.elements.tpHandle.style.left = `${x + 50}px`;
                position.elements.tpHandle.style.top = `${yTP - 10}px`;
            }

            if (position.elements.slLabel) {
                position.elements.slLabel.style.left = `${x + 10}px`;
                position.elements.slLabel.style.top = `${ySL - 8}px`;
            }
            if (position.elements.tpLabel) {
                position.elements.tpLabel.style.left = `${x + 10}px`;
                position.elements.tpLabel.style.top = `${yTP - 8}px`;
            }
        });
    }

    setRedrawCallback(callback) {
        this.onRedrawRequested = callback;
    }

    getPositions() {
        return this.tradePositions;
    }
}