import { parentPort } from 'worker_threads';

class WebSocketBuffer {
  constructor(size) {
    this.buffer = new Array(size);
    this.size = size;
    this.start = 0;
    this.end = 0;
    this.count = 0;
  }

  // Add a WebSocket client to the buffer
  set(clientId, ws) {
    const client = { clientId, ws };
    this.buffer[this.end] = client;
    this.end = (this.end + 1) % this.size;
    if (this.count === this.size) {
      this.start = (this.start + 1) % this.size; // Overwrite if buffer is full
    } else {
      this.count++;
    }
  }

  // Get WebSocket client by clientId
  get(clientId) {
    for (let i = 0; i < this.count; i++) {
      const index = (this.start + i) % this.size;
      const client = this.buffer[index];
      if (client && client.clientId === clientId) {
        return client.ws;
      }
    }
    return null;
  }

  // Delete WebSocket client by clientId
  delete(clientId) {
    for (let i = 0; i < this.count; i++) {
      const index = (this.start + i) % this.size;
      if (this.buffer[index] && this.buffer[index].clientId === clientId) {
        this.buffer[index] = null;
        if (index === this.start) {
          this.start = (this.start + 1) % this.size;
        }
        this.count--;
        return true;
      }
    }
    return false;
  }
}

// Create the buffer
const buffer = new WebSocketBuffer(100); // Example size: 100

// Handle messages from the main thread
parentPort.on('message', (message) => {
  const { action, clientId, ws, callbackId } = message;
  let result;

  switch (action) {
    case 'set':
      buffer.set(clientId, ws);
      result = true;
      break;
    case 'get':
      result = buffer.get(clientId);
      break;
    case 'delete':
      result = buffer.delete(clientId);
      break;
    default:
      result = null;
  }

  // Send the result back to the main thread
  parentPort.postMessage({ callbackId, result });
});
