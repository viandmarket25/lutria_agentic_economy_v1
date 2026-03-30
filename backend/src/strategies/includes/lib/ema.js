const addon = require('./build/Release/ema');

function generateMockData(size) {
    const data = new Float64Array(size);
    for (let i = 0; i < size; i++) {
        data[i] = Math.random() * 1000;
    }
    return data;
}

function calculateEMAJS(data, period) {
    const k = 2 / (period + 1);
    const results = new Float64Array(data.length);
    results[0] = data[0];
    
    for (let i = 1; i < data.length; i++) {
        results[i] = (data[i] * k) + (results[i-1] * (1 - k));
    }
    return results;
}

// Benchmark
const DATA_SIZE = 100000000;
const PERIOD = 14;
const data = generateMockData(DATA_SIZE);

console.log('Starting benchmark with Float64Array...');
console.log('Data type:', data.constructor.name);

// JavaScript EMA
console.time('JavaScript EMA');
const jsResults = calculateEMAJS(data, PERIOD);
console.timeEnd('JavaScript EMA');

// C EMA
console.time('C EMA');
const cResults = addon.calculateEMA(data, PERIOD);
console.timeEnd('C EMA');

// Verify results match
const diff = Array.from(jsResults).slice(0, 5).map((v, i) => Math.abs(v - cResults[i]));
console.log('First 5 values difference:', diff);