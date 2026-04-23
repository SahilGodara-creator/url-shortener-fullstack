import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const shortenUrl = async (data) => {
  const response = await api.post('/url/shorten', data);
  return response.data;
};

export const getUrlHistory = async () => {
  const response = await api.get('/url/history');
  return response.data;
};

export default api;
