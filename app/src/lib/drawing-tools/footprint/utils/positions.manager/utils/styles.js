export const COLORS = {
    entry: '#4CAF50',
    sl: '#F44336',
    tp: '#2196F3',
    close: '#ff4444',
    hover: {
        entry: '#66BB6A',
        sl: '#EF5350',
        tp: '#42A5F5',
        close: '#ff6666'
    }
};

export const PANELS = {
    position: {
        background: 'rgba(30, 34, 45, 0.95)',
        border: '1px solid rgba(100, 100, 100, 0.25)',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
        padding: '8px',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
    },
    header: {
        fontSize: '11px',
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: '4px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    content: {
        display: 'flex',
        gap: '8px',
        alignItems: 'center'
    }
};

export const LINES = {
    common: {
        height: '2px',
        transition: 'height 0.2s, background-color 0.2s',
        pointerEvents: 'auto'
    },
    hover: {
        height: '4px'
    }
};

export const HANDLES = {
    common: {
        height: '16px',
        padding: '0 8px',
        borderRadius: '3px',
        fontSize: '11px',
        fontWeight: '500',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'ns-resize',
        userSelect: 'none',
        transition: 'background-color 0.2s'
    },
    label: {
        fontSize: '10px',
        opacity: 0.8,
        marginRight: '4px'
    },
    value: {
        fontFamily: 'JetBrains Mono, monospace',
        fontWeight: '600'
    },
    pnl: {
        fontSize: '10px',
        marginLeft: '4px',
        opacity: 0.8
    }
};

export const BUTTONS = {
    common: {
        padding: '4px 8px',
        borderRadius: '3px',
        fontSize: '11px',
        fontWeight: '500',
        color: '#ffffff',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        transition: 'background-color 0.2s',
        userSelect: 'none'
    },
    close: {
        width: '16px',
        height: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '14px',
        fontWeight: 'bold',
        borderRadius: '3px',
        cursor: 'pointer',
        transition: 'background-color 0.2s'
    }
};

export function applyStyles(element, styles) {
    Object.assign(element.style, styles);
}

export function createStyledElement(tag, styles, innerHTML = '') {
    const element = document.createElement(tag);
    applyStyles(element, styles);
    if (innerHTML) element.innerHTML = innerHTML;
    return element;
}

export function formatPrice(price, minimumFractionDigits = 1) {
    return price.toFixed(minimumFractionDigits);
}

export function formatPnL(pnl) {
    const sign = pnl > 0 ? '+' : '';
    return `${sign}${pnl.toFixed(1)}`;
}

export function getDirectionColor(direction) {
    return direction === 'long' ? COLORS.entry : COLORS.sl;
}

export function calculatePnL(entryPrice, currentPrice, direction) {
    return direction === 'long' 
        ? currentPrice - entryPrice 
        : entryPrice - currentPrice;
}