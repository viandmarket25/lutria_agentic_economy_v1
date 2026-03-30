import {  
    saveCodeToIndexedDB,
    getCodeFromIndexedDB,
    saveAlgoToIndexedDB,
    getAlgoFromIndexedDB,
    getAllAlgosFromIndexedDB,
    deleteAlgoFromIndexedDB,
    saveAlgosToIndexedDB,
    updateAlgoInIndexedDB, 
    clearAlgos
} from './store.js'


self.onmessage = async function (event) {
    const { topic, data, text } = event.data;
    switch (topic) {
        case 'worker':
            const storeAction = data.signalType;
            if (storeAction == 'save/code') {
                // save code
                console.log('save code', data)
                await saveCodeToIndexedDB(data.data.code)
                self.postMessage({
                    storeTransmission:true,
                    topic: 'save/code',
                    text: 'saved'
                });
            }
            if (storeAction == 'retrieve/code') {
                // save code
                console.log('retrieve code', data)
                const code = await getCodeFromIndexedDB()
                self.postMessage({
                    storeTransmission: true,
                    topic: 'retrieve/code',
                    code: code,
                    text: 'code'
                });
            }
            // New algo operations
            if (storeAction == 'save/algo') {
                await saveAlgoToIndexedDB(data.data.algo)
                self.postMessage({
                    storeTransmission: true,
                    topic: 'save/algo',
                    algoId: data.data.algo.id,
                    text: 'algo saved'
                });
            }
            if (storeAction == 'save/algos') {
                await clearAlgos();
                await saveAlgosToIndexedDB(data.data.algos)
                self.postMessage({
                    storeTransmission: true,
                    topic: 'save/algos',
                    count: data.data.algos.length,
                    text: 'algos saved'
                });
            }
            if (storeAction == 'update/algo') {
                try {
                    const updatedAlgo = await updateAlgoInIndexedDB(data.data.algoId, data.data.updates)
                    self.postMessage({
                        storeTransmission: true,
                        topic: 'update/algo',
                        algo: updatedAlgo,
                        text: 'algo updated'
                    });
                } catch (error) {
                    self.postMessage({
                        storeTransmission: true,
                        topic: 'update/algo',
                        error: error.message,
                        text: 'update failed'
                    });
                }
            }
            if (storeAction == 'retrieve/algo') {
                const algo = await getAlgoFromIndexedDB(data.data.algoId)
                self.postMessage({
                    storeTransmission: true,
                    topic: 'retrieve/algo',
                    algo: algo,
                    text: 'algo retrieved'
                });
            }
            if (storeAction == 'retrieve/algo/backtestList') {
                const algo = await getAlgoFromIndexedDB(data.data.algoId)
                //console.log() 
                const backtestList = algo['backtestList'] || [];
                // 
                self.postMessage({
                    storeTransmission: true,
                    topic: 'retrieve/algo/backtestList',
                    backtestList: backtestList,
                    text: 'backtestList retrieved'
                });
            }
            if (storeAction == 'retrieve/all-algos') {
                const algos = await getAllAlgosFromIndexedDB()
                self.postMessage({
                    storeTransmission: true,
                    topic: 'retrieve/all-algos',
                    algos: algos,
                    text: 'all algos retrieved'
                });
            }
            if (storeAction == 'delete/algo') {
                await deleteAlgoFromIndexedDB(data.data.algoId)
                self.postMessage({
                    storeTransmission: true,
                    topic: 'delete/algo',
                    algoId: data.data.algoId,
                    text: 'algo deleted'
                });
            }
            break;
    }
};
