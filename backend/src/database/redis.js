import Redis from 'ioredis';
import { envProcess } from '../../mode.js';
// Parse Redis URL to get host and port for BullMQ
const REDIS_URL = envProcess.parsed.REDIS_URL || 'redis://localhost:6379';
const url = new URL(REDIS_URL);

// Common Redis configuration for both ioredis and BullMQ
const COMMON_CONFIG = {
    connectTimeout: 10000, // 10 seconds connection timeout
    retryStrategy: function(times) {
        const delay = Math.min(times * 100, 2000);
        return delay;
    },
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
};

// ioredis specific config
const REDIS_CONFIG = {
    ...COMMON_CONFIG,
    keepAlive: 10000,
    autoResendUnfulfilledCommands: true,
    reconnectOnError: function(err) {
        const targetError = 'READONLY';
        if (err.message.includes(targetError)) {
            return true;
        }
        return false;
    }
};

// BullMQ specific config
const BULLMQ_CONFIG = {
    connection: {
        host: url.hostname,
        port: parseInt(url.port || '6379'),
        retryStrategy: (times) => {
            const delay = Math.min(times * 100, 2000);
            return delay;
        },
        enableReadyCheck: true,
        connectTimeout: 10000
    }
};
const client = new Redis(REDIS_URL, REDIS_CONFIG);

export const REDIS_INSTANCE = client;
export { REDIS_CONFIG, BULLMQ_CONFIG };