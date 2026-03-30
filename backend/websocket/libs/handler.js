
import baseUrl from '../../base-url.js';
import { publish } from '../../src/utils/bull.producer.js';
import { subscribe } from '../../src/utils/bull.subscriber.js';
import fs from 'fs';
class Handler {
    constructor() {
        this.broadcast = null;
        this.topics = {};
        this.topicMatches = [];
        this.redis = null;
        this.UWSClients = null;
        this.clients = null;
        this.publish = publish;
        this.subscribe = subscribe;
        this.MONITOR_TOPIC = null;
    }

    init(redis, broadcast, UWSClients, MONITOR_TOPIC) {
        this.redis = redis;
        this.UWSClients = UWSClients;
        this.broadcast = broadcast;
        this.MONITOR_TOPIC = MONITOR_TOPIC;
        console.log('Handler initialized');
    }

    async userIdFromClient(clientId) {
        // message topic is arg
        let clientInfo = this.UWSClients.get(clientId);
        let clients = await this.redis.smembers(`channel:${clientInfo.channel}:clients`);
        clients = clients.reverse()
        console.log('clientInfo >>', clientInfo, clients)
        return Number(clientInfo.data.id);

    }

    setBreadcast(broadcast) {
        this.broadcast = broadcast;
    }

    use(topic, callback) {
        if( topic.includes(':') ){
            // if contains params
            this.topicMatches.push(
                {
                    topic: topic,
                    callback: callback,
                    strcall: callback.toString(),
                }
            )
        }else{
            this.topics[topic] = callback;
        }   
        //console.log('topics', this.topics, this.topicMatches )
    }

    handle(message, UWSClients) {
        //console.log('new message >>>>', message);
        this.UWSClients = UWSClients;
        const topic = message.signalType;
        const incomingParts = topic.split('/');
        // Sort topicMatches so more specific routes (more static segments) come first
        const sortedMatches = [...this.topicMatches].sort((a, b) => {
            const aFixed = a.topic.split('/').filter(part => !part.startsWith(':')).length;
            const bFixed = b.topic.split('/').filter(part => !part.startsWith(':')).length;
            return bFixed - aFixed; // prioritize more fixed segments
        });

        for (const { topic: pattern, callback } of sortedMatches) {
            const patternParts = pattern.split('/');
            if (patternParts.length !== incomingParts.length) continue;

            const params = {};
            let isMatch = true;

            for (let i = 0; i < patternParts.length; i++) {
                const patSeg = patternParts[i];
                const incSeg = incomingParts[i];

                if (patSeg.startsWith(':')) {
                    const paramName = patSeg.slice(1);
                    params[paramName] = incSeg;
                } else if (patSeg !== incSeg) {
                    isMatch = false;
                    break;
                }
            }

            if (isMatch) {
                //console.log(`✅ Matched pattern "${pattern}" with params:`, params);
                callback(message, params);
                return;
            }
        }

        // Check for exact match (non-dynamic routes stored in this.topics)
        const directHandler = this.topics[topic];
        if (directHandler) {
            console.log('Matched exact topic:', topic);
            directHandler(message);
            return;
        }

        this.default(message);
    }

    async default(message) {
        console.log('default handler called');
        const payload =  JSON.stringify({
            signalType: message.signalType.split('data:').join(''),
            data: message.data
        });
        //fs.writeFileSync('./payload.json',payload)
        await this.broadcast(message.topic,
           payload
        );
        console.log('Unknown signal: || other non specified signals');
    }
}

export default new Handler();