import axios from 'axios';
import { config } from '../constants/config';
import { getItem } from '../utils/storage';
import apiClient from './client';
import { AuthResponse, LoginCredentials, RegisterData, User, PasswordChangeData } from '../types/auth.types';

// Create a separate axios instance for auth that doesn't use the interceptor
const authAxios = axios.create({
  baseURL: config.apiUrl,
  timeout: config.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    // Removed 'X-Requested-With' - triggers preflight requests
  },
});

// Add request interceptor for language only (no auth token for login/register)
authAxios.interceptors.request.use(
  async (config) => {
    // For login/register POST requests, we need Content-Type: application/json
    // which triggers preflight - this is unavoidable for JSON POST requests
    // We keep headers minimal
    const language = (await getItem('language')) || 'en';
    if (config.headers) {
      config.headers['Accept-Language'] = language;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authApi = {
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await authAxios.post<AuthResponse>('/register', data);
    return response.data;
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await authAxios.post<AuthResponse>('/login', credentials);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/logout', {});
  },

  getCurrentUser: async (): Promise<User> => {
    // Use /me endpoint for getting current user
    const response = await authAxios.get<{ success: boolean; data: { user: User } }>('/me');
    return (response.data as any).data.user;
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<{ success: boolean; data: User }>('/user/profile');
    return (response as any).data;
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await apiClient.put<{ success: boolean; message: string; data: User }>('/user/profile', data);
    return (response as any).data;
  },

  changePassword: async (data: PasswordChangeData): Promise<void> => {
    await apiClient.put('/user/password', data);
  },

  refreshToken: async (): Promise<AuthResponse> => {
    // Refresh token needs auth, so use apiClient but handle response differently
    const axios = require('axios').default;
    const token = await getItem('auth_token');
    const language = await getItem('language') || 'en';
    const response = await axios.post(`${config.apiUrl}/refresh`, {}, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Accept-Language': language,
        'Authorization': token ? `Bearer ${token}` : undefined,
      },
    });
    return response.data as AuthResponse;
  },
};

