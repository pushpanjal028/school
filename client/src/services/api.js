import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
};

// School
export const schoolAPI = {
  getInfo: () => api.get('/school/info'),
  getPrincipal: () => api.get('/school/principal'),
};

// Gallery
export const galleryAPI = {
  getAll: () => api.get('/gallery/all'),
  getByCategory: (category) => api.get(`/gallery/category/${category}`),
};

// Contact
export const contactAPI = {
  submit: (data) => api.post('/contact/submit', data),
  getAll: () => api.get('/contact/all'),
};

// Admin
export const adminAPI = {
  getContacts: () => api.get('/admin/contacts'),
  getAdmissions: () => api.get('/admin/admissions'),
  updateAdmissionStatus: (id, status) => api.put(`/admin/admissions/${id}`, { status }),
};

export default api;