export class ElementUtils {
    constructor(container, theme = 'dark') {
        this.container = container;
        this.theme = theme;
        this.positionContainer = null;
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

    createDraggableLineWithHandle(type, position, x, y, price, color, isDraggable, addDragListeners) {
        let line = position.elements[type];
        if (!line) {
            line = this.createLine(type, y, color, isDraggable);
            line.dataset.type = type;
            line.dataset.positionId = position.id;
            line.dataset.price = price;

            if (isDraggable) {
                line.addEventListener('mouseenter', () => {
                    line.style.height = '4px';
                    line.style.backgroundColor = this.lightenColor(color, 20);
                });

                line.addEventListener('mouseleave', () => {
                    line.style.height = '2px';
                    line.style.backgroundColor = color;
                });

                addDragListeners(line, type, position);
            }

            this.positionContainer.appendChild(line);
            position.elements[type] = line;

            this.createPriceHandle(type, position, x, y, price, color, isDraggable, addDragListeners);
            
            if (type === 'sl' || type === 'tp') {
                this.createLineLabel(type, position, x, y, price, color);
            }
        } else {
            this.updateElementPosition(line, y, price);
            this.updatePriceHandle(position.elements[`${type}Handle`], y, price, type, position);
            this.updateLineLabel(position.elements[`${type}Label`], y, price, type, position);
        }
    }

    createLine(type, y, color, isDraggable) {
        const line = document.createElement('div');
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
        return line;
    }

    createPriceHandle(type, position, x, y, price, color, isDraggable, addDragListeners) {
        const handle = document.createElement('div');
        handle.className = `price-handle-${type}`;
        handle.style.position = 'absolute';
        handle.style.left = `${x + 50}px`;
        handle.style.top = `${y - 10}px`;
        handle.style.width = '50px';
        handle.style.height = '16px';
        handle.style.backgroundColor = color;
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

        handle.dataset.type = type;
        handle.dataset.positionId = position.id;
        handle.dataset.price = price;

        this.updateHandleText(handle, type, position, price);

        if (isDraggable) {
            addDragListeners(handle, type, position);
        }

        this.positionContainer.appendChild(handle);
        position.elements[`${type}Handle`] = handle;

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
            if (position.onRemove) {
                position.onRemove(position.id);
            }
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

        this.updateLineLabelText(label, type, position, price);

        this.positionContainer.appendChild(label);
        position.elements[`${type}Label`] = label;
    }

    updateElementPosition(element, y, price) {
        element.style.top = `${y - 1}px`;
        element.dataset.price = price;
    }

    updatePriceHandle(handle, y, price, type, position) {
        if (handle) {
            handle.style.top = `${y - 10}px`;
            handle.dataset.price = price;
            this.updateHandleText(handle, type, position, price);
        }
    }

    updateLineLabel(label, y, price, type, position) {
        if (label) {
            label.style.top = `${y - 8}px`;
            this.updateLineLabelText(label, type, position, price);
        }
    }

    updateHandleText(handle, type, position, price) {
        let pnl = 0;
        if (type === 'sl') {
            pnl = position.entryPrice - price;
        } else if (type === 'tp') {
            pnl = price - position.entryPrice;
        }
        
        const typeLabel = type.toUpperCase();
        const pnlText = pnl !== 0 ? ` (${pnl > 0 ? '+' : ''}${pnl.toFixed(1)})` : '';
        handle.textContent = `${typeLabel}: ${price.toFixed(1)}${pnlText}`;
    }

    updateLineLabelText(label, type, position, price) {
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
}