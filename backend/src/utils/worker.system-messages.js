import baseUrl from '../../base-url.js';
import { parentPort } from 'worker_threads';
import { Queue, Worker, Job } from 'bullmq';
import { mode, env, envProcess } from '../../mode.js';
const redisConfig = {
    host: envProcess.parsed.REDIS_ENDPOINT,
    port: envProcess.parsed.REDIS_PORT,
};
const WORKER_CHANNEL = 'messageQueue';
const consumeBullmqSocketMessages = (channel) => {
    const topic = channel;
    const worker = new Worker( topic, async (job) => {
            const message = job.data;
                //console.log(' 💬 received...]');
                // Send the processed message back to the main thread
               parentPort.postMessage({ type: 'message', data: message });
        },
        {
            concurrency: 150, connection: redisConfig,
        }
    );
    // Listen for completed jobs
    worker.on('completed', (job) => {
        const message = job.data;
    });
    worker.on('failed', (job) => {
        const message = job.data;
        console.log(`Job failed with reason: ${job.failedReason}, \n job name: >> ${job.name}  \n`);
        //console.log(job.name, '\ndata: >',job.data)
    });
}

parentPort.on('message', ({ channel }) => {
    if( channel.includes(WORKER_CHANNEL) ){
        consumeBullmqSocketMessages ( channel );
    } 
});
