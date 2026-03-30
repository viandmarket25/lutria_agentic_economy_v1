import baseUrl from '../base-url.js';
import chalk from "chalk";
// import uws from 'uWebSockets.js';
import uws from '../micro.websockets.js-20.52.0/uws.js'
import Redis from 'ioredis';
import { publish } from '../src/utils/bull.producer.js';
import { subscribe } from '../src/utils/bull.subscriber.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { mode, env, envProcess } from '../mode.js';
import { Worker } from 'worker_threads';
const bufferWorker = new Worker(baseUrl + '/src/utils/worker.js');
const bullmqWorker = new Worker(baseUrl + '/src/utils/worker.bullmq.js');
const systemWorker = new Worker(baseUrl + '/src/utils/worker.system-messages.js');
const eventId = new Map();
let MONITOR_TOPIC = '';
import { REDIS_INSTANCE, REDIS_CONFIG } from '../src/database/redis.js';
import strategyCodeSchema from '../src/store/schemas/schemas.strategy_code.js';
import BacktestingStore from '../src/stores/stores.backtesting.js';
import Ohlcv from '../src/utils/ohlcv.js';
const OHLCV = new Ohlcv();
//console.log( REDIS_INSTANCE , REDIS_CONFIG )
import signals from './signals.js';
import './agentic.signals.js';
const socketServer = uws.App();
import { upgrade } from './upgrade.js'
import { signWalletUser } from './sign.user.js'
const port = 85;
/***
 [
  'sendFirstFragment',
  'sendFragment',
  'sendLastFragment',
  'send',
  'end',
  'close',
  'getBufferedAmount',
  'getRemoteAddress',
  'subscribe',
  'unsubscribe',
  'publish',
  'cork',
  'ping',
  'getRemoteAddressAsText',
  'isSubscribed',
  'getTopics',
  'constructor'
]
***/

// REDIS_INSTANCE; //

const redis = REDIS_INSTANCE;
const JWT_KEY = envProcess.parsed.JWT_KEY;
const hashSlot = (key) => {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = ((hash << 5) - hash) + key.charCodeAt(i);
    hash |= 0; // Convert to 32-bit integer
  }
  return Math.abs(hash % 16384); // Use 16384 as the number of hash slots
};

const consistentHash = (key) => {
  const slot = hashSlot(key);
  const slotStr = slot.toString();
  const prefix = 'connectedSockets:';
  const hashKey = prefix + slotStr.padStart(5, '0');
  return hashKey;
};

const UWSClients = new Map();
const generateSocketId = () => {
  const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let socketId = '';
  // Add alphanumeric characters and numbers to the socket ID
  for (let i = 0; i < 8; i++) {
    socketId += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  // Add current date and time to the socket ID
  const now = new Date();
  const timestamp = now.getTime(); // Get current timestamp
  socketId += timestamp.toString(); // Append timestamp to socket ID
  return socketId;
}

const decryptToken = (token) => {
  try {
    return jwt.verify(token, JWT_KEY);
  } catch (error) {
    console.error('Error decoding token:', error);
    return false;
  }
};

const cleanupRedisClients = async () => {
  try {
    const channels = await redis.keys('channel:*:clients');
    const clientKeys = await redis.keys('client:*');
    const bullKeys = await redis.keys('bull:*');
    const pipeline = redis.pipeline();
    if (channels.length > 0) {
      pipeline.del(channels);
    }
    if (clientKeys.length > 0) {
      pipeline.del(clientKeys);
    }
    if (bullKeys.length > 0) {
      pipeline.del(bullKeys);
    }
    await pipeline.exec();
  } catch (error) {
    console.log(error)
  }
};

const addClient = async (channel, clientId, ws, data) => {
  await redis.sadd(`channel:${channel}:clients`, clientId);
  await redis.hset(`client:${clientId}`, 'channel', channel);
  UWSClients.set(clientId, { ws: ws, channel: channel, data: data })
  //console.log('UWSClients.get(clientId) >>', UWSClients )
  //WorkerActionClient('set')
};

const removeClient = async (clientId) => {
  const channel = await redis.hget(`client:${clientId}`, 'channel');
  if (channel) {
    await redis.srem(`channel:${channel}:clients`, clientId);
  }
  await redis.del(`client:${clientId}`);
  //await removeClientSocketFromRedis(clientId);
  UWSClients.delete(clientId);
  console.log('🛑 ws x >', '✳️ clients :', UWSClients.size)
};

const broadcast = async (client, message) => {
  //console.log('broadcast', client, message)
  //await manageClients( client ); 
  // ::::::::: retrieve channel
  try {
    let clientInfo = UWSClients.get(client) // await getClientSocketFromRedis( client );
    let clients = []
    if (clientInfo && typeof clientInfo.channel !== 'undefined') {
      clients = await redis.smembers(`channel:${clientInfo.channel}:clients`);
      clients = clients.reverse()
      console.log(chalk.bgGreen(`${clientInfo.channel} |`), '📳', clients.length)
      for (let i = 0; i < clients.length; i++) {
        //const info = await getClientSocketFromRedis( clients[i]);
        let info = UWSClients.get(clients[i])  // await getClientSocketFromRedis( clients[i] )
        if (typeof info !== 'undefined') {
          let WSClient = info.ws;
          // ::::::::: error and validity checks, then send
          try {
            // Perform additional cleanup or error handling if needed
            WSClient.send(message, false, false);
            console.log(chalk.bgCyanBright(' UI 💬 '))
            // trying to free the memory
            message = null;
          } catch (error) {
          }
        }
      }
    }
  } catch (error) {
    console.log('error: >>', error)
  }
};

const StartSocketServer = () => {
  cleanupRedisClients().then(() => {
    console.log('<< REDIS .> >>');
  });
  let benchmarkClients = new Map()
  // :::::::::::::
  let clientmsgCount = 0
  let clientsCount = 0
  socketServer.ws('/*', {
    upgrade: (res, req, context)=>{
      return upgrade( res, req, context );
    },
    idleTimeout: 32,
    maxBackpressure: 1024,
    maxPayloadLength: 105012,
    open:async (ws) => {
      console.log(ws, Object.keys(ws))
      console.log( await signWalletUser(ws) )
      // :::::::::::::
      console.log('benchmark clients: ', benchmarkClients.size)
      clientsCount += 1
      benchmarkClients.set(clientsCount, ws)
      ws['clientId'] = clientsCount

      // :::::::::::::
      ws.send(JSON.stringify({
        signalType: 'auth-request',
        text: 'Provide auth or be disconnected',
      }));
      // ============
      //ws.close()
    },

    message: async (ws, message, isBinary) => {
      let msg = {} // = JSON.parse(Buffer.from(message).toString());
      let parsed = 0;
      try {
        msg = JSON.parse(Buffer.from(message).toString());
        parsed = 1
      } catch (error) {
        console.log(error)

      }
      console.log('new msg: >>', msg)
      if (parsed) {
        switch (msg.signalType) {
          case 'ping':
            let date = new Date()
            //console.log(`ping - 🕣${date.getMinutes() }:${ date.getSeconds() }  ` );                  
            ws.send(JSON.stringify({
              signalType: 'pong',
              text: 'papa is here >/',
            }));
            break;
          case 'auth-id':
            // ======== asking for an auth id
            // ======== expecting wallet address, to receive token
            console.log('>>> auth id request', ws);
            const wdata = await signWalletUser(ws);
            console.log('vtoken >>>>', wdata )
            ws.send(JSON.stringify({
              signalType: 'auth-id',
              text: 'Save your auth id, use it for connection',
              data: wdata,
            }));
            break;
          case 'auth-token':
            const token = decryptToken(msg.token);
            if (token) {
              //const clientId = 'S_ID:'+ generateSocketId()+ Math.random().toString(36).substring(7); 
              console.log('user token: ', token)
              const clientId = 'S_ID:' + generateSocketId() + Math.random().toString(36).substring(7);  // generateSocketId();
              ws['clientId'] = clientId;
              const data = {
                ...token
              }
              console.log('data>>', data)
              await addClient(token.channel, clientId, ws, data);
              ws.send(JSON.stringify({
                signalType: 'auth-ack',
                clientId: clientId,
                text: 'Connection verified 👌',
              }));
              MONITOR_TOPIC = clientId; //token.channel;
              console.log('✳️ clients :', UWSClients.size)
              //let tt = connectedSockets.get( clientId )     
              //console.log( Object.entries( ws ), Object.getOwnPropertyNames(Object.getPrototypeOf( ws) ) )
            } else {
              ws.close();
            }
            break;
          case 'test':
            ws.send(JSON.stringify({
              signalType: 'test',
              text: 'signal is good 👋🏼',
            }));
            break;
          case 'message':
          case 'question':
            break;
          default:
            publish(JSON.stringify(msg), 'messageQueue')
            break;
          //console.log('Unknown message type:', msg.signalType);
        }
      }
    },
    close: (ws) => {
      // ::::::::::: on client disconnect, remove the client, keep connections light
      removeClient(ws['clientId']);
      //benchmarkClients.delete(ws['clientId'] )
      //console.log('benchmark clients: ', benchmarkClients.size)
    },
  }).listen(port, (listenSocket) => {
    if (listenSocket) {
      console.log(`<< WS PORT >> ${port}`);
      // initialize signals handler
      signals.init(redis, broadcast, UWSClients, MONITOR_TOPIC);
      subscribe(systemWorker, 'messageQueue', (data) => {
        // when system receives a message
        //console.log(chalk.red(`messageQueue\n`), data)
        // we check if its a publish or subscribe by checking if has data in it ✅
        // typeof data.data.data !=='undefined' 
        //console.log( Object.keys(data.data).length  )
        //if( Object.keys(data.data).length >1 ){
        console.log(data)
        signals.handle(data, UWSClients); //
        //}
      })
    } else {
      console.log('Failed to listen on port ' + port);
    }
  });

  // Log the number of connected clients every 5 minutes (adjust the interval as needed)
  // setInterval( ()=>{ 

  //   //console.log('....')
  // }, 10 * 60 * 1)
};

export { StartSocketServer };
