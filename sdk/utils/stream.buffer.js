export default class BufferedProcessor {
    constructor(options) {
        this.buffer = [];
        this.timer = null;
        this.maxBufferSize = options.maxBufferSize || 2000;
        this.baseBatchSize = options.baseBatchSize || 10;
        this.maxBatchSize = options.maxBatchSize || 100;
        this.processIntervalMs = options.processIntervalMs || 50;
        this.highPressureThreshold = options.highPressureThreshold || 0.8;
        this.onHighPressure = options.onHighPressure;
        this.processMessage = options.processMessage;
    }

    add(msg) {
        this.buffer.push(msg);
        if (this.buffer.length > this.maxBufferSize) {
            this.buffer.shift(); // drop oldest
        }
    }

    start() {
        if (this.timer) return;

        this.timer = setInterval(async() => {
            const pressure = this.buffer.length / this.maxBufferSize;

            if (pressure > this.highPressureThreshold && this.onHighPressure) {
                this.onHighPressure(pressure);
            }

            const dynamicBatchSize = Math.ceil(
                this.baseBatchSize + (this.maxBatchSize - this.baseBatchSize) * pressure
            );

            const batch = this.buffer.splice(0, dynamicBatchSize);

            for (const msg of batch) {
                try {
                    await this.processMessage(msg);
                } catch (err) {
                    console.error("❌ BufferedProcessor: Failed to process message", err);
                }
            }
        }, this.processIntervalMs);
    }

    stop() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    getBufferLength() {
        return this.buffer.length;
    }

    clear() {
        this.buffer = [];
    }
}