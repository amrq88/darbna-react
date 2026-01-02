import axios, { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { getItem, removeItem } from '../utils/storage';
import { config } from '../constants/config';
import { store } from '../store';
import { logout } from '../store/slices/authSlice';

const apiClient = axios.create({
  baseURL: config.apiUrl,
  timeout: config.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    // Removed 'X-Requested-With' - not needed and triggers preflight requests
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const method = config.method?.toLowerCase() || '';
    const isGetRequest = method === 'get';
    
    // Get language
    const language = (await getItem('language') || 'en');
    
    // For GET requests: Use query parameter only (no headers) to avoid preflight
    // For POST/PUT: Headers are needed, but we'll minimize them
    if (isGetRequest) {
      // Add language as query parameter only (no headers for GET to avoid preflight)
      if (config.params) {
        config.params.lang = language;
      } else {
        config.params = { lang: language };
      }
      // Don't set Accept-Language header for GET requests to keep them "simple"
    } else {
      // For POST/PUT, we need headers but minimize them
      if (config.headers) {
        config.headers['Accept-Language'] = language;
      }
    }

    // Only add Authorization header when token exists
    // Note: Authorization header triggers preflight, but it's required for auth
    const token = await getItem('auth_token');
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const url = response.config.url || '';
    const method = response.config.method?.toLowerCase() || '';
    
    // Handle single item GET endpoints (e.g., /contents/1, /categories/1)
    if (method === 'get' && url.match(/\/(contents|categories)\/\d+$/)) {
      // Extract nested data if it exists, otherwise return data
      return response.data?.data || response.data || response;
    }
    
    // Handle categories list endpoint - returns {data: [...]} (not paginated)
    if (method === 'get' && url.includes('/categories') && !url.includes('/categories/')) {
      // Categories endpoint returns {data: [...]}, extract the array
      return response.data?.data || response.data || [];
    }
    
    // Handle contents list endpoint - returns {data: [...], links: {...}, meta: {...}} (paginated)
    if (method === 'get' && url.includes('/contents') && !url.includes('/contents/')) {
      // Contents endpoint returns paginated response with links and meta
      return response.data;
    }
    
    // Handle favorites endpoint - returns {success: true, data: {data: [...], ...}}
    if (method === 'get' && url.includes('/user/favorites')) {
      // Return full response.data which includes {success: true, data: {data: [...], ...}}
      return response.data;
    }
    
    // Handle POST/PUT endpoints that return {success: true, data: {...}}
    // (e.g., /contents/{id}/favorite, /contents/{id}/rate)
    if ((method === 'post' || method === 'put') && response.data?.success !== undefined) {
      // Return full response.data for success responses
      return response.data;
    }
    
    // For other endpoints, extract nested data if it exists
    return response.data?.data || response.data || response;
  },
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Clear auth and logout
      await removeItem('auth_token');
      await removeItem('user');
      store.dispatch(logout());
    }

    // Handle network errors
    if (!error.response) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }

    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timed out. Please try again.'));
    }

    // Handle validation errors (422)
    if (error.response.status === 422) {
      return Promise.reject(error.response.data);
    }

    // Handle server errors (500)
    if (error.response.status >= 500) {
      return Promise.reject(new Error('Server error. Please try again later.'));
    }

    return Promise.reject(error);
  }
);

export default apiClient;

