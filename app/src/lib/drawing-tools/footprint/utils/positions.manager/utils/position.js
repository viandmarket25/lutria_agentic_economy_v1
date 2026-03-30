export class PositionUtils {
    constructor() {
        this.tradePositions = [];
    }

    createPosition(entryIndex, time) {
        const positionId = `${entryIndex}-${time}`;
        let position = this.tradePositions.find(p => p.id === positionId);
        
        if (!position) {
            position = {
                id: positionId,
                entryIndex,
                entryPrice: 0,
                slPrice: 0,
                tpPrice: 0,
                time,
                direction: null,
                elements: {},
                rrr: 0
            };
            this.tradePositions.push(position);
        }
        
        return position;
    }

    updatePosition(position, entryPrice, slPrice, tpPrice, direction) {
        position.entryPrice = entryPrice;
        position.slPrice = slPrice;
        position.tpPrice = tpPrice;
        position.direction = direction;
        position.rrr = Math.abs((tpPrice - entryPrice) / (entryPrice - slPrice)).toFixed(2);
        return position;
    }

    removePosition(positionId) {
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

    getPosition(positionId) {
        return this.tradePositions.find(p => p.id === positionId);
    }

    getAllPositions() {
        return this.tradePositions;
    }

    updatePositionElementPositions(timeToX, priceToY) {
        this.tradePositions.forEach(position => {
            const x = timeToX(position.time);
            const yEntry = priceToY(position.entryPrice);
            const ySL = priceToY(position.slPrice);
            const yTP = priceToY(position.tpPrice);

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

            if (position.elements.closeButton) {
                position.elements.closeButton.style.left = `${x + 210}px`;
                position.elements.closeButton.style.top = `${yEntry - 8}px`;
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

    // Expose tradePositions for backward compatibility
    get positions() {
        return this.tradePositions;
    }
}