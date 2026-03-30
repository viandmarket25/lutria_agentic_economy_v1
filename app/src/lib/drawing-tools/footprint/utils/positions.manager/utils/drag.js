export class DragUtils {
    constructor(positionUtils, priceUtils) {
        this.positionUtils = positionUtils;
        this.priceUtils = priceUtils;
        this.isDragging = false;
        this.draggedElement = null;
        this.dragStartY = 0;
        this.dragStartPrice = 0;
        this.handleDragMove = this.handleDragMove.bind(this);
        this.handleDragEnd = this.handleDragEnd.bind(this);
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

    handleDragMove(event) {
        if (!this.isDragging || !this.draggedElement) return;
        
        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        if (!clientY) return;
        
        const deltaY = clientY - this.dragStartY;
        const deltaPrice = this.priceUtils.pixelToPrice(deltaY);
        const newPrice = this.dragStartPrice + deltaPrice;
        
        const type = this.draggedElement.dataset.type;
        const positionId = this.draggedElement.dataset.positionId;
        const position = this.positionUtils.getPosition(positionId);
        
        if (position) {
            if (type === 'sl') {
                position.slPrice = newPrice;
            } else if (type === 'tp') {
                position.tpPrice = newPrice;
            }
            
            position.rrr = Math.abs((position.tpPrice - position.entryPrice) / 
                                  (position.entryPrice - position.slPrice)).toFixed(2);
            
            this.updatePositionElement(this.draggedElement, type, newPrice);
            
            // Update handles and labels
            if (this.draggedElement.classList.contains(`trade-line-${type}`)) {
                const handle = position.elements[`${type}Handle`];
                if (handle) {
                    this.updateHandle(handle, type, position, newPrice);
                }
            }
            
            // Update line if dragging handle
            if (this.draggedElement.classList.contains(`price-handle-${type}`)) {
                const line = position.elements[type];
                if (line) {
                    line.dataset.price = newPrice;
                }
            }
            
            // Update label
            const label = position.elements[`${type}Label`];
            if (label) {
                const newY = this.priceUtils.priceToY(newPrice);
                label.style.top = `${newY - 8}px`;
                this.updateLabel(type, position, newPrice, label);
            }
            
            console.log('Dragging:', type, 'new price:', newPrice.toFixed(2), 'RRR:', position.rrr);
            
            if (this.onPositionUpdate) {
                this.onPositionUpdate();
            }
        }
    }

    updateHandle(handle, type, position, newPrice) {
        let pnl = 0;
        if (type === 'sl') {
            pnl = position.entryPrice - newPrice;
        } else if (type === 'tp') {
            pnl = newPrice - position.entryPrice;
        }
        
        const typeLabel = type.toUpperCase();
        const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
        handle.textContent = `${typeLabel}: ${newPrice.toFixed(1)}${pnlText}`;
        handle.dataset.price = newPrice;
    }

    updateLabel(type, position, price, label) {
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

    updatePositionElement(element, type, newPrice) {
        element.dataset.price = newPrice;
        const newY = this.priceUtils.priceToY(newPrice);
        if (newY !== null && newY !== undefined) {
            element.style.top = `${newY - 1}px`;
        }
    }

    handleDragEnd() {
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

    setUpdateCallback(callback) {
        this.onPositionUpdate = callback;
    }
}