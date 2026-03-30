import { Queue, Worker } from 'bullmq';
import { envProcess } from '../../mode.js';
// Define Redis connection options
const redisConfig = {
    host: envProcess.parsed.REDIS_ENDPOINT,
    port: envProcess.parsed.REDIS_PORT, // Default Redis port
    // Add other connection options if needed
};

// Create a new queue
const queue = new Queue('messageQueue', {
    connection: redisConfig,
    removeOnFail: true,
    removeOnComplete: true,
    /****
     * 
     * 
     * 
     
    removeOnComplete: {
        age: 3600, // keep up to 1 hour
        count: 1000, // keep up to 1000 jobs
    },
    removeOnFail: {
        age: 24 * 3600, // keep up to 24 hours
    },

     */
    // stalledInterval: 30000, // 30 seconds, adjust as needed
    // maxStalledCount: 5, 
});

const MAX_QUEUES = 2;
const queuesMaster = {
    // key, queues
}

const transporters = {
    ORDERLY_NETWORK: new Queue('ORDERLY_NETWORK', { connection: redisConfig }),
    SAVE_DOM_SNAPSHOT: new Queue('SAVE_DOM_SNAPSHOT', { connection: redisConfig }),
    SAVE_RAW_TRADES: new Queue('SAVE_RAW_TRADES', { connection: redisConfig }),
    OHLCV: new Queue('OHLCV', { connection: redisConfig }),
    HYPERLIQUID: new Queue('HYPERLIQUID', { connection: redisConfig }),
    messageQueue: new Queue('messageQueue', { connection: redisConfig, removeOnComplete: true, removeOnFail: true }),
    FOREX_BACKTESTER: new Queue('FOREX_BACKTESTER', { connection: redisConfig }),
    MEMES_RISK_MANAGER: new Queue('MEMES_RISK_MANAGER', { connection: redisConfig }),
    MEMES_ORDER_EXECUTOR: new Queue('MEMES_ORDER_EXECUTOR', { connection: redisConfig }),
    MEMES_TELEGRAM_MESSENGER: new Queue('MEMES_TELEGRAM_MESSENGER', { connection: redisConfig }),
    MEMES_TOKEN_UNSUBSCRIBER: new Queue('MEMES_TOKEN_UNSUBSCRIBER', { connection: redisConfig }),
}

for (let i = 0; i < Object.keys(transporters).length; i++) {
    const queueParent = Object.keys(transporters)[i] // transporters[ Object.keys(transporters)[i] ];
    const QParent = {
            current: 0,
            list: []
        }
        // create list of queues
    for (let i = 0; i < MAX_QUEUES; i++) {
        QParent.list.push(
            new Queue(`${queueParent}${(i + 1)}`, { connection: redisConfig, removeOnComplete: true, removeOnFail: true })
        )
    }
    queuesMaster[queueParent] = QParent;
}

const queueLines = async(message, topic) => {
    if (Object.keys(transporters).includes(topic)) {
        if (queuesMaster[topic]) {
            const transporterParent = queuesMaster[topic];
            const current = transporterParent.current;
            const transporter = transporterParent.list[current] // transporters[topic];
            const newCurrent = (transporterParent.current + 1)
            if (newCurrent == MAX_QUEUES) {
                // if we have gotten to last queue move to number 0
                transporterParent.current = 0
            } else {
                transporterParent.current = transporterParent.current += 1;
            }
            //console.log( 'transporter: ',transporter.name )
            transporter.add(topic, message, {
                removeOnComplete: true,
                removeOnFail: true,
                // delay: 300, // Delay job execution by 5 seconds
                attempts: 1, // Retry the job up to 3 times on failure
                priority: 1, // Set job priority to 1
            });
        }
    }
}

/**
 * 
 * 
 * "wait" | "active" | "failed" | "completed" |
 *  "delayed" | "prioritized" | "paused"
 */
const produceMessage = async(message, topic) => {

}

export { produceMessage };
export const publish = queueLines;