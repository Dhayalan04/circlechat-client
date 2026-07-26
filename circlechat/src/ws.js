export function createWebSocket(onEvent, onOpen, onClose, onError) {
  const WS_URL = import.meta.env.VITE_WS_URL || `ws://localhost:4000`;
  const ws = new WebSocket(WS_URL);

  ws.addEventListener('open', () => {
    onOpen && onOpen();
  });

  ws.addEventListener('message', (ev) => {
    try {
      const data = JSON.parse(ev.data);
      onEvent && onEvent(data);
    } catch (e) {
      console.error('Invalid websocket message', e);
    }
  });

  ws.addEventListener('close', () => onClose && onClose());
  ws.addEventListener('error', (err) => onError && onError(err));

  return ws;
}
