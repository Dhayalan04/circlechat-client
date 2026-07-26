import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const fetchMessages = async () => {
  const res = await axios.get(`${BASE}/messages`);
  return res.data;
};

export const createMessage = async (text) => {
  const res = await axios.post(`${BASE}/messages`, { text });
  return res.data;
};

export const getMessage = async (id) => {
  const res = await axios.get(`${BASE}/messages/${id}`);
  return res.data;
};

export const deleteMessage = async (id) => {
  const res = await axios.delete(`${BASE}/messages/${id}`);
  return res.data;
};

export const replyToMessage = async (id, text) => {
  const res = await axios.post(`${BASE}/messages/${id}/replies`, { text });
  return res.data;
};
