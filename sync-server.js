import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

console.log('RUSH ZONE - Local Sync Server running on ws://localhost:8080');

wss.on('connection', (ws) => {
  console.log('New client connected.');

  ws.on('message', (message) => {
    console.log('Received payload:', message.toString());
    
    // Broadcast the message to all connected clients (except the sender if needed, but here we broadcast to all)
    wss.clients.forEach((client) => {
      if (client.readyState === 1 /* WebSocket.OPEN */) {
        client.send(message.toString());
      }
    });
  });

  ws.on('close', () => {
    console.log('Client disconnected.');
  });
});
