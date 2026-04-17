import axios from 'axios';
import { AuthResponse, Department, QueueItem } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authService = {
  signup: async (name: string, email: string, password: string, role: string = 'patient') => {
    const response = await api.post<AuthResponse>('/auth/signup', { name, email, password, role });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  refreshUser: async () => {
    const response = await api.get('/auth/me');
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data.user;
  },
};

// Departments
export const departmentService = {
  getDepartments: async () => {
    const response = await api.get<Department[]>('/departments');
    return response.data;
  },

  createDepartment: async (name: string, description: string) => {
    const response = await api.post<Department>('/departments', { name, description });
    return response.data;
  },

  addDoctorToDepartment: async (email: string, departmentId: string) => {
    const response = await api.post('/departments/doctors', { email, departmentId });
    return response.data;
  },
};

// Queue
export const queueService = {
  joinQueue: async (departmentId: string) => {
    const response = await api.post<QueueItem>('/queue/join', { departmentId });
    return response.data;
  },

  getQueueByDepartment: async (departmentId: string) => {
    const response = await api.get<QueueItem[]>(`/queue/${departmentId}`);
    return response.data;
  },

  getQueuePosition: async (patientId: string, departmentId: string) => {
    const response = await api.get<QueueItem>(`/queue/${patientId}/${departmentId}`);
    return response.data;
  },

  servePatient: async (queueId: string) => {
    const response = await api.post(`/queue/${queueId}/serve`, {});
    return response.data;
  },
};

// Admin
export const adminService = {
  getAllDoctors: async () => {
    const response = await api.get('/admin/doctors');
    return response.data;
  },

  getAllAppointments: async () => {
    const response = await api.get('/admin/appointments');
    return response.data;
  },

  getQueueAdmin: async (departmentId: string) => {
    const response = await api.get(`/admin/queue/${departmentId}`);
    return response.data;
  },

  updateQueueStatus: async (queueId: string, status: string) => {
    const response = await api.put(`/admin/queue/${queueId}`, { status });
    return response.data;
  },
};

export default api;
