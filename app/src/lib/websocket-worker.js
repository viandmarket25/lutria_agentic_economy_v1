// worker.js




let ws;
let reconnectInterval;
let heartbeatInterval;
let connected = false;
let clientId
let token

/*
let methods = ["log", "debug", "warn", "info", " error"];
for(var i=0;i<methods.length;i++){
    console[methods[i]] = ()=>{};
}
*/


// :::::::::::::::::: worker message
self.onmessage = function (event) {
    //console.log(event.data)
    switch (event.data.topic) {
        case 'ai-history-request':
            transmit(
                JSON.stringify({
                    topic: clientId,
                    signalType: event.data.topic, 
                    text:event.data.text
                }) 
            );

            console.log('transmitted !', event.data.topic)
            break;

        case 'worker':
            console.log('new worker message: >>')
            //sendWorkerArrBuff(msg.data.aBuf)
            sendMessage(event.data)
            break;
        case 'jwt-token':
            console.log('jwt token received: ', event.data.text)
            // ::::::::::: set the token
            token = event.data.text
            // ::::::::::: after setting token, connect to websocket
            connectWebSocket()

        default:
            console.log('incoming worker message')
            break;
            //throw 'no aTopic on incoming message to ChromeWorker';
    }
}



const connectWebSocket = async  () => {

    try{

        const initSocket = async () =>{
            return new Promise(( resolve, reject )=>{
                console.error = ()=>{ }
                ws = new WebSocket('ws://localhost:9070')
                resolve()
            })
        }
        try{
            await initSocket();
        }catch(error){
            console.log('could not connect to websocket', error)
        }

        ws.onopen = function(event) {
            console.log('connecting...')
        };
     
        ws.onmessage = function(event) {
             const message = JSON.parse(event.data);
             //console.log(message)
            // logMessage(event.data);
             switch (message.signalType) {
                 case 'pong':
                     // Reset the heartbeat if a pong is received
                     resetHeartbeat();
                     break;
                 case 'auth-request':
                     // :::::::: send jwt token for auth     
                     ws.send(JSON.stringify(
                         { 
                             signalType: 'auth-token', 
                             //clientId: clientId,
                             token:token,
                             text:'client intro  : token 🔐',
                         }
                     ));                     
                     break;
                 case 'auth-ack':
                     // :::::::: at this point we are authorized, save client id for further requests
                     clientId = message.clientId;   
                     console.log('my socket id: ', clientId)  
                     ws.send(JSON.stringify(
                         { 
                             signalType: 'message',           
                             clientId: clientId,
                             text:'okay, thank you for accepting my friendship 👍🏼',
                         }
                     ));                 
     
                     self.postMessage({
                         topic:'connect',
                         signalType:'connect',
                         text:'Connected to WebSocket server'
                     });
                     console.log('connected :>>>>')
                     connected = true;
                     if( reconnectInterval ){
                         clearInterval( reconnectInterval );
                     }
                     //clearInterval(reconnectInterval);
                     startHeartbeat(); // Start heartbeat checks
             
                     break;
                 case 'message':
                     self.postMessage(message);
                     break;
                 case 'content':
                 case 'question-response':
                     self.postMessage(message);
                     break;
                     
                 case 'ai-history':
                     self.postMessage(message);
                     break;
                 default:
                 //console.log('Unknown message type:', receivedMessage.signalType);
             }
             //self.postMessage(event.data);
         };
     
         ws.onerror = function(error) {
            // logMessage('WebSocket error: ' + error);
            //console.log('WebSocket error:', error);
         };
     
         ws.onclose = function(event) {
            connected = false;
     
             /*
             console.log('WebSocket connection closed. Attempting to reconnect...');
             connected = false;
             if (!reconnectInterval) {
                 reconnectInterval = setInterval(() => {
                     if (!connected) connectWebSocket();
                 }, 5000); // Try reconnecting every 5 seconds
             }
             */
     
     
     
         };
     



        
/*
        ws = new WebSocket('ws://localhost:9070').then(()=>{

        })
*/


    }catch( error ){
        console.log('could not connect to websocket', error)
    }
    




}

const startReconnect = () => {
    if (! connected ) {
        console.log('reconnecting >> ')
        reconnectInterval = setInterval(() => {
            if (!connected){ 
                connectWebSocket();
                
            }else{
            }
        }, 5000); // Try reconnecting every 5 seconds
    }else{
        console.log('not reconnecting >')
        connected = false
        clearInterval(reconnectInterval);
        // return ;
        startHeartbeat()  
        return;


    }
};

const startHeartbeat = () => {
    heartbeatInterval = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
            try{
                ws.send(JSON.stringify({ signalType: 'ping' }));
            }catch(error){
                connected = false
                console.log('could not ping', error)
            }
        } else {
            connected = false
            self.postMessage(  {
                topic:'disconnect',
                text:'server disconnected'
            });
            console.log('invalid state reconnecting?//')
            clearInterval(heartbeatInterval);
            
            try{
                // :::::: reconnect
                startReconnect();
            }catch( error ){
                console.log('error trying to reconnect', error)
            }
        }
    }, 6500); // Ping every 10 seconds
};

const resetHeartbeat = () => {
    clearInterval(heartbeatInterval);
    startHeartbeat();
};


const transmit = (message) =>{
    if (message) {
        if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(message);
        }
    }
}
// :::::::::::::::: send message to backend socket server
const sendMessage = (message) =>{
    //const messageInput = document.getElementById('messageInput');
    //const message = messageInput.value.trim();
    console.log('message >', message )
    if (message) {
        if (ws && ws.readyState === WebSocket.OPEN) {
            let messageOut = JSON.stringify({
                topic: clientId,
                signalType: message.data.signalType,  //'question', 
                //text: message ,
                data: message.data,
            })    
            console.log('message out: >>', messageOut  )
            ws.send(messageOut);
        } else {
            //logMessage('WebSocket not connected. Please wait...');
        }
    } else {
        alert('Please enter a message');
    }
}
// ::::::::: request jwt token, then set it and connect websocket

self.postMessage(  {
    topic:'jwt-token-request',
    text:'asking for jwt token'
});
