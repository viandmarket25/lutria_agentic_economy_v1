import { COLORS, PANELS, BUTTONS, createStyledElement, formatPrice, formatPnL } from './styles';

export class PositionPanel {
    constructor(container) {
        this.container = container;
        this.panel = null;
        this.elements = {};
    }

    create(position, x, y) {
        this.panel = createStyledElement('div', {
            ...PANELS.position,
            position: 'absolute',
            left: `${x}px`,
            top: `${y}px`,
            minWidth: '200px',
            zIndex: '100',
            pointerEvents: 'auto'
        });

        // Header with position info and close button
        const header = this.createHeader(position);
        this.panel.appendChild(header);

        // Content section with prices
        const content = this.createContent(position);
        this.panel.appendChild(content);

        this.container.appendChild(this.panel);
        return this.panel;
    }

    createHeader(position) {
        const header = createStyledElement('div', PANELS.header);

        // Position identifier
        const title = createStyledElement('div', {}, 
            `Position #${position.entryIndex} ${position.direction.toUpperCase()}`
        );

        // Close button
        const closeBtn = createStyledElement('div', {
            ...BUTTONS.close,
            backgroundColor: COLORS.close
        }, '×');

        closeBtn.addEventListener('mouseenter', () => {
            closeBtn.style.backgroundColor = COLORS.hover.close;
        });

        closeBtn.addEventListener('mouseleave', () => {
            closeBtn.style.backgroundColor = COLORS.close;
        });

        closeBtn.addEventListener('click', () => {
            if (position.onRemove) {
                position.onRemove(position.id);
            }
        });

        header.appendChild(title);
        header.appendChild(closeBtn);
        return header;
    }

    createContent(position) {
        const content = createStyledElement('div', PANELS.content);

        // Entry price info
        const entryInfo = this.createPriceInfo('ENTRY', position.entryPrice, COLORS.entry);
        content.appendChild(entryInfo);

        // Stop loss info with close button
        const slInfo = this.createPriceInfoWithClose('SL', position.slPrice, position.entryPrice, COLORS.sl, position);
        content.appendChild(slInfo);

        // Take profit info with close button
        const tpInfo = this.createPriceInfoWithClose('TP', position.tpPrice, position.entryPrice, COLORS.tp, position);
        content.appendChild(tpInfo);

        // Risk/Reward ratio
        const rrrInfo = createStyledElement('div', {
            fontSize: '11px',
            color: '#ffffff',
            opacity: '0.8',
            marginLeft: '8px'
        }, `RRR: ${position.rrr}`);

        content.appendChild(rrrInfo);

        return content;
    }

    createPriceInfo(label, price, color) {
        const container = createStyledElement('div', {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start'
        });

        const labelEl = createStyledElement('div', {
            fontSize: '10px',
            color: '#ffffff',
            opacity: '0.8'
        }, label);

        const priceEl = createStyledElement('div', {
            fontSize: '12px',
            color,
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: '600'
        }, formatPrice(price));

        container.appendChild(labelEl);
        container.appendChild(priceEl);
        return container;
    }

    createPriceInfoWithClose(label, price, entryPrice, color, position) {
        const container = createStyledElement('div', {
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
        });

        const priceInfo = this.createPriceInfo(label, price, color);
        container.appendChild(priceInfo);

        // Add close button
        const closeBtn = createStyledElement('div', {
            ...BUTTONS.close,
            backgroundColor: color,
            width: '14px',
            height: '14px',
            fontSize: '12px'
        }, '×');

        closeBtn.addEventListener('mouseenter', () => {
            closeBtn.style.backgroundColor = COLORS.hover[label.toLowerCase()];
        });

        closeBtn.addEventListener('mouseleave', () => {
            closeBtn.style.backgroundColor = color;
        });

        closeBtn.addEventListener('click', () => {
            if (position.onCloseAt) {
                position.onCloseAt(price);
            }
        });

        container.appendChild(closeBtn);
        return container;
    }

    update(position) {
        if (!this.panel) return;

        // Update prices
        Object.entries(this.elements).forEach(([key, element]) => {
            if (key.endsWith('Price')) {
                const type = key.replace('Price', '');
                element.textContent = formatPrice(position[`${type}Price`]);
            }
        });

        // Update RRR
        if (this.elements.rrr) {
            this.elements.rrr.textContent = `RRR: ${position.rrr}`;
        }
    }

    remove() {
        if (this.panel && this.panel.parentNode) {
            this.panel.parentNode.removeChild(this.panel);
        }
        this.panel = null;
        this.elements = {};
    }

    setPosition(x, y) {
        if (!this.panel) return;
        this.panel.style.left = `${x}px`;
        this.panel.style.top = `${y}px`;
    }
}