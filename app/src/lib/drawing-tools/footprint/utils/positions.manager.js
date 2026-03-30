export class TradePositionManager {
    constructor(container, chart, candlestickSeries, theme = 'dark') {
        this.container = container;
        this.chart = chart;
        this.candlestickSeries = candlestickSeries;
        this.theme = theme;
        // Interactive trade positions
        this.tradePositions = [];
        this.draggedElement = null;
        this.isDragging = false;
        this.dragStartY = 0;
        this.dragStartPrice = 0;
        this.positionContainer = null;
        this.renderRequested = false;
        this.ohlcv = []; // Initialize as empty array
        this.createPositionContainer();
        // this.bindEvents();
        this.render = null;
    }

    setRender( render ){
        this.render = render;
        //console.log()
        console.log('render', this.render )
    }
    timeToX(time) {
        const logical = this.chart.timeScale().timeToCoordinate(time);
        return logical;
    }

    priceToY(price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    };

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
            // Update existing position
            position.entryPrice = entryPrice;
            position.slPrice = slPrice;
            position.tpPrice = tpPrice;
            position.rrr = rrr;
        }
        // Create or update draggable horizontal lines with price handles
        this.createDraggableLineWithHandle('entry', position, x, yEntry, entryPrice, '#4CAF50', false);
        this.createDraggableLineWithHandle('sl', position, x, ySL, slPrice, '#F44336', true);
        this.createDraggableLineWithHandle('tp', position, x, yTP, tpPrice, '#2196F3', true);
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
            line.style.height = '2px';
            line.style.backgroundColor = color;
            line.style.cursor = isDraggable ? 'ns-resize' : 'default';
            line.style.pointerEvents = isDraggable ? 'auto' : 'none';
            line.style.zIndex = '15';
            line.style.userSelect = 'none';
            line.style.transition = 'background-color 0.2s, height 0.2s';

            // Add hover effect for draggable lines
            if (isDraggable) {
                line.addEventListener('mouseenter', () => {
                    line.style.height = '4px';
                    line.style.backgroundColor = this.lightenColor(color, 20);
                });

                line.addEventListener('mouseleave', () => {
                    line.style.height = '2px';
                    line.style.backgroundColor = color;
                });

                // Add drag event listeners
                this.addDragListeners(line, type, position);
            }
            // Store position data
            line.dataset.type = type;
            line.dataset.positionId = position.id;
            line.dataset.price = price;

            this.positionContainer.appendChild(line);
            position.elements[type] = line;
            // Create price handle
            this.createPriceHandle(type, position, x, y, price, color, isDraggable);   
            // Create line label for SL and TP
            if (type === 'sl' || type === 'tp') {
                this.createLineLabel(type, position, x, y, price, color);
            }
        } else {
            // Update existing line
            line.style.top = `${y - 1}px`;
            line.dataset.price = price;
            
            // Update price handle
            const handle = position.elements[`${type}Handle`];
            if (handle) {
                handle.style.top = `${y - 10}px`;
                handle.textContent = price.toFixed(2);
            }    
            // Update line label
            const label = position.elements[`${type}Label`];
            if (label) {
                label.style.top = `${y - 8}px`;
                this.updateLineLabelText(type, position, price, label);
            }
        }
    }
    createPriceHandle(type, position, x, y, price, color, isDraggable = true) {
        const handle = document.createElement('div');
        handle.className = `price-handle-${type}`;
        handle.style.position = 'absolute';
        handle.style.left = `${x + 50}px`;
        handle.style.top = `${y - 10}px`;
        handle.style.width = '50px';
        handle.style.height = '16px';
        handle.style.backgroundColor = color;
        //handle.style.border = '1px solid rgba(0,0,0,0.2)';
        handle.style.borderRadius = '3px';
        handle.style.color = '#fff';
        handle.style.fontSize = '8px';
        handle.style.fontFamily = 'monospace';
        handle.style.display = 'flex';
        handle.style.alignItems = 'center';
        handle.style.justifyContent = 'center';
        handle.style.cursor = isDraggable ? 'ns-resize' : 'default';
        handle.style.pointerEvents = isDraggable ? 'auto' : 'none';
        handle.style.zIndex = '50';
        handle.style.userSelect = 'none';
        
        // Calculate PnL for SL and TP
        let pnl = 0;
        if (type === 'sl') {
            pnl = position.entryPrice - price; // Loss if SL is below entry
        } else if (type === 'tp') {
            pnl = price - position.entryPrice; // Profit if TP is above entry
        }
        
        // Show type label and price with PnL
        const typeLabel = type.toUpperCase();
        const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
        handle.textContent = `${typeLabel}: ${price.toFixed(1)}${pnlText}`;

        // Store position data
        handle.dataset.type = type;
        handle.dataset.positionId = position.id;
        handle.dataset.price = price;

        // Add drag event listeners to handle
        if (isDraggable) {
            this.addDragListeners(handle, type, position);
        }

        this.positionContainer.appendChild(handle);
        position.elements[`${type}Handle`] = handle;

        // Create close button for the position (only once per position)
        if (type === 'entry' && !position.elements.closeButton) {
            this.createCloseButton(position, x, y);
        }
    }

    createCloseButton(position, x, y) {
        const closeBtn = document.createElement('div');
        closeBtn.className = 'position-close-btn';
        closeBtn.innerHTML = '×';
        closeBtn.style.position = 'absolute';
        closeBtn.style.left = `${x + 110}px`;
        closeBtn.style.top = `${y - 8}px`;
        closeBtn.style.width = '16px';
        closeBtn.style.height = '16px';
        closeBtn.style.backgroundColor = '#ff4444';
        closeBtn.style.border = '1px solid rgba(0,0,0,0.2)';
        closeBtn.style.borderRadius = '3px';
        closeBtn.style.color = '#fff';
        closeBtn.style.fontSize = '10px';
        closeBtn.style.fontFamily = 'monospace';
        closeBtn.style.display = 'flex';
        closeBtn.style.alignItems = 'center';
        closeBtn.style.justifyContent = 'center';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.pointerEvents = 'auto';
        closeBtn.style.zIndex = '60';
        closeBtn.style.userSelect = 'none';
        closeBtn.style.fontWeight = 'bold';

        closeBtn.addEventListener('click', () => {
            this.removeTradePosition(position.id);
        });

        this.positionContainer.appendChild(closeBtn);
        position.elements.closeButton = closeBtn;
    }

    createLineLabel(type, position, x, y, price, color) {
        const label = document.createElement('div');
        label.className = `line-label-${type}`;
        label.style.position = 'absolute';
        label.style.left = `${x + 10}px`;
        label.style.top = `${y - 8}px`;
        label.style.backgroundColor = color;
        label.style.border = '1px solid rgba(0,0,0,0.2)';
        label.style.borderRadius = '3px';
        label.style.color = '#fff';
        label.style.fontSize = '8px';
        label.style.fontFamily = 'monospace';
        label.style.padding = '2px 4px';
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
            pnl = position.entryPrice - price; // Loss if SL is below entry
            labelText = `SL: ${price.toFixed(1)} (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})`;
        } else if (type === 'tp') {
            pnl = price - position.entryPrice; // Profit if TP is above entry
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
        console.log('Starting drag:', type, 'at price:', element.dataset.price);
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

    handleDragMove = (event) => {
        if (!this.isDragging || !this.draggedElement) return;

        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        if (!clientY) return;

        const deltaY = clientY - this.dragStartY;
        const deltaPrice = this.pixelToPrice(deltaY);
        const newPrice = this.dragStartPrice + deltaPrice;

        // Update the element
        const type = this.draggedElement.dataset.type;
        const positionId = this.draggedElement.dataset.positionId;
        const position = this.tradePositions.find(p => p.id === positionId);

        if (position) {
            if (type === 'sl') {
                position.slPrice = newPrice;
            } else if (type === 'tp') {
                position.tpPrice = newPrice;
            }

            // Update RRR
            position.rrr = Math.abs((position.tpPrice - position.entryPrice) / (position.entryPrice - position.slPrice)).toFixed(2);

            // Update the dragged element
            this.updatePositionElement(this.draggedElement, type, newPrice);
            
            // Update the corresponding handle if we're dragging a line
            if (this.draggedElement.classList.contains(`trade-line-${type}`)) {
                const handle = position.elements[`${type}Handle`];
                if (handle) {
                    // Calculate PnL for the new price
                    let pnl = 0;
                    if (type === 'sl') {
                        pnl = position.entryPrice - newPrice; // Loss if SL is below entry
                    } else if (type === 'tp') {
                        pnl = newPrice - position.entryPrice; // Profit if TP is above entry
                    }
                    
                    // Update handle text with price and PnL
                    const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
                    const typeLabel = type.toUpperCase();
                    handle.textContent = `${typeLabel}: ${newPrice.toFixed(1)}${pnlText}`;
                    handle.dataset.price = newPrice;
                }
            }
            
            // Update the corresponding line if we're dragging a handle
            if (this.draggedElement.classList.contains(`price-handle-${type}`)) {
                const line = position.elements[type];
                if (line) {
                    line.dataset.price = newPrice;
                }
            }

            // Update line label if it exists
            const label = position.elements[`${type}Label`];
            if (label) {
                label.style.top = `${this.priceToY(newPrice) - 8}px`;
                this.updateLineLabelText(type, position, newPrice, label);
            }

            console.log('Dragging:', type, 'new price:', newPrice.toFixed(2), 'RRR:', position.rrr);

            // Trigger canvas redraw
            this.redrawPositions();
        }
    }

    handleDragEnd = () => {
        if (this.draggedElement) {
            console.log('Drag ended for:', this.draggedElement.dataset.type);
            this.draggedElement.style.opacity = '1';
        }

        this.isDragging = false;
        this.draggedElement = null;

        document.removeEventListener('mousemove', this.handleDragMove);
        document.removeEventListener('mouseup', this.handleDragEnd);
        document.removeEventListener('touchmove', this.handleDragMove);
        document.removeEventListener('touchend', this.handleDragEnd);
    }

    updatePositionElement(element, type, newPrice) {
        element.dataset.price = newPrice;
        const newY = this.priceToY(newPrice);
        if (newY !== null && newY !== undefined) {
            element.style.top = `${newY - 1}px`;
        }
    }

    pixelToPrice(pixelDelta) {
        // Convert pixel movement to price change using existing coordinate methods
        if (!this.ohlcv || this.ohlcv.length === 0) return 0;
        
        const currentPrice = this.ohlcv[this.ohlcv.length - 1].close;
        const y1 = this.priceToY(currentPrice);
        
        if (y1 === null || y1 === undefined) return 0;
        
        // Calculate what price would be at y1 + pixelDelta
        const testPrice = currentPrice + 1; // 1 point increment
        const y2 = this.priceToY(testPrice);
        
        if (y2 === null || y2 === undefined) return 0;
        
        // Calculate price per pixel
        const pricePerPixel = 1 / Math.abs(y2 - y1);
        
        // Return the price change (negative because Y increases downward)
        return -pixelDelta * pricePerPixel;
    }

    redrawPositions() {
        // Trigger a re-render to update the canvas drawing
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
            // Remove HTML elements
            Object.values(position.elements).forEach(element => {
                if (element && element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            });
            // Remove from array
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

            // Update line positions
            if (position.elements.entry) {
                position.elements.entry.style.top = `${yEntry - 1}px`;
            }
            if (position.elements.sl) {
                position.elements.sl.style.top = `${ySL - 1}px`;
            }
            if (position.elements.tp) {
                position.elements.tp.style.top = `${yTP - 1}px`;
            }

            // Update handle positions
            if (position.elements.entryHandle) {
                position.elements.entryHandle.style.left = `${x + 150}px`;
                position.elements.entryHandle.style.top = `${yEntry - 10}px`;
            }
            if (position.elements.slHandle) {
                position.elements.slHandle.style.left = `${x + 150}px`;
                position.elements.slHandle.style.top = `${ySL - 10}px`;
            }
            if (position.elements.tpHandle) {
                position.elements.tpHandle.style.left = `${x + 150}px`;
                position.elements.tpHandle.style.top = `${yTP - 10}px`;
            }

            // Update close button position
            if (position.elements.closeButton) {
                position.elements.closeButton.style.left = `${x + 210}px`;
                position.elements.closeButton.style.top = `${yEntry - 8}px`;
            }

            // Update line label positions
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

    // Method to set callback for redraw requests
    setRedrawCallback(callback) {
        this.onRedrawRequested = callback;
    }

    // Method to get all positions (useful for the main chart class)
    getPositions() {
        return this.tradePositions;
    }

} 