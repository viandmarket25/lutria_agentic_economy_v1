import baseUrl from '../../base-url.js';
import { parentPort } from 'worker_threads';
//import { subscribe } from '../rabbitmq.js';
import { Queue, Worker, Job } from 'bullmq';
import { mode, env, envProcess } from '../../mode.js';
const redisConfig = {
    host: envProcess.parsed.REDIS_ENDPOINT,
    port: envProcess.parsed.REDIS_PORT,
};

parentPort.on('message', ({ channel }) => {
    const consumeBullmqSocketMessages = (topic) => {
        // ::::::::::: topic is queue name
        // Consumer: Process messages
        const worker = new Worker(
            topic,
            async job => {
                const message = job.data;
                console.log(' 💬 received...]');
                // Send the processed message back to the main thread
                parentPort.postMessage({ type: 'message', data: message });
            },
            {
                concurrency: 50,
                connection: redisConfig,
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
    consumeBullmqSocketMessages ('messageQueue');
    consumeBullmqSocketMessages ('price_ticks_chart');

});
