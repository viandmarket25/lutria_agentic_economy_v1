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
        
        this.createPositionContainer();
        this.bindEvents();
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

    timeToX(time) {
        return this.chart.timeScale().timeToCoordinate(time);
    }

    priceToY(price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    }

    drawRRRBoxWithPanels(ctx, entryIndex, entryPrice, slPrice, tpPrice, time, direction = 'long') {
        const drawPanel = (ctx, x, y, text, bgColor, textColor, w, h, r) => {
            ctx.beginPath();
            ctx.fillStyle = bgColor;
            ctx.strokeStyle = 'rgba(0,0,0,0.2)';
            ctx.roundRect(x, y - h / 2, w, h, r);
            ctx.fill();
            ctx.stroke();
    
            ctx.fillStyle = textColor;
            ctx.textAlign = 'center';
            ctx.fillText(text, x + w / 2, y);
        }
        
        const x = this.timeToX(time);
        const yEntry = this.priceToY(entryPrice);
        const ySL = this.priceToY(slPrice);
        const yTP = this.priceToY(tpPrice);

        if ([x, yEntry, ySL, yTP].some(v => v === null || v === undefined)) return;

        const width = 40;
        const panelW = 52;
        const panelH = 18;
        const radius = 6;
        const textColor = '#fff';

        const profitColor = direction === 'long' ? 'rgba(0, 200, 0, 0.12)' : 'rgba(200, 0, 0, 0.12)';
        const lossColor = direction === 'long' ? 'rgba(200, 0, 0, 0.12)' : 'rgba(0, 200, 0, 0.12)';
        const rrr = Math.abs((tpPrice - entryPrice) / (entryPrice - slPrice)).toFixed(2);

        const yTop = Math.min(ySL, yTP);
        const yBottom = Math.max(ySL, yTP);

        ctx.save();
        ctx.lineWidth = 1;
        ctx.font = "10px monospace";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Draw profit/loss zones
        ctx.fillStyle = ((direction === 'long' && tpPrice > entryPrice) || (direction === 'short' && tpPrice < entryPrice)) ? profitColor : lossColor;
        ctx.fillRect(x, yTP, width, yEntry - yTP);

        ctx.fillStyle = ((direction === 'long' && slPrice < entryPrice) || (direction === 'short' && slPrice > entryPrice)) ? lossColor : profitColor;
        ctx.fillRect(x, yEntry, width, ySL - yEntry);

        // Horizontal lines
        ctx.strokeStyle = '#999';
        [yEntry, ySL, yTP].forEach(y => {
            ctx.beginPath();
            ctx.moveTo(x - 10, y);
            ctx.lineTo(ctx.canvas.width, y);
            ctx.stroke();
        });

        // Price panels for SL & TP
        drawPanel(ctx, x + width + 4, ySL, `SL: ${slPrice.toFixed(2)}`, '#1f1f1f', textColor, panelW, panelH, radius);
        drawPanel(ctx, x + width + 4, yTP, `TP: ${tpPrice.toFixed(2)}`, '#1f1f1f', textColor, panelW, panelH, radius);

        // Labels
        ctx.fillStyle = textColor;
        ctx.fillText('Entry', x + width / 2, yEntry);

        ctx.restore();

        // Create interactive elements for dragging
        this.createInteractiveElements(entryIndex, entryPrice, slPrice, tpPrice, time, direction, x, yEntry, ySL, yTP, rrr);
    }

    createInteractiveElements(entryIndex, entryPrice, slPrice, tpPrice, time, direction, x, yEntry, ySL, yTP, rrr) {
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
        handle.style.border = '1px solid rgba(0,0,0,0.2)';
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
                    handle.textContent = newPrice.toFixed(2);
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

            console.log('Dragging:', type, 'new price:', newPrice.toFixed(2), 'RRR:', position.rrr);

            // Trigger canvas redraw
            this.redrawPositions();
        }
    }
    xhandleDragMove = (event) => {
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
        // This method needs to be implemented based on your chart's price scale
        // For now, returning a simple calculation
        return -pixelDelta * 0.1; // Adjust this multiplier based on your chart's scale
    }

    mmpixelToPrice(pixelDelta) {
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
        // This method should trigger a re-render of the parent chart
        // You can emit an event or call a callback
        // if (this.onRedrawRequested) {
        //     this.onRedrawRequested();
        // }
        // requestAnimationFrame(() => {
        //     this.renderRequested = false;
        //     this.render();
        // });

        // if (this.onRedrawRequested) {
        //     requestAnimationFrame(() => {
        //         this.onRedrawRequested = false;
        //         this.onRedrawRequested();
        //     });
        // }

        if (!this.renderRequested) {
            this.renderRequested = true;
            requestAnimationFrame(() => {
                this.renderRequested = false;
                this.onRedrawRequested();
            });
        }
    }

    // redrawPositions() {
    //     // Trigger a re-render to update the canvas drawing
    //     if (!this.renderRequested) {
    //         this.renderRequested = true;
    //         requestAnimationFrame(() => {
    //             this.renderRequested = false;
    //             this.render();
    //         });
    //     }
    // }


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

            // Update close button position
            if (position.elements.closeButton) {
                position.elements.closeButton.style.left = `${x + 110}px`;
                position.elements.closeButton.style.top = `${yEntry - 8}px`;
            }
        });
    }

    bindEvents() {
        // Add any additional event bindings here if needed
    }

    destroy() {
        // Clean up interactive elements
        this.tradePositions.forEach(position => {
            Object.values(position.elements).forEach(element => {
                if (element && element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            });
        });
        
        if (this.positionContainer && this.positionContainer.parentNode) {
            this.positionContainer.parentNode.removeChild(this.positionContainer);
        }

        // Remove event listeners
        document.removeEventListener('mousemove', this.handleDragMove);
        document.removeEventListener('mouseup', this.handleDragEnd);
        document.removeEventListener('touchmove', this.handleDragMove);
        document.removeEventListener('touchend', this.handleDragEnd);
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