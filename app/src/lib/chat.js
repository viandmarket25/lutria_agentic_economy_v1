
let worker = new Worker('/src/lib/websocket-worker.js')

import config from '../services/config.js'
const BASE_URL = config.domain;
/**
 * 
 * @param {*} cookieName 
 * @returns 
 */
let getCookie = (cookieName) => {
  const name = cookieName + "=";
  const cDecoded = decodeURIComponent(document.cookie); //to be careful
  const cArr = cDecoded.split("; ");
  let result;
  cArr.forEach((val) => {
    if (val.indexOf(name) === 0) result = val.substring(name.length);
  });
  return result;
};
  
let token
if (typeof getCookie(config.cookie) === 'undefined') {
  console.log('The variable is undefined.');
} else {
  token=JSON.parse(getCookie(config.cookie)).token
}



//let worker
console.log(worker)
const messageChunks = [];
// Create a new ReadableStream
// Create a new ReadableStream
let messageBubble
let StreamController
const stream = new ReadableStream({
    start(controller) {
        // Manually enqueue data into the stream
        StreamController = controller
    }
});
// Create a reader for the stream
const reader = stream.getReader();
// Function to read from the stream and log the data






// ::::::::::::: listen to websocket worker messages
worker.onmessage = (event) =>{

    // :::::::: if message is token request, send token
    if(event.data.topic == 'jwt-token-request'){
        worker.postMessage(
            {
                topic:'jwt-token',
                text:token
            }
        );
    }else{
        // ::::::::::::::: when its not jwt request then you can send to stream
        let message = event.data;
        console.log('got worker message: >>>',message)
        // :::::::::: when a new message arrives, add it to the stream
        StreamController.enqueue(event.data);

    }

   
}


function sendMessage(text) {
    console.log('send text',text,  worker.postMessage)
    worker.postMessage(
        {
            topic:'worker',
            text:text
        }
        
    );
}

// Connect WebSocket on page load
//connectWebSocket();

/*
let ChatAgent={
    //logMessage,
    StreamController:StreamController,
    sendMessage:sendMessage,
    reader :reader 

}
*/

export default{
    //logMessage,
    StreamController,
    sendMessage,
    reader 

}



