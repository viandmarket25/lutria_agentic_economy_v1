import chalk from "chalk";
import { Ohlcv, Symbol } from '../models/index.js';
import { Op } from 'sequelize';

class OhlcvController {

    async addCandles(symbolId, timeframe, candles) {
        try {
            return await Ohlcv.bulkCreate(
                candles.map(candle => ({
                    symbol_id: symbolId,
                    timeframe,
                    ...candle
                })),
                { updateOnDuplicate: ['open', 'high', 'low', 'close', 'volume'] }
            );
        } catch (error) {
            console.error(chalk.red('Error adding candles:'), error);
            throw error;
        }
    }
    
    async xaddCandles(symbolId, timeframe, candles) {
        try {
            // Validate and clean data before insertion
            const validatedCandles = candles.map(candle => ({
                symbol_id: symbolId,
                timeframe,
                timestamp: candle.time, //new Date(candle.time.replace(' ', 'T')), // Handle both space and T format
                open: Number(candle.open),
                high: Number(candle.high),
                low: Number(candle.low),
                close: Number(candle.close),
                volume: Math.round(Number(candle.tick_volume)), // Use tick_volume, ensure whole number
                created_at: new Date(),
                updated_at: new Date()
            }));

            return await Ohlcv.bulkCreate(validatedCandles, {
                updateOnDuplicate: ['open', 'high', 'low', 'close', 'volume']
            });
        } catch (error) {
            console.error(chalk.red('Error adding candles:'), error);
            throw error;
        }
    }

    async getCandles(symbolId, timeframe, startTime, endTime, limit = 1000) {
        try {
            const startDate = new Date(startTime);
            const endDate = new Date(endTime);

            let candles = await Ohlcv.findAll({
                where: {
                    symbol_id: symbolId,
                    timeframe,
                    timestamp: {
                        [Op.between]: [startDate, endDate]
                    }
                },
                attributes: ['timestamp', 'open', 'high', 'low', 'close', 'volume'],
                order: [['timestamp', 'ASC']],
                limit,
                raw: true,
                
            });

            // Convert to MT5-compatible format
            return candles.map((candle) => ({
                time: this.formatDateForMT5(candle.timestamp),
                open: Number(candle.open),
                high: Number(candle.high),
                low: Number(candle.low),
                close: Number(candle.close),
                tick_volume: Math.round(Number(candle.volume)),
                spread: 0,
                real_volume: Math.round(Number(candle.volume))
            }));
        } catch (error) {
            console.error(chalk.red('Error fetching candles:'), error);
            throw error;
        }
    }

    // Helper method to format dates consistently
    formatDateForMT5(date) {
        const d = new Date(date);
        return d.toISOString().replace('T', ' ').slice(0, 19);
    }

    async getLatestCandle(symbolId, timeframe) {
        try {
            return await Ohlcv.findOne({
                where: { symbol_id: symbolId, timeframe },
                order: [['timestamp', 'DESC']]
            });
        } catch (error) {
            console.error(chalk.red('Error fetching latest candle:'), error);
            throw error;
        }
    }

    async getCandlesByTimeRange(symbolId, timeframe, hours = 24) {
        try {
            const endDate = new Date();
            const startDate = new Date(endDate - hours * 60 * 60 * 1000);

            return await this.getCandles(symbolId, timeframe, startDate, endDate);
        } catch (error) {
            console.error(chalk.red('Error fetching candles by time range:'), error);
            throw error;
        }
    }
}

export default new OhlcvController();
