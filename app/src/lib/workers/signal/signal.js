

// was rejecting auth if it passes some time


class QSignal {
    constructor(worker, emitter) {
        this.worker = worker;
        this.emitter = emitter;
        this.connected = false;
        this.setupWorkerMessageHandler();
    }

    setupWorkerMessageHandler() {
        this.worker.onmessage = (event) => {
            const { topic, signalType, text, data } = event.data;
            if (topic === 'connect') {
                this.connected = true;
                this.emitter.emit('connected', text);
            } else if (topic === 'disconnect') {
                this.connected = false;
                this.emitter.emit('disconnected', text);
            }

            if (signalType) {
                // Forward other messages to subscribers
                //console.log( 'signalType: ', signalType, data )
                this.emitter.emit(signalType, event.data);
            }
        };
    }

    authorize(token) {
        return new Promise((resolve, reject) => {
            const authTimeout = setTimeout(() => {
                //reject(new Error('Authorization timeout'));
                resolve({ value: false, text: 'Authorization timeout' });
            }, 500);
            // Listen for connection success
            const connectionHandler = (msg) => {
                clearTimeout(authTimeout);
                this.emitter.off('connected', connectionHandler);
                resolve({ value: true });
            };
            this.emitter.on('connected', connectionHandler);
            // Handle token request from worker
            this.worker.onmessage = (event) => {
                if (event.data.topic === 'jwt-token-request') {
                    console.log('token request received', '', token)
                    // Send token when requested
                    this.worker.postMessage({
                        topic: 'jwt-token',
                        text: token
                    });
                }
                // After sending token, restore normal message handling
                this.setupWorkerMessageHandler();
            };
        });
    }

    publish(message) {
        console.log('publishing message', message)
        if (!this.connected) {
            console.log('WebSocket not connected ⚠️');
        }
        this.worker.postMessage({
            topic: 'worker',
            data: {
                signalType: message.topic,
                data: message.data
            }
        });
    }

    retrieve(topic, message, callback) {
        message['topic'] = topic;
        console.log('retrieving message')
        if (!this.connected) {
            console.log('WebSocket not connected ⚠️');
        }
        this.subscribe(topic, async (message) => {
            // subscribe here,
            // when data available use callback parameter
            callback(message)
        })
        // publish the message
        this.publish(message)
    }

    subscribe(topic, callback) {

        // message backend websocket ✅
        this.worker.postMessage({
            topic: 'worker',
            data: {
                signalType: topic,
            }
        });
        console.log(`Subscribing to topic: ${topic}`);
        // Wrap the callback to debug incoming messages
        const wrappedCallback = (message) => {
            /*
            console.log(`Received message for topic ${topic}:`, {
                intendedTopic: topic,
                actualSignalType: message.signalType,
                fullMessage: message
            });
            */
            callback(message);
        };
        this.emitter.on(topic, wrappedCallback);
        return () => this.emitter.off(topic, wrappedCallback);
    }
}

export default QSignal;