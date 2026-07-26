import { useEffect, useState, useRef } from 'react';
import { fetchMessages, createMessage, replyToMessage, deleteMessage } from './api/messages';
import { createWebSocket } from './ws';
import MessageItem from './components/MessageItem';

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [status, setStatus] = useState('connecting');
  const wsRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    (async () => {
      const data = await fetchMessages();
      setMessages(data);
      // scroll to bottom
      setTimeout(() => listRef.current && (listRef.current.scrollTop = listRef.current.scrollHeight), 50);
    })();

    const ws = createWebSocket(
      (ev) => {
        if (ev.type === 'message:created') {
          setMessages((m) => [...m, ev.payload]);
        } else if (ev.type === 'message:replied') {
          setMessages((m) => m.map((msg) => (msg._id === ev.payload._id ? ev.payload : msg)));
        } else if (ev.type === 'message:deleted') {
          setMessages((m) => m.filter((msg) => msg._id !== ev.payload.id));
        }
      },
      () => setStatus('connected'),
      () => setStatus('disconnected'),
      () => setStatus('error')
    );

    wsRef.current = ws;
    return () => {
      try {
        ws.close();
      } catch (e) {}
    };
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await createMessage(text.trim());
      setText('');
    } catch (err) {
      console.error(err);
      alert('Send failed');
    }
  };

  const handleReply = async (id, replyText) => {
    try {
      await replyToMessage(id, replyText);
    } catch (err) {
      console.error(err);
      alert('Reply failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    try {
      await deleteMessage(id);
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <header className="bg-gradient-to-r from-purple-700 to-indigo-700 p-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">CircleChat</h1>
          <div className="text-sm text-gray-200">Status: {status}</div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full p-4 flex flex-col gap-4">
        <div ref={listRef} className="space-y-3 overflow-auto" style={{ maxHeight: '60vh' }}>
          {messages.map((msg) => (
            <MessageItem key={msg._id} message={msg} onReply={handleReply} onDelete={handleDelete} />
          ))}
        </div>

        <form onSubmit={handleSend} className="mt-2 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Say something to the circle..."
            className="flex-1 p-3 rounded bg-gray-800 border border-gray-700 text-white"
          />
          <button className="px-4 py-2 bg-indigo-600 rounded">Send</button>
        </form>
      </main>

      <footer className="p-3 text-center text-xs text-gray-400">Anonymous group chat • Messages are anonymous</footer>
    </div>
  );
}

export default App;