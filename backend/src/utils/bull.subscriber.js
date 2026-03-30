import baseUrl from '../../base-url.js';
import chalk from "chalk";
const MAX_SUB = 2;
const post = ( worker, channel)=>{
  for( let i=0; i< MAX_SUB; i++){
    worker.postMessage({ channel:`${channel}${(i+1)}` });
  }
}
const subscribe = ( worker, channel , callback ) =>{
  worker.on('message', (message) => {
      if ( message.type === 'message'  ) {
        const data = JSON.parse(message.data);
        callback(data);
      }
  });
  post( worker, channel ) // subscribe to all 10 queues
}
export { subscribe };