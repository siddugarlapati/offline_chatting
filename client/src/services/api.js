import axios from 'axios';
import { useAuthStore } from '../store/authStore';

// API URL must come from environment variable
const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.error('VITE_API_URL environment variable is not set');
}

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data)
};

export const userAPI = {
  getMe: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/profile', data),
  addFriend: (friendCode) => api.post('/users/friends/add', { friendCode }),
  getFriends: () => api.get('/users/friends')
};

export const messageAPI = {
  sendMessage: (data) => api.post('/messages', data),
  getConversation: (userId, params) => api.get(`/messages/conversation/${userId}`, { params }),
  markAsRead: (messageId) => api.put(`/messages/${messageId}/read`),
  uploadMedia: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/messages/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
};

export default api;
