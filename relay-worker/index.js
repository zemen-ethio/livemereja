// livemereja-relay — realtime room relay for the Live Translator.
// Device A (sender) publishes transcripts; Device B (receiver) listens.
// Uses a Durable Object per room with WebSocket hibernation.

const ROOM_RE = /^\/room\/([A-Za-z0-9_-]{4,40})\/ws$/;
const MAX_HISTORY = 60;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/' || url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true, service: 'livemereja-relay' }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const match = url.pathname.match(ROOM_RE);
    if (!match) {
      return new Response('Not found', { status: 404 });
    }

    const roomId = match[1].toUpperCase();
    const id = env.ROOMS.idFromName(roomId);
    const stub = env.ROOMS.get(id);
    return stub.fetch(request);
  }
};

export class Room {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426 });
    }

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];

    this.state.acceptWebSocket(server);

    // Send recent history so a late-joining device sees context.
    try {
      const history = (await this.state.storage.get('history')) || [];
      server.send(JSON.stringify({ type: 'history', items: history }));
    } catch (e) {
      // ignore
    }

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    let data;
    try {
      data = JSON.parse(message);
    } catch (e) {
      return;
    }

    if (!data || typeof data !== 'object') return;

    if (data.type === 'ping') {
      try { ws.send(JSON.stringify({ type: 'pong', ts: Date.now() })); } catch (e) {}
      return;
    }

    if (data.type === 'msg') {
      const payload = data.payload || {};
      const item = {
        id: crypto.randomUUID(),
        ts: Date.now(),
        original: String(payload.original || '').slice(0, 4000),
        english: String(payload.english || '').slice(0, 4000),
        amharic: String(payload.amharic || '').slice(0, 4000),
        detected: String(payload.detected || '').slice(0, 40)
      };
      if (!item.original && !item.english && !item.amharic) return;

      let history = (await this.state.storage.get('history')) || [];
      history.push(item);
      if (history.length > MAX_HISTORY) history = history.slice(history.length - MAX_HISTORY);
      await this.state.storage.put('history', history);

      const out = JSON.stringify({ type: 'msg', item });
      for (const socket of this.state.getWebSockets()) {
        try { socket.send(out); } catch (e) {}
      }
    }
  }

  async webSocketClose(ws, code, reason, wasClean) {
    try { ws.close(code, reason); } catch (e) {}
  }

  async webSocketError(ws) {
    try { ws.close(1011, 'error'); } catch (e) {}
  }
}
