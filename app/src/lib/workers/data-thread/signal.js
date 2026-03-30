class StoreSignal {
    constructor(worker, emitter) {
        this.worker = worker;
        this.emitter = emitter;
        this.connected = false;
        this.setupWorkerMessageHandler();
        this.QSignal = null;
    }

    setupQSignal(QSignal) {
        this.QSignal = QSignal;
        //this.QSignal.setupWorkerMessageHandler();
    }

    setupWorkerMessageHandler() {
        this.worker.onmessage = (event) => {
            const { storeTransmission, topic, signalType, text, data } = event.data;
            console.log('signalType: ', event)
            if (storeTransmission) {
                this.emitter.emit(topic, event.data);
            }
        };
    }

    publish(message) {
        console.log('publishing message', message)
        this.worker.postMessage({
            topic: 'worker',
            data: {
                signalType: message.topic,
                data: message.data
            }
        });
    }

    subscribe(topic, callback) {
        console.log(`Subscribing to topic: ${topic}`);
        // Wrap the callback to debug incoming messages
        const wrappedCallback = (message) => {
            callback(message);
        };
        this.emitter.on(topic, wrappedCallback);
        return () => this.emitter.off(topic, wrappedCallback);
    }

    feedback(topic, message, callback) {
        console.log('storage process', message)
        this.subscribe(topic, async (message) => {
            // subscribe here,
            // when data available use callback parameter
            callback(message)

        })
        // publish the message
        this.publish(message)
    }

    buildStores() {
        // get strategies, process them, save them,
        console.log('building stores')
        return new Promise((resolve, reject) => {
            console.log('retrieving algos in store signal 🔖')
            this.QSignal.retrieve('strategies', {
                topic: 'strategies',
                data: {
                    text: ' ',
                    config: null,
                },
            }, (data) => {
                //console.log(data)
                const strategies = data.data.strategies.map((strategy) => {
                    return {
                        ...strategy
                    }
                })
                console.log('stategies: ', strategies)
                // save to indexedDB through worker
                console.log('publishing message to algo store worker')
                this.worker.postMessage({
                    topic: 'worker',
                    data: {
                        signalType: 'save/algos',
                        data: {  algos: strategies },
                    }
                });
                console.log('published algos to worker')
                resolve(0)
            })
        })
    }
}

export default StoreSignal;