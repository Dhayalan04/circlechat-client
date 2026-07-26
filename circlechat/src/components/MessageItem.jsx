import { useState } from 'react';

export default function MessageItem({ message, onReply, onDelete }) {
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const submitReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    await onReply(message._id, replyText.trim());
    setReplyText('');
    setReplying(false);
  };

  return (
    <div className="bg-gray-800 rounded-md p-4 shadow-sm">
      <div className="flex justify-between items-start gap-4">
        <div>
          <div className="text-gray-100">{message.text}</div>
          <div className="text-xs text-gray-400 mt-2">{new Date(message.createdAt).toLocaleString()}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button className="text-sm text-blue-400" onClick={() => setReplying((s) => !s)}>
            Reply
          </button>
          <button className="text-sm text-red-400" onClick={() => onDelete(message._id)}>
            Delete
          </button>
        </div>
      </div>

      {message.replies && message.replies.length > 0 && (
        <div className="mt-3 space-y-2">
          {message.replies.map((r) => (
            <div key={r._id} className="bg-gray-700 p-2 rounded">
              <div className="text-gray-200">{r.text}</div>
              <div className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}

      {replying && (
        <form onSubmit={submitReply} className="mt-3 flex gap-2">
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="flex-1 p-2 rounded bg-gray-900 border border-gray-700 text-white"
            placeholder="Write a reply..."
          />
          <button className="px-3 py-2 bg-blue-500 rounded text-white">Send</button>
        </form>
      )}
    </div>
  );
}
