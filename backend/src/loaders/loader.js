import chalk from 'chalk';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';
import PQueue from 'p-queue';
import JSONStream from 'JSONStream';
import SymbolController from '../store/controllers/controllers.symbol.js';
import OhlcvController from '../store/controllers/controllers.ohlcv.js';

// Create data directory if it doesn't exist
const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'ohlcv_data');
const CHECKPOINT_DIR = path.join(DATA_DIR, 'checkpoints');
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(CHECKPOINT_DIR)) {
    fs.mkdirSync(CHECKPOINT_DIR, { recursive: true });
}

class CryptoOhlcvLoader {
    constructor(options = {}) {
        this.baseUrl = 'https://data-api.binance.vision'; // https://api.binance.com  Binance API
        this.baseTimeframe = '1m';
        this.targetTimeframes = ['1m', '5m', '15m', '30m', '1h', '4h', '1d'];
        this.symbols = ["BTCUSDT"] // options.symbols ||  // [ "ADAUSDT", "SOLUSDT" ]; // "PAXGUSDT" "BTCUSDT", "ETHUSDT", "ADAUSDT",
        this.startDate = options.startDate || new Date('2021-01-01');
        this.endDate = options.endDate || new Date();
        this.forceReload = options.forceReload || false;
        this.updateMode = options.updateMode || false; // New: Update mode flag
        this.chunkSize = 1000;
        this.jsonOutputPath = options.jsonOutputPath || DATA_DIR;
        this.checkpointInterval = options.checkpointInterval || 60000; // Save checkpoint every 60 seconds
        this.lastCheckpointTime = Date.now();

        // API rate limiting configuration
        this.apiRateLimit = 700; // 1000 requests per minute
        this.requestsPerMinute = this.apiRateLimit * 0.8; // Stay under the limit
        this.concurrency = 5; // Reduced concurrency to prevent timeouts

        // Create request queue with rate limiting
        this.queue = new PQueue({
            concurrency: this.concurrency,
            intervalCap: Math.floor(this.requestsPerMinute / 60),
            interval: 1200,
        });
    }

    async initialize() {
        console.log(chalk.blue('Initializing OHLCV Loader with Binance...'));
        const maxRetries = 5;
        const initialDelay = 1000; // Start with 1 second delay

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const res = await axios.get(`${this.baseUrl}/api/v3/time`);
                console.log(chalk.green('✓ Connected to Binance API'));
                console.log(chalk.gray(`Server time: ${new Date(res.data.serverTime)}`));
                return;
            } catch (err) {
                if (err.code === 'ENOTFOUND' && attempt < maxRetries) {
                    const delay = initialDelay * Math.pow(2, attempt - 1); // Exponential backoff
                    console.log(chalk.yellow(`DNS resolution failed (attempt ${attempt}/${maxRetries}). Retrying in ${delay}ms...`));
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    console.error(chalk.red(`Connection failed after ${maxRetries} attempts: ${err.message}`));
                    if (err.code === 'ENOTFOUND') {
                        console.error(chalk.red('Troubleshooting steps:'));
                        console.error(chalk.red('1. Verify internet connection'));
                        console.error(chalk.red('2. Check DNS settings (try using 8.8.8.8 or 1.1.1.1)'));
                        console.error(chalk.red('3. Ensure api.binance.com is not blocked by firewall/antivirus'));
                        console.error(chalk.red('4. Try running: nslookup api.binance.com to verify DNS resolution'));
                    }
                    throw err;
                }
            }
        }
    }

    async fetchOHLCV(symbol, interval, startTime, endTime, limit = 1000, retryCount = 0) {
        return this.queue.add(async() => {
            try {
                const params = {
                    symbol,
                    interval,
                    limit,
                    startTime,
                    endTime
                };

                // Add timeout and enhanced error handling
                const response = await axios.get(`${this.baseUrl}/api/v3/klines`, {
                    params,
                    timeout: 30000, // 30 second timeout
                });
                const data = response.data;

                if (data.length === 0) {
                    return [];
                }

                return data.map(candle => ({
                    time: candle[0],
                    open: parseFloat(candle[1]),
                    high: parseFloat(candle[2]),
                    low: parseFloat(candle[3]),
                    close: parseFloat(candle[4]),
                    volume: parseFloat(candle[5])
                }));
            } catch (err) {
                console.error(chalk.red(`Fetch error for ${symbol} ${interval}: ${err.message}`));
                // Retry logic for specific error codes
                // Handle HTTP errors and network timeouts
                const maxRetries = 5; // Increased retries for better resilience
                if (retryCount < maxRetries && ([429, 500, 502, 503].includes(err.response ?.status) || err.code === 'ETIMEDOUT')) {
                    console.log(chalk.yellow(`Retrying ${symbol} ${interval}...`));
                    const delay = Math.min(2 ** retryCount * 1000, 10000); // Exponential backoff up to 10s
                    console.log(chalk.yellow(`Retrying ${symbol} ${interval} (attempt ${retryCount + 1}/${maxRetries})...`));
                    await new Promise(resolve => setTimeout(resolve, delay));
                    return this.fetchOHLCV(symbol, interval, startTime, endTime, limit, retryCount + 1);
                }
                throw err;
            }
        });
    }

    // Save data to JSON file with chunking (500,000 records per file)
    async saveToJsonFile(symbol, timeframe, data, chunkIndex = null) {
        const dirPath = path.join(this.jsonOutputPath, symbol);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }

        const CHUNK_SIZE = 500000;
        let filePaths = [];



        // Single chunk or no chunking needed
        if (chunkIndex !== null) {
            const filePath = path.join(dirPath, `${timeframe}_chunk${chunkIndex}.json`);
            await this.safeWriteFile(filePath, JSON.stringify(data, null, 2));
            filePaths.push(filePath);
        }
        // Split into multiple chunks
        else if (data.length > CHUNK_SIZE) {
            // First save all chunks to temporary files
            const chunkTempPaths = [];
            const chunksToSave = [];

            for (let i = 0; i < data.length; i += CHUNK_SIZE) {
                const chunk = data.slice(i, i + CHUNK_SIZE);
                const chunkIndex = Math.floor(i / CHUNK_SIZE);
                chunksToSave.push({ index: chunkIndex, data: chunk });
            }

            // Save metadata first (using safe write)
            const metadata = {
                chunkSize: CHUNK_SIZE,
                chunkCount: chunksToSave.length,
                totalRecords: data.length,
                timestamp: Date.now()
            };
            const metadataPath = path.join(dirPath, `${timeframe}_metadata.json`);

            try {
                // Save metadata first
                await this.safeWriteFile(metadataPath, JSON.stringify(metadata, null, 2));

                // Then save each chunk
                for (const { index, data: chunk }
                    of chunksToSave) {
                    const filePath = path.join(dirPath, `${timeframe}_chunk${index}.json`);
                    await this.safeWriteFile(filePath, JSON.stringify(chunk, null, 2));
                    filePaths.push(filePath);
                    console.log(chalk.cyan(`Saved ${timeframe} chunk ${index} (${chunk.length} records)`));
                }
            } catch (error) {
                console.error(chalk.red(`Error saving chunked data: ${error.message}`));
                // If error occurs, try to clean up any partial files created
                for (const filePath of filePaths) {
                    if (fs.existsSync(filePath)) {
                        try {
                            await promisify(fs.unlink)(filePath);
                        } catch (cleanupError) {
                            console.error(chalk.red(`Failed to clean up partial file ${filePath}: ${cleanupError.message}`));
                        }
                    }
                }
                // Also remove metadata if it was created
                if (fs.existsSync(metadataPath)) {
                    try {
                        await promisify(fs.unlink)(metadataPath);
                    } catch (cleanupError) {
                        console.error(chalk.red(`Failed to clean up metadata file: ${cleanupError.message}`));
                    }
                }
                throw error;
            }
        }
        // Standard single file
        else {
            const filePath = path.join(dirPath, `${timeframe}.json`);
            await this.safeWriteFile(filePath, JSON.stringify(data, null, 2));
            filePaths.push(filePath);
        }

        return filePaths;
    }

    // Save checkpoint with current progress
    async saveCheckpoint(symbol, currentDate, allCandles) {
        const now = Date.now();
        // Only save checkpoint if enough time has passed or if we have enough new data
        if (now - this.lastCheckpointTime < this.checkpointInterval && allCandles.length % 10000 !== 0) {
            return;
        }

        this.lastCheckpointTime = now;
        const checkpoint = {
            symbol,
            lastProcessedDate: currentDate.toISOString(),
            candleCount: allCandles.length,
            timestamp: now
        };

        const checkpointDir = path.join(CHECKPOINT_DIR, symbol);
        if (!fs.existsSync(checkpointDir)) {
            fs.mkdirSync(checkpointDir, { recursive: true });
        }

        const checkpointPath = path.join(checkpointDir, 'checkpoint.json');
        await promisify(fs.writeFile)(checkpointPath, JSON.stringify(checkpoint, null, 2));
        console.log(chalk.cyan(`Checkpoint saved for ${symbol}: ${currentDate.toISOString()} (${allCandles.length} candles)`));
    }

    // Load checkpoint for a symbol
    async loadCheckpoint(symbol) {
        const checkpointPath = path.join(CHECKPOINT_DIR, symbol, 'checkpoint.json');
        if (!fs.existsSync(checkpointPath)) {
            return null;
        }

        try {
            const data = await promisify(fs.readFile)(checkpointPath, 'utf8');
            const checkpoint = JSON.parse(data);
            console.log(chalk.green(`Loaded checkpoint for ${symbol}: ${checkpoint.lastProcessedDate}`));
            return checkpoint;
        } catch (err) {
            console.error(chalk.red(`Failed to load checkpoint for ${symbol}: ${err.message}`));
            return null;
        }
    }

    // Cleanup checkpoint and partial data after successful completion
    async cleanupCheckpoint(symbol) {
        // Ensure the symbol directory exists
        const symbolDir = path.join(CHECKPOINT_DIR, symbol);
        if (!fs.existsSync(symbolDir)) {
            return; // No checkpoint directory to clean up
        }

        const checkpointPath = path.join(CHECKPOINT_DIR, symbol, 'checkpoint.json');
        if (fs.existsSync(checkpointPath)) {
            try {
                await promisify(fs.unlink)(checkpointPath);
                console.log(chalk.gray(`Cleaned up checkpoint for ${symbol}`));
            } catch (err) {
                console.error(chalk.red(`Failed to cleanup checkpoint for ${symbol}: ${err.message}`));
            }
        }

        // Delete partial data files and chunked files if complete
        const dataSymbolDir = path.join(this.jsonOutputPath, symbol);
        if (fs.existsSync(dataSymbolDir)) {
            // Delete partial data files for all timeframes
            const partialFiles = fs.readdirSync(dataSymbolDir).filter(f => f.endsWith('_partial.json'));
            for (const partialFile of partialFiles) {
                const partialFilePath = path.join(dataSymbolDir, partialFile);
                try {
                    await promisify(fs.unlink)(partialFilePath);
                    console.log(chalk.gray(`Removed partial data file: ${partialFile}`));
                } catch (err) {
                    console.error(chalk.red(`Failed to remove partial file ${partialFile}: ${err.message}`));
                }
            }

            // Delete any temporary chunk files if we have a complete dataset
            for (const timeframe of[this.baseTimeframe, ...this.targetTimeframes]) {
                const singleFilePath = path.join(dataSymbolDir, `${timeframe}.json`);
                const metadataFilePath = path.join(dataSymbolDir, `${timeframe}_metadata.json`);

                if (fs.existsSync(singleFilePath) || fs.existsSync(metadataFilePath)) {
                    const chunkFiles = fs.readdirSync(dataSymbolDir).filter(f =>
                        f.startsWith(`${timeframe}_chunk`) && f.endsWith('.json')
                    );

                    for (const chunkFile of chunkFiles) {
                        const chunkFilePath = path.join(dataSymbolDir, chunkFile);
                        try {
                            await promisify(fs.unlink)(chunkFilePath);
                            console.log(chalk.gray(`Removed temporary chunk file: ${chunkFile}`));
                        } catch (err) {
                            console.error(chalk.red(`Failed to remove chunk file ${chunkFile}: ${err.message}`));
                        }
                    }
                }
            }
        }

        // Partial files are already cleaned up in the section above
    }

    // Load data from JSON file(s) with chunked file support
    async loadFromJsonFile(symbol, timeframe) {
        const dirPath = path.join(this.jsonOutputPath, symbol);
        const metadataPath = path.join(dirPath, `${timeframe}_metadata.json`);
        const partialMetadataPath = path.join(dirPath, `${timeframe}_partial_metadata.json`);
        const singleFilePath = path.join(dirPath, `${timeframe}.json`);
        const partialFilePath = path.join(dirPath, `${timeframe}_partial.json`);

        // Helper function to safely parse metadata files
        const parseMetadata = async(metadataFilePath) => {
            try {
                // Read file directly for metadata since it should be small
                const metadataContent = await promisify(fs.readFile)(metadataFilePath, 'utf8');
                // Use a try-catch block around JSON.parse to catch any issues
                try {
                    return JSON.parse(metadataContent);
                } catch (e) {
                    console.error(chalk.red(`Error parsing metadata file ${metadataFilePath}: ${e.message}`));
                    // Try a more conservative approach for parsing
                    try {
                        // Use a reviver function to handle any potential issues
                        return JSON.parse(metadataContent, (key, value) => value);
                    } catch (e2) {
                        console.error(chalk.red(`Failed to parse metadata even with reviver function: ${e2.message}`));
                        throw e2;
                    }
                }
            } catch (error) {
                console.error(chalk.red(`Failed to read metadata file ${metadataFilePath}: ${error.message}`));
                throw error;
            }
        };

        // First check for chunked partial files (this is the priority for resume operations)
        if (fs.existsSync(partialMetadataPath)) {
            try {
                // Use custom metadata parsing function
                const metadata = await parseMetadata(partialMetadataPath);

                console.log(chalk.cyan(`Loading ${metadata.chunkCount} partial chunk(s) for ${timeframe}`));
                const allData = [];
                let allChunksLoaded = true;

                // Load each partial chunk
                for (let i = 0; i < metadata.chunkCount; i++) {
                    const chunkPath = path.join(dirPath, `${timeframe}_partial_chunk${i}.json`);
                    if (fs.existsSync(chunkPath)) {
                        try {
                            // Use safeParseJsonFile for large chunk files
                            const chunk = await this.safeParseJsonFile(chunkPath);
                            if (Array.isArray(chunk) && chunk.length > 0) {
                                // Add in batches to avoid call stack overflow with very large arrays
                                this.pushInBatches(allData, chunk, 10000);
                                console.log(chalk.gray(`Loaded partial chunk ${i} with ${chunk.length} records`));
                            } else {
                                console.error(chalk.red(`Partial chunk ${i} is empty or invalid: ${chunkPath}`));
                                allChunksLoaded = false;
                            }
                        } catch (chunkError) {
                            console.error(chalk.red(`Error parsing partial chunk ${i}: ${chunkError.message}`));
                            allChunksLoaded = false;
                        }
                    } else {
                        console.error(chalk.red(`Partial chunk file missing: ${chunkPath}`));
                        allChunksLoaded = false;
                    }
                }

                if (allChunksLoaded && allData.length === metadata.totalRecords) {
                    console.log(chalk.green(`Successfully loaded all ${allData.length} partial records for ${timeframe}`));
                    return allData;
                } else {
                    console.warn(chalk.yellow(`Warning: Loaded ${allData.length} of ${metadata.totalRecords} expected partial records`));
                    // Return what we have even if incomplete
                    return allData;
                }
            } catch (error) {
                console.error(chalk.red(`Error loading chunked partial data: ${error.message}`));
                console.error(error.stack);
                // Try to fall back to other formats
            }
        }

        // Try loading simple partial file if chunked partial loading failed
        if (fs.existsSync(partialFilePath)) {
            try {
                // Use safeParseJsonFile for partial file
                const data = await this.safeParseJsonFile(partialFilePath);
                console.log(chalk.yellow(`Loading partial data from ${partialFilePath}`));
                return data;
            } catch (error) {
                console.error(chalk.red(`Error parsing partial data file: ${error.message}`));
            }
        }

        // Check if we have regular chunked files
        if (fs.existsSync(metadataPath)) {
            try {
                // Use custom metadata parsing function
                const metadata = await parseMetadata(metadataPath);

                console.log(chalk.cyan(`Loading ${metadata.chunkCount} chunk(s) for ${timeframe}`));
                const allData = [];
                let allChunksLoaded = true;

                // Load each chunk
                for (let i = 0; i < metadata.chunkCount; i++) {
                    const chunkPath = path.join(dirPath, `${timeframe}_chunk${i}.json`);
                    if (fs.existsSync(chunkPath)) {
                        try {
                            // Use safeParseJsonFile for chunk files
                            const chunk = await this.safeParseJsonFile(chunkPath);
                            if (Array.isArray(chunk) && chunk.length > 0) {
                                // Add in batches to avoid call stack overflow with very large arrays
                                this.pushInBatches(allData, chunk, 10000);
                                console.log(chalk.gray(`Loaded chunk ${i} with ${chunk.length} records`));
                            } else {
                                console.error(chalk.red(`Chunk ${i} is empty or invalid: ${chunkPath}`));
                                allChunksLoaded = false;
                            }
                        } catch (chunkError) {
                            console.error(chalk.red(`Error parsing chunk ${i}: ${chunkError.message}`));
                            allChunksLoaded = false;
                        }
                    } else {
                        console.error(chalk.red(`Chunk file missing: ${chunkPath}`));
                        allChunksLoaded = false;
                    }
                }

                if (allChunksLoaded && allData.length === metadata.totalRecords) {
                    console.log(chalk.green(`Successfully loaded all ${allData.length} records for ${timeframe}`));
                    return allData;
                } else {
                    console.warn(chalk.yellow(`Warning: Loaded ${allData.length} of ${metadata.totalRecords} expected records`));
                    // Return what we have even if incomplete
                    return allData;
                }
            } catch (error) {
                console.error(chalk.red(`Error loading chunked data: ${error.message}`));
                console.error(error.stack);
                // Try to fall back to single file
            }
        }

        // Try loading single file
        if (fs.existsSync(singleFilePath)) {
            try {
                // Use safeParseJsonFile for single files
                const data = await this.safeParseJsonFile(singleFilePath);
                console.log(chalk.green(`Loaded ${data.length} records from ${singleFilePath}`));
                return data;
            } catch (error) {
                console.error(chalk.red(`Error parsing data file: ${error.message}`));
            }
        }

        // If we get here, no data was found
        console.warn(chalk.yellow(`No data found for ${symbol} ${timeframe}`));
        return [];
    }

    // Save checkpoint
    async saveCheckpoint(symbol, currentDate, allCandles, emergency = false) {
        const now = Date.now();
        // Only save checkpoint if interval has passed or it's an emergency save
        if (now - this.lastCheckpointTime < this.checkpointInterval && !emergency) {
            return; // Skip if too soon
        }

        // Ensure the symbol directory exists
        const symbolDir = path.join(CHECKPOINT_DIR, symbol);
        if (!fs.existsSync(symbolDir)) {
            fs.mkdirSync(symbolDir, { recursive: true });
        }

        const checkpointPath = path.join(CHECKPOINT_DIR, symbol, 'checkpoint.json');
        const checkpointData = {
            lastProcessedDate: currentDate.getTime(),
            totalCandles: allCandles.length,
            timestamp: now
        };

        try {
            await promisify(fs.writeFile)(checkpointPath, JSON.stringify(checkpointData, null, 2));
            this.lastCheckpointTime = now;
            console.log(chalk.cyan(`${emergency ? 'Emergency checkpoint' : 'Checkpoint'} saved for ${symbol} at ${currentDate.toISOString()}`));
        } catch (err) {
            console.error(chalk.red(`Failed to save checkpoint: ${err.message}`));
        }
    }

    // Load checkpoint
    async loadCheckpoint(symbol) {
            const checkpointPath = path.join(CHECKPOINT_DIR, symbol, 'checkpoint.json');
            if (!fs.existsSync(checkpointPath)) {
                return null;
            }

            try {
                const data = await promisify(fs.readFile)(checkpointPath, 'utf8');
                const checkpoint = JSON.parse(data);
                console.log(chalk.cyan(`Found checkpoint for ${symbol}: last processed ${new Date(checkpoint.lastProcessedDate).toISOString()}`));
                return checkpoint;
            } catch (err) {
                console.error(chalk.red(`Failed to load checkpoint: ${err.message}`));
                return null;
            }
        } // Generate higher timeframes from 1m data using memory-efficient batch processing
    async generateHigherTimeframesBatched(symbol, oneMinuteData) {
        const results = {};
        const BATCH_SIZE = 100000; // Process 100k records at a time

        // Create a temporary directory for intermediate results
        const tempDir = path.join(this.jsonOutputPath, symbol, 'temp');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        // Initialize state trackers for each timeframe
        const timeframeStates = {};
        for (const timeframe of this.targetTimeframes) {
            const minutesPerCandle = this.getTimeframeMinutes(timeframe);
            if (!minutesPerCandle) continue;

            // Initialize with empty state
            timeframeStates[timeframe] = {
                minutesPerCandle: minutesPerCandle,
                currentCandle: null,
                tempFilePath: path.join(tempDir, `${timeframe}_temp.jsonl`),
                aggregatedCount: 0
            };

            // Create empty temp files
            if (fs.existsSync(timeframeStates[timeframe].tempFilePath)) {
                fs.unlinkSync(timeframeStates[timeframe].tempFilePath);
            }
            fs.writeFileSync(timeframeStates[timeframe].tempFilePath, '');
        }

        try {
            // Process data in batches
            for (let i = 0; i < oneMinuteData.length; i += BATCH_SIZE) {
                const batch = oneMinuteData.slice(i, i + BATCH_SIZE);
                console.log(chalk.gray(`Processing batch ${Math.floor(i/BATCH_SIZE) + 1} for ${symbol} higher timeframes`));

                // Process each timeframe
                for (const timeframe of this.targetTimeframes) {
                    const state = timeframeStates[timeframe];
                    if (!state) continue;

                    // Process each candle in the batch
                    for (const candle of batch) {
                        const candleTime = new Date(candle.time);
                        const candleIndex = Math.floor(candleTime.getTime() / (state.minutesPerCandle * 60000));

                        if (!state.currentCandle) {
                            state.currentCandle = {
                                time: candle.time,
                                open: candle.open,
                                high: candle.high,
                                low: candle.low,
                                close: candle.close,
                                volume: candle.volume,
                                count: 1
                            };
                        } else {
                            state.currentCandle.high = Math.max(state.currentCandle.high, candle.high);
                            state.currentCandle.low = Math.min(state.currentCandle.low, candle.low);
                            state.currentCandle.close = candle.close;
                            state.currentCandle.volume += candle.volume;
                            state.currentCandle.count++;

                            // Check if we've completed a candle
                            if (state.currentCandle.count >= state.minutesPerCandle) {
                                // Write completed candle to temp file
                                fs.appendFileSync(state.tempFilePath, JSON.stringify(state.currentCandle) + '\n');
                                state.aggregatedCount++;
                                state.currentCandle = null;
                            }
                        }
                    }
                }

                // After processing each batch, force garbage collection if available
                if (global.gc) {
                    global.gc();
                }
            }

            // Finalize each timeframe by writing any remaining current candle
            for (const timeframe of this.targetTimeframes) {
                const state = timeframeStates[timeframe];
                if (!state || !state.currentCandle) continue;

                // Write the last incomplete candle
                fs.appendFileSync(state.tempFilePath, JSON.stringify(state.currentCandle) + '\n');
                state.aggregatedCount++;

                // Read back the aggregated data from temp file
                const aggregatedData = [];
                const tempContent = fs.readFileSync(state.tempFilePath, 'utf8');
                const lines = tempContent.trim().split('\n');

                for (const line of lines) {
                    if (line.trim()) {
                        aggregatedData.push(JSON.parse(line));
                    }
                }

                results[timeframe] = aggregatedData;
                console.log(chalk.gray(`Generated ${state.aggregatedCount} ${timeframe} candles for ${symbol}`));
            }
        } catch (error) {
            console.error(chalk.red(`Error generating higher timeframes: ${error.message}`));
            throw error;
        } finally {
            // Clean up temporary files and directory
            try {
                for (const timeframe of this.targetTimeframes) {
                    const state = timeframeStates[timeframe];
                    if (state && fs.existsSync(state.tempFilePath)) {
                        fs.unlinkSync(state.tempFilePath);
                    }
                }
                if (fs.existsSync(tempDir)) {
                    fs.rmdirSync(tempDir, { recursive: true });
                }
            } catch (cleanupError) {
                console.error(chalk.red(`Failed to clean up temporary files: ${cleanupError.message}`));
            }
        }

        return results;
    }

    // Legacy method kept for compatibility (will be removed in future)
    generateHigherTimeframes(symbol, oneMinuteData) {
        console.warn(chalk.yellow('Warning: Using legacy generateHigherTimeframes method which may cause memory issues with large datasets'));
        const results = {};

        // Process each target timeframe
        for (const timeframe of this.targetTimeframes) {
            const minutesPerCandle = this.getTimeframeMinutes(timeframe);
            if (!minutesPerCandle) continue;

            const aggregatedData = [];
            let currentCandle = null;

            // Aggregate 1m data into higher timeframe
            for (const candle of oneMinuteData) {
                const candleTime = new Date(candle.time);
                const candleIndex = Math.floor(candleTime.getTime() / (minutesPerCandle * 60000));

                if (!currentCandle) {
                    currentCandle = {
                        time: candle.time,
                        open: candle.open,
                        high: candle.high,
                        low: candle.low,
                        close: candle.close,
                        volume: candle.volume,
                        count: 1
                    };
                } else {
                    currentCandle.high = Math.max(currentCandle.high, candle.high);
                    currentCandle.low = Math.min(currentCandle.low, candle.low);
                    currentCandle.close = candle.close;
                    currentCandle.volume += candle.volume;
                    currentCandle.count++;

                    // Check if we've completed a candle
                    if (currentCandle.count >= minutesPerCandle) {
                        aggregatedData.push(currentCandle);
                        currentCandle = null;
                    }
                }
            }

            // Add the last candle if incomplete
            if (currentCandle) {
                aggregatedData.push(currentCandle);
            }

            results[timeframe] = aggregatedData;
        }

        return results;
    }

    // Helper method to safely write file using temp files
    async safeWriteFile(finalPath, content) {
        const tempPath = finalPath + '.tmp';
        try {
            // Ensure the directory exists
            const directory = path.dirname(finalPath);
            if (!fs.existsSync(directory)) {
                await promisify(fs.mkdir)(directory, { recursive: true });
            }

            // First write to temporary file
            await promisify(fs.writeFile)(tempPath, content);

            // Verify the temp file exists and has content
            const stats = await promisify(fs.stat)(tempPath);
            if (stats.size === 0) {
                throw new Error(`Failed to write content to temporary file: ${tempPath}`);
            }

            // If original file exists, delete it first to avoid issues on Windows
            if (fs.existsSync(finalPath)) {
                await promisify(fs.unlink)(finalPath);
            }

            // Rename temp file to final path (atomic operation on POSIX systems)
            await promisify(fs.rename)(tempPath, finalPath);

            return finalPath;
        } catch (error) {
            console.error(chalk.red(`Error writing file ${finalPath}: ${error.message}`));
            // Clean up temp file if it exists
            if (fs.existsSync(tempPath)) {
                try {
                    await promisify(fs.unlink)(tempPath);
                } catch (cleanupError) {
                    // Just log, don't throw again
                    console.error(chalk.red(`Failed to clean up temp file ${tempPath}: ${cleanupError.message}`));
                }
            }
            throw error;
        }
    }

    // Helper method to safely parse large JSON files without exceeding call stack
    async safeParseJsonFile(filePath) {
        try {
            const fileStats = await promisify(fs.stat)(filePath);
            const fileSizeInMB = fileStats.size / (1024 * 1024);

            // Check if file is empty
            if (fileStats.size === 0) {
                console.warn(chalk.yellow(`Warning: Empty file at ${filePath}`));
                return [];
            }

            // For all file sizes, use JSONStream for efficient parsing
            console.log(chalk.yellow(`Parsing file (${fileSizeInMB.toFixed(2)} MB): ${filePath}`));

            return this.parseJsonFileWithStream(filePath);
        } catch (error) {
            console.error(chalk.red(`Failed to parse JSON file ${filePath}: ${error.message}`));
            throw error;
        }
    }

    // Efficient streaming parser using JSONStream to avoid call stack overflow
    async parseJsonFileWithStream(filePath) {
        return new Promise((resolve, reject) => {
            try {
                const readStream = fs.createReadStream(filePath, { encoding: 'utf8' });
                const parser = JSONStream.parse('*'); // Parse all elements in the top-level array

                const result = [];
                let recordCount = 0;

                // Handle backpressure by pausing the stream when buffer gets too large
                parser.on('data', (item) => {
                    result.push(item);
                    recordCount++;

                    // Periodically log progress
                    if (recordCount % 100000 === 0) {
                        console.log(chalk.gray(`Parsed ${recordCount} records...`));
                    }

                    // Pause if result array gets too large to avoid memory issues
                    if (result.length > 1000000) {
                        readStream.pause();
                        // Resume after a short delay to allow processing
                        setTimeout(() => readStream.resume(), 100);
                    }
                });

                parser.on('end', () => {
                    console.log(chalk.green(`Successfully parsed ${recordCount} records from file`));
                    resolve(result);
                });

                parser.on('error', (error) => {
                    console.error(chalk.red(`JSON parsing error: ${error.message}`));
                    reject(error);
                });

                readStream.on('error', (error) => {
                    console.error(chalk.red(`File read error: ${error.message}`));
                    reject(error);
                });

                // Pipe the file stream to the parser
                readStream.pipe(parser);
            } catch (error) {
                console.error(chalk.red(`Error setting up streaming parser: ${error.message}`));
                reject(error);
            }
        });
    }

    // Helper to add elements to array in batches to prevent call stack overflow
    pushInBatches(destArray, sourceArray, batchSize = 10000) {
        // For very small arrays, just push all at once
        if (sourceArray.length <= batchSize) {
            Array.prototype.push.apply(destArray, sourceArray);
            return;
        }

        // Process in batches
        for (let i = 0; i < sourceArray.length; i += batchSize) {
            const batch = sourceArray.slice(i, i + batchSize);
            Array.prototype.push.apply(destArray, batch);
        }
    }

    // Helper to convert timeframe string to minutes
    getTimeframeMinutes(timeframe) {
        const match = timeframe.match(/^(\d+)([mhd])$/);
        if (!match) return null;

        const value = parseInt(match[1]);
        const unit = match[2];

        switch (unit) {
            case 'm':
                return value;
            case 'h':
                return value * 60;
            case 'd':
                return value * 1440;
            default:
                return null;
        }
    }

    async fetchAndProcess1MinuteData() {
        console.log(chalk.blue(`\nFetching 1-minute data for all symbols starting from ${this.startDate.toISOString()}...`));

        // Process symbols sequentially to reduce memory usage
        const results = [];
        for (const symbol of this.symbols) {
            try {
                console.log(chalk.cyan(`\nProcessing symbol: ${symbol}`));
                const result = await this.processSymbol1MinuteData(symbol);
                results.push(result);

                // Force garbage collection after processing each symbol
                if (global.gc) {
                    global.gc();
                    console.log(chalk.gray(`Garbage collection performed after processing ${symbol}`));
                }
            } catch (error) {
                console.error(chalk.red(`Error processing ${symbol}: ${error.message}`));
                results.push(null);
            }
        }

        return results;
    }

    async processSymbol1MinuteData(symbol) {
        console.log(chalk.yellow(`Processing ${symbol} 1-minute data...`));

        // Get existing data if available
        const existingData = await this.loadFromJsonFile(symbol, this.baseTimeframe);
        let allCandles = [];

        // Get symbol data from database
        const symbolData = await SymbolController.getSymbolByName(symbol);
        if (!symbolData) {
            console.log(chalk.red(`Symbol ${symbol} not found in DB, skipping...`));
            return null;
        }

        // Calculate date ranges
        let currentDate;
        const endDate = new Date(this.endDate);

        if (this.updateMode && existingData && existingData.length > 0 && !this.forceReload) {
            // Update mode: only fetch new data since last candle
            const lastCandle = existingData[existingData.length - 1];
            if (lastCandle && lastCandle.time) {
                const lastCandleTime = lastCandle.time;
                currentDate = new Date(lastCandleTime);
                currentDate.setTime(currentDate.getTime() + 60000); // Start from next minute
                allCandles = [...existingData]; // Start with existing data
                console.log(chalk.blue(`Update mode: Fetching new data since ${currentDate.toISOString()}`));
            } else {
                console.warn(chalk.yellow(`Existing data is invalid for ${symbol}. Starting fresh.`));
                currentDate = new Date(this.startDate);
                console.log(chalk.blue(`Full historical load from ${currentDate.toISOString()} to ${endDate.toISOString()}`));
            }
        } else if (!this.forceReload && existingData && existingData.length > 0) {
            // Use existing data without updates
            console.log(chalk.green(`Loaded existing 1-minute data for ${symbol} from file`));
            return this.generateAndUploadHigherTimeframes(symbol, existingData);
        } else {
            // Check for checkpoint if not in update mode and no existing data
            const checkpoint = await this.loadCheckpoint(symbol);
            if (checkpoint && !this.forceReload) {
                // Resume from checkpoint
                currentDate = new Date(checkpoint.lastProcessedDate);
                // Try to load partial data if available
                const partialData = await this.loadFromJsonFile(symbol, `${this.baseTimeframe}_partial`);
                if (partialData) {
                    allCandles = partialData;
                    console.log(chalk.green(`Resumed from checkpoint with ${allCandles.length} candles`));
                } else {
                    // If no partial data, start from checkpoint date with empty array
                    allCandles = [];
                    console.log(chalk.yellow(`Checkpoint found but no partial data, starting from checkpoint date`));
                }
            } else {
                // Full historical load
                currentDate = new Date(this.startDate);
                console.log(chalk.blue(`Full historical load from ${currentDate.toISOString()} to ${endDate.toISOString()}`));
            }
        }

        // Fetch data in chunks
        while (currentDate < endDate) {
            let chunkEnd = new Date(currentDate);
            chunkEnd.setDate(chunkEnd.getDate() + 1); // 1 day chunks for 1m data
            if (chunkEnd > endDate) chunkEnd = endDate;

            console.log(chalk.gray(`Fetching ${symbol} ${this.baseTimeframe} from ${currentDate.toISOString()} to ${chunkEnd.toISOString()}`));

            try {
                const candles = await this.fetchOHLCV(
                    symbol,
                    this.baseTimeframe,
                    currentDate.getTime(),
                    chunkEnd.getTime(),
                    this.chunkSize
                );

                if (candles.length > 0) {
                    allCandles.push(...candles);
                    console.log(chalk.green(`Fetched ${candles.length} new candles for ${symbol}`));
                    currentDate = new Date(candles[candles.length - 1].time);
                    currentDate.setTime(currentDate.getTime() + 60000); // Move to next minute

                    // Save checkpoint with partial data
                    await this.saveCheckpoint(symbol, currentDate, allCandles);

                    // Save partial data using chunked format with 500,000 records per file
                    const symbolDir = path.join(this.jsonOutputPath, symbol);
                    try {
                        if (!fs.existsSync(symbolDir)) {
                            await promisify(fs.mkdir)(symbolDir, { recursive: true });
                        }

                        const CHUNK_SIZE = 500000;
                        if (allCandles.length > CHUNK_SIZE) {
                            // Use chunked format with metadata
                            const metadata = {
                                chunkSize: CHUNK_SIZE,
                                chunkCount: Math.ceil(allCandles.length / CHUNK_SIZE),
                                totalRecords: allCandles.length,
                                timestamp: Date.now()
                            };
                            const metadataPath = path.join(symbolDir, `${this.baseTimeframe}_partial_metadata.json`);

                            // First save metadata directly using safeWriteFile
                            await this.safeWriteFile(metadataPath, JSON.stringify(metadata, null, 2));

                            // Then save each chunk
                            const chunkPaths = [];
                            for (let i = 0; i < allCandles.length; i += CHUNK_SIZE) {
                                const chunk = allCandles.slice(i, i + CHUNK_SIZE);
                                const chunkIndex = Math.floor(i / CHUNK_SIZE);
                                const chunkPath = path.join(symbolDir, `${this.baseTimeframe}_partial_chunk${chunkIndex}.json`);
                                await this.safeWriteFile(chunkPath, JSON.stringify(chunk, null, 2));
                                chunkPaths.push(chunkPath);
                            }
                            console.log(chalk.gray(`Saved partial data for ${symbol} with ${allCandles.length} candles in ${chunkPaths.length} chunks`));
                        } else {
                            // Single file for smaller datasets
                            const partialFilePath = path.join(symbolDir, `${this.baseTimeframe}_partial.json`);
                            await this.safeWriteFile(partialFilePath, JSON.stringify(allCandles, null, 2));
                            console.log(chalk.gray(`Saved partial data for ${symbol} with ${allCandles.length} candles`));
                        }
                    } catch (error) {
                        console.error(chalk.red(`Failed to save partial data: ${error.message}`));
                        // Continue processing even if partial save fails
                    }
                } else {
                    // No data, move to next chunk
                    currentDate = chunkEnd;
                    // Still save checkpoint even with no new data
                    await this.saveCheckpoint(symbol, currentDate, allCandles);
                }
            } catch (err) {
                console.error(chalk.red(`Failed to fetch chunk for ${symbol}: ${err.message}`));
                // Save checkpoint before moving to next chunk
                await this.saveCheckpoint(symbol, currentDate, allCandles);

                // Save partial data using chunked format with 500,000 records per file
                const symbolDir = path.join(this.jsonOutputPath, symbol);
                try {
                    if (!fs.existsSync(symbolDir)) {
                        await promisify(fs.mkdir)(symbolDir, { recursive: true });
                    }

                    const CHUNK_SIZE = 500000;
                    if (allCandles.length > CHUNK_SIZE) {
                        // Use chunked format with metadata
                        const metadata = {
                            chunkSize: CHUNK_SIZE,
                            chunkCount: Math.ceil(allCandles.length / CHUNK_SIZE),
                            totalRecords: allCandles.length,
                            timestamp: Date.now()
                        };
                        const metadataPath = path.join(symbolDir, `${this.baseTimeframe}_partial_metadata.json`);

                        // First save metadata directly using safeWriteFile
                        await this.safeWriteFile(metadataPath, JSON.stringify(metadata, null, 2));

                        // Then save each chunk
                        const chunkPaths = [];
                        for (let i = 0; i < allCandles.length; i += CHUNK_SIZE) {
                            const chunk = allCandles.slice(i, i + CHUNK_SIZE);
                            const chunkIndex = Math.floor(i / CHUNK_SIZE);
                            const chunkPath = path.join(symbolDir, `${this.baseTimeframe}_partial_chunk${chunkIndex}.json`);
                            await this.safeWriteFile(chunkPath, JSON.stringify(chunk, null, 2));
                            chunkPaths.push(chunkPath);
                        }
                        console.log(chalk.yellow(`Saved partial data after error for ${symbol} with ${allCandles.length} candles in ${chunkPaths.length} chunks`));
                    } else {
                        // Single file for smaller datasets
                        const partialFilePath = path.join(symbolDir, `${this.baseTimeframe}_partial.json`);
                        await this.safeWriteFile(partialFilePath, JSON.stringify(allCandles, null, 2));
                        console.log(chalk.yellow(`Saved partial data after error for ${symbol} with ${allCandles.length} candles`));
                    }
                } catch (error) {
                    console.error(chalk.red(`Failed to save partial data after error: ${error.message}`));
                    // Continue to next chunk even if partial save fails
                }
                currentDate = chunkEnd; // Move to next chunk to avoid infinite loop
            }
        }

        if (allCandles.length === 0) {
            console.log(chalk.yellow(`No candles found for ${symbol}`));
            return null;
        }

        console.log(chalk.blue(`Total ${allCandles.length} ${this.baseTimeframe} candles for ${symbol}`));

        // Save 1m data to JSON file(s)
        const filePaths = await this.saveToJsonFile(symbol, this.baseTimeframe, allCandles);

        if (Array.isArray(filePaths)) {
            console.log(chalk.green(`Saved ${this.baseTimeframe} data to ${filePaths.length} file(s)`));
            filePaths.forEach(path => console.log(chalk.gray(`- ${path}`)));
        } else {
            console.log(chalk.green(`Saved ${this.baseTimeframe} data to ${filePaths}`));
        }

        // Cleanup checkpoints and temporary files
        await this.cleanupCheckpoint(symbol);

        // Generate higher timeframes and upload
        return this.generateAndUploadHigherTimeframes(symbol, allCandles);
    }

    async generateAndUploadHigherTimeframes(symbol, oneMinuteData) {
        console.log(chalk.blue(`Generating higher timeframes for ${symbol}...`));

        // Generate higher timeframes using memory-efficient batched implementation
        const higherTimeframes = await this.generateHigherTimeframesBatched(symbol, oneMinuteData);

        // Save all generated timeframes and upload to database
        const results = { symbol, timeframes: {} };

        for (const [timeframe, data] of Object.entries(higherTimeframes)) {
            if (data.length === 0) continue;

            // Save to JSON
            const filePaths = await this.saveToJsonFile(symbol, timeframe, data);

            if (Array.isArray(filePaths)) {
                console.log(chalk.green(`Saved ${timeframe} data to ${filePaths.length} file(s)`));
            } else {
                console.log(chalk.green(`Saved ${timeframe} data to ${filePaths}`));
            }

            // Upload to database
            results.timeframes[timeframe] = await this.uploadToDatabase(symbol, timeframe, data);
        }

        return results;
    }

    async uploadToDatabase(symbol, timeframe, data) {
        console.log(chalk.blue(`Uploading ${symbol} ${timeframe} data to database...`));

        const symbolData = await SymbolController.getSymbolByName(symbol);
        if (!symbolData) {
            console.log(chalk.red(`Symbol ${symbol} not found in DB, cannot upload`));
            return { success: false, error: 'Symbol not found' };
        }

        // Initialize counters before try block so they're available in catch
        let totalUploaded = 0;
        const totalRecords = data.length;
        const symbolId = symbolData.id;

        try {
            // Upload in batches with in-place transformation to minimize memory usage
            const batchSize = 5000;
            const maxRetries = 3;
            let allBatchResults = [];

            // Log progress at 10% intervals
            const progressMilestones = Array.from({ length: 10 }, (_, i) => Math.ceil((i + 1) * totalRecords / 10));
            let currentMilestone = 0;

            // Process data in batches without creating a full copy
            for (let i = 0; i < data.length; i += batchSize) {
                // Transform only the current batch to save memory
                const batch = data.slice(i, i + batchSize).map(candle => ({
                    symbol_id: symbolId,
                    timeframe: timeframe,
                    timestamp: new Date(candle.time),
                    open: candle.open,
                    high: candle.high,
                    low: candle.low,
                    close: candle.close,
                    volume: candle.volume,
                    created_at: new Date(),
                    updated_at: new Date()
                }));

                let batchUploaded = false;
                let retryCount = 0;

                // Retry mechanism for failed batches
                while (!batchUploaded && retryCount < maxRetries) {
                    try {
                        const result = await OhlcvController.addCandles(symbolId, timeframe, batch);
                        allBatchResults.push(result);
                        batchUploaded = true;
                        totalUploaded += batch.length;
                    } catch (batchError) {
                        retryCount++;
                        console.error(chalk.red(`Error uploading batch ${Math.floor(i/batchSize) + 1} (attempt ${retryCount}/${maxRetries}): ${batchError.message}`));

                        if (retryCount >= maxRetries) {
                            throw new Error(`Failed to upload batch ${Math.floor(i/batchSize) + 1} after ${maxRetries} attempts: ${batchError.message}`);
                        }

                        // Wait before retrying - exponential backoff
                        const waitTime = Math.pow(2, retryCount) * 1000;
                        console.log(chalk.yellow(`Retrying batch in ${waitTime}ms...`));
                        await new Promise(resolve => setTimeout(resolve, waitTime));
                    }
                }

                // Force garbage collection after each batch if available
                if (global.gc) {
                    global.gc();
                }

                // Show detailed progress for smaller datasets
                if (totalRecords <= 10000) {
                    console.log(chalk.gray(`Uploaded ${totalUploaded}/${totalRecords} candles for ${symbol} ${timeframe}`));
                }
                // Show milestone progress for larger datasets
                else if (currentMilestone < progressMilestones.length && totalUploaded >= progressMilestones[currentMilestone]) {
                    const percentage = Math.round((totalUploaded / totalRecords) * 100);
                    console.log(chalk.cyan(`Upload progress for ${symbol} ${timeframe}: ${percentage}% (${totalUploaded}/${totalRecords})`));
                    currentMilestone++;
                }
            }

            // Verify all data was uploaded
            if (totalUploaded === totalRecords) {
                console.log(chalk.green(`Successfully uploaded all ${totalUploaded} ${timeframe} candles for ${symbol}`));
                return { success: true, count: totalUploaded };
            } else {
                console.error(chalk.red(`Upload verification failed: Only uploaded ${totalUploaded} of ${totalRecords} expected candles for ${symbol} ${timeframe}`));

                // Save emergency checkpoint
                await this.saveCheckpoint(symbol, new Date(), data, true);
                return {
                    success: false,
                    error: `Upload incomplete: ${totalUploaded}/${totalRecords} candles uploaded`,
                    uploadedCount: totalUploaded,
                    expectedCount: totalRecords,
                    checkpointSaved: true
                };
            }
        } catch (error) {
            console.error(chalk.red(`Error uploading ${symbol} ${timeframe} data: ${error.message}`));
            // Save a checkpoint if upload fails to avoid reprocessing too much data
            await this.saveCheckpoint(symbol, new Date(), data, true);
            return {
                success: false,
                error: error.message,
                uploadedCount: totalUploaded, // Include count of what was successfully uploaded
                expectedCount: totalRecords, // Include total expected count
                checkpointSaved: true
            };
        }
    }

    // Main function to orchestrate the entire process
    async loadHistoricalData() {
        try {
            await this.initialize();

            // First fetch all 1-minute data
            const results = await this.fetchAndProcess1MinuteData();

            // Verify all symbols were processed successfully
            const failedResults = results.filter(result => result === null || !result.success);
            if (failedResults.length > 0) {
                console.warn(chalk.yellow(`Warning: ${failedResults.length} symbols failed to process completely`));
            }

            console.log(chalk.green('\nAll data processing completed successfully!'));
        } catch (error) {
            console.error(chalk.red('Process failed, but checkpoints have been saved. You can restart to resume from where it left off.'));
            console.error(chalk.red('Error details:'), error);
            throw error;
        }
    }

    // Helper method to get timeframe in minutes
    getTimeframeMinutes(timeframe) {
        const multipliers = {
            m: 1,
            h: 60,
            d: 1440,
            w: 10080,
            M: 43200
        };
        const match = timeframe.match(/^(\d+)([mhdwM])$/);
        if (!match) return 60; // Default to 1 hour if invalid
        return parseInt(match[1]) * multipliers[match[2]];
    }

    getStartDateForTimeframe(tf) {
        const now = new Date();
        const days = this.dataAvailability ? this.dataAvailability[tf] : 365;
        const back = new Date(now);
        back.setDate(now.getDate() - days);
        return back;
    }
}

// Add p-queue to dependencies
// Helper function to run in update mode
async function runUpdate() {
    const updater = new CryptoOhlcvLoader({
        updateMode: true,
        // forceReload: true // Uncomment to force reload during update
    });
    await updater.loadHistoricalData();
}

// Determine if we should run in update mode based on command line argument
const runAsUpdate = process.argv.includes('--update');
const isTestMode = process.argv.includes('--test-mode');

// Only run automatically if not in test mode
if (!isTestMode) {
    if (runAsUpdate) {
        console.log(chalk.magenta('Running in update mode - fetching only new data'));
        runUpdate().catch(err => {
            console.error(chalk.red('Update failed:'), err);
            process.exit(1);
        });
    } else {
        // Default: full historical load
        const loader = new CryptoOhlcvLoader({
            startDate: new Date('2021-01-01'),
            // forceReload: true // Uncomment to force reload all data
            // updateMode: true // Uncomment to run in update mode by default
        });

        // Run the data loading process
        loader.loadHistoricalData().catch(err => {
            console.error(chalk.red('Fatal error:'), err);
            process.exit(1);
        });
    }
}

// Export for potential CLI usage
export default CryptoOhlcvLoader;

// Example cron job setup (add to your system scheduler):
// */15 * * * * node /path/to/loader.js --update
// This would run updates every 15 minutes