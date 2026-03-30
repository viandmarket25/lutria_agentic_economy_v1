// worker.js
let ws;
let reconnectInterval;
let connected = false;
//import  MqttLib from './mqtt/index.js'

//import mqttObjects from './mqtt/mqtt.js'

//import  mqtt from './mqtt/index.js'
//let mqtt = mqttObjects.mqtt
let mqtt

console.log('mqtt:: ', mqtt)


let client 
const connect = () =>{
    try{
        return new Promise((resolve)=>{
            client =  mqtt.connect(
                'ws://127.0.0.1:8883', {
                    protocolId:'MQTT',
                    connectTimeout:5000,
                    username:'',
                    password:'',
                        /*
                        host:'127.0.0.1',
                        protocol:'websockets',
                        username:'',
                        password:'',
                        port:8883,
                        */
                
                }
            );

            client.on('connect', ()=>{
                console.log('Mqtt broker Connected ✅');
                connected = true
                resolve(connected)
            });
        
            client.on('error', (error)=>{
                console.log('error ❗️ \n reason: ',error);
            });
        

        })
    
    }catch(error){
           console.log(error)
    }  

}



let subscribe = async (topic) => {
   client.subscribe(topic);
}

let publish = async (topic, message) => {
    await client.publish(
        topic, 
        message
    );
}

// ::::::::::: will be cut off to processor
let listenToMqtt = async () => {

    if(await connect()){
        subscribe('msg')
        //listen();
        publish('msg', JSON.stringify({
            text:"hi"
        }))
   
    }

    await client.on('message', (topic, message) =>{
        self.postMessage(message);

        console.log('mqtt msg post to worker :>>> ',message)

    });
}

self.onmessage = function (event) {

    console.log(event.data)
    switch (event.data.topic) {
        case 'worker':
                console.log('incoming message to worker: >>')
                //sendWorkerArrBuff(msg.data.aBuf)
                sendMessage(event.data.text)
            break;
        default:
            console.log('incoming message from worker')
            break;
            //throw 'no aTopic on incoming message to ChromeWorker';
    }
}

function sendMessage(message) {
    //const messageInput = document.getElementById('messageInput');
    //const message = messageInput.value.trim();
    if (message) {
        if (connected) {
            console.log('mqtt is connected ✅')
            let messageOut = JSON.stringify({ signalType: 'question', text:message })    
            publish('msg', messageOut);
        } else {
            console.log('mqtt client not connected ❗️')
            //logMessage('WebSocket not connected. Please wait...');

        }
    } else {
        console.log('Please enter a message');
    }
}

//connectWebSocket()


listenToMqtt()