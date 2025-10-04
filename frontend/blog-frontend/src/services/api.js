// src/services/api.js
import axios from 'axios';

// Create an axios instance with your backend's base URL
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

// Use an interceptor to automatically add the auth token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;