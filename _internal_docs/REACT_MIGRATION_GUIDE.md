# React Migration Guide - Complete Implementation Prompts

This guide provides step-by-step instructions and complete prompts for rebuilding the Darbna mobile app with React.

## 📋 Table of Contents

1. [Project Setup](#project-setup)
2. [Project Structure](#project-structure)
3. [Core Services Implementation](#core-services-implementation)
4. [State Management Setup](#state-management-setup)
5. [Authentication Flow](#authentication-flow)
6. [Content Management](#content-management)
7. [Category System](#category-system)
8. [User Profile](#user-profile)
9. [Routing Configuration](#routing-configuration)
10. [UI Components](#ui-components)
11. [Internationalization](#internationalization)
12. [Storage & Caching](#storage--caching)
13. [Error Handling](#error-handling)
14. [Testing](#testing)

---

## 🚀 Project Setup

### Prompt 1: Initialize React Project

```
Create a new React Native project (or React with Capacitor) with TypeScript:

1. Initialize project:
   - For React Native: npx react-native init DarbnaMobile --template react-native-template-typescript
   - For React Web + Capacitor: npx create-react-app darbna-mobile --template typescript

2. Install core dependencies:
   - @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs (React Native)
   - react-router-dom (React Web)
   - @reduxjs/toolkit react-redux (State management)
   - axios (HTTP client)
   - @react-native-async-storage/async-storage (React Native storage)
   - @capacitor/storage (Capacitor storage)
   - react-i18next i18next (Internationalization)
   - react-hook-form (Form handling)
   - react-native-vector-icons (Icons for React Native)
   - @react-native-community/netinfo (Network status)

3. Create folder structure:
   - src/
     - api/ (API services)
     - components/ (Reusable components)
     - screens/ (Page components)
     - navigation/ (Navigation config)
     - store/ (Redux store)
     - hooks/ (Custom hooks)
     - utils/ (Utility functions)
     - types/ (TypeScript types)
     - constants/ (App constants)
     - i18n/ (Translation files)
```

---

## 📁 Project Structure

### Prompt 2: Create Complete Folder Structure

```
Create the following folder structure for the React app:

src/
├── api/
│   ├── client.ts          # Axios instance with interceptors
│   ├── auth.api.ts        # Authentication endpoints
│   ├── content.api.ts     # Content endpoints
│   ├── category.api.ts    # Category endpoints
│   └── user.api.ts        # User endpoints
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Loading.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── Card.tsx
│   ├── content/
│   │   ├── ContentCard.tsx
│   │   ├── ContentList.tsx
│   │   └── ContentDetail.tsx
│   ├── category/
│   │   ├── CategoryCard.tsx
│   │   └── CategoryGrid.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── TabBar.tsx
│       └── Container.tsx
├── screens/
│   ├── auth/
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── ForgotPasswordScreen.tsx
│   ├── home/
│   │   └── HomeScreen.tsx
│   ├── categories/
│   │   ├── CategoriesScreen.tsx
│   │   └── CategoryContentScreen.tsx
│   ├── content/
│   │   └── ContentDetailScreen.tsx
│   ├── favorites/
│   │   └── FavoritesScreen.tsx
│   ├── search/
│   │   └── SearchScreen.tsx
│   └── profile/
│       └── ProfileScreen.tsx
├── navigation/
│   ├── AppNavigator.tsx
│   ├── AuthNavigator.tsx
│   └── TabNavigator.tsx
├── store/
│   ├── index.ts
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── contentSlice.ts
│   │   ├── categorySlice.ts
│   │   └── userSlice.ts
│   └── hooks.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useContent.ts
│   ├── useCategory.ts
│   └── useStorage.ts
├── utils/
│   ├── storage.ts
│   ├── validation.ts
│   ├── formatting.ts
│   └── youtube.ts
├── types/
│   ├── auth.types.ts
│   ├── content.types.ts
│   ├── category.types.ts
│   └── user.types.ts
├── constants/
│   ├── api.ts
│   ├── routes.ts
│   └── config.ts
└── i18n/
    ├── index.ts
    ├── en.json
    └── ar.json
```

---

## 🔧 Core Services Implementation

### Prompt 3: API Client Setup

```typescript
// src/api/client.ts
Create an Axios instance with the following configuration:

1. Base URL: https://darbnaapp.com/api/v1
2. Default timeout: 5000ms (5 seconds)
3. Default headers:
   - Content-Type: application/json
   - Accept: application/json
   - X-Requested-With: XMLHttpRequest

4. Request interceptor:
   - Get language from storage/localStorage
   - Add Accept-Language and X-Language headers
   - Get auth token from storage
   - Add Authorization: Bearer {token} header if token exists

5. Response interceptor:
   - Handle 401 errors (logout user)
   - Handle 422 validation errors
   - Handle network errors
   - Return response.data if response has data property

6. Error handling:
   - Network errors: "Network error. Please check your connection."
   - Timeout errors: "Request timed out. Please try again."
   - 401 errors: Clear auth and redirect to login
   - 422 errors: Return validation errors
   - 500 errors: "Server error. Please try again later."

Example implementation:
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { getItem, removeItem } from '../utils/storage';
import { store } from '../store';
import { logout } from '../store/slices/authSlice';

const API_BASE_URL = 'https://darbnaapp.com/api/v1';
const API_TIMEOUT = 5000;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config) => {
    // Get language
    const language = await getItem('language') || 'en';
    config.headers['Accept-Language'] = language;
    config.headers['X-Language'] = language;

    // Get auth token
    const token = await getItem('auth_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Return data if response has data property
    return response.data?.data || response.data || response;
  },
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Clear auth and logout
      await removeItem('auth_token');
      await removeItem('user');
      store.dispatch(logout());
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
```

---

### Prompt 4: Authentication API

```typescript
// src/api/auth.api.ts
Create authentication API functions:

1. register(data: RegisterData): Promise<AuthResponse>
   - POST /register
   - Body: { name, email, password, password_confirmation, ... }
   - Returns: { success, message, data: { user, access_token, token_type } }

2. login(credentials: LoginCredentials): Promise<AuthResponse>
   - POST /login
   - Body: { email, password }
   - Returns: { success, message, data: { user, access_token, token_type } }
   - Note: This endpoint does NOT require auth header

3. logout(): Promise<void>
   - POST /logout
   - Requires: Authorization header

4. getProfile(): Promise<User>
   - GET /user/profile
   - Requires: Authorization header

5. updateProfile(data: Partial<User>): Promise<User>
   - PUT /user/profile
   - Requires: Authorization header

6. changePassword(data: PasswordChangeData): Promise<void>
   - PUT /user/password
   - Body: { current_password, password, password_confirmation }

7. refreshToken(): Promise<AuthResponse>
   - POST /refresh
   - Requires: Authorization header

Example:
import apiClient from './client';
import { AuthResponse, LoginCredentials, RegisterData, User } from '../types/auth.types';

export const authApi = {
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/register', data);
    return response;
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Login doesn't require auth header
    const response = await apiClient.post<AuthResponse>('/login', credentials, {
      headers: {
        Authorization: undefined, // Remove auth header for login
      },
    });
    return response;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/logout', {});
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<{ success: boolean; data: User }>('/user/profile');
    return response.data;
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await apiClient.put<{ success: boolean; message: string; data: User }>('/user/profile', data);
    return response.data;
  },

  changePassword: async (data: {
    current_password: string;
    password: string;
    password_confirmation: string;
  }): Promise<void> => {
    await apiClient.put('/user/password', data);
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/refresh', {});
    return response;
  },
};
```

---

### Prompt 5: Content API

```typescript
// src/api/content.api.ts
Create content API functions:

1. getContents(params: ContentParams): Promise<PaginatedResponse<Content>>
   - GET /contents
   - Query params: page, limit, category_id, search, content_type, is_featured, sort, order, lang

2. getContentById(id: string): Promise<Content>
   - GET /contents/{id}
   - Query params: lang

3. getFeaturedContent(limit: number): Promise<Content[]>
   - GET /contents?featured=1&limit={limit}

4. getRecentContent(limit: number): Promise<Content[]>
   - GET /contents?limit={limit}&sort=created_at&order=desc

5. searchContent(query: string, params?: ContentParams): Promise<PaginatedResponse<Content>>
   - GET /contents?search={query}

6. getContentByCategory(categoryId: string, limit: number, page: number): Promise<PaginatedResponse<Content>>
   - GET /contents?category_id={categoryId}&limit={limit}&page={page}

7. toggleFavorite(contentId: string): Promise<{ is_favorited: boolean }>
   - POST /contents/{id}/favorite

8. rateContent(contentId: string, rating: number, review?: string): Promise<RatingResponse>
   - POST /contents/{id}/rate
   - Body: { rating, review? }

9. recordView(contentId: string): Promise<void>
   - POST /contents/{id}/view

10. recordDownload(contentId: string): Promise<void>
    - POST /contents/{id}/download

11. downloadFile(contentId: string): Promise<Blob>
    - GET /contents/{id}/download
    - Response: File blob

12. getFavorites(limit: number, page: number): Promise<PaginatedResponse<Content>>
    - GET /user/favorites?limit={limit}&page={page}

13. getHistory(limit: number, page: number): Promise<PaginatedResponse<Content>>
    - GET /history?limit={limit}&page={page}

Example:
import apiClient from './client';
import { Content, ContentParams, PaginatedResponse, RatingResponse } from '../types/content.types';

export const contentApi = {
  getContents: async (params: ContentParams): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', { params });
    return response;
  },

  getContentById: async (id: string, lang?: string): Promise<Content> => {
    const params = lang ? { lang } : {};
    const response = await apiClient.get<{ data: Content }>(`/contents/${id}`, { params });
    return response.data;
  },

  getFeaturedContent: async (limit: number = 10): Promise<Content[]> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { featured: 1, limit, page: 1 },
    });
    return response.data || [];
  },

  getRecentContent: async (limit: number = 10): Promise<Content[]> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { limit, page: 1, sort: 'created_at', order: 'desc' },
    });
    return response.data || [];
  },

  searchContent: async (query: string, params?: ContentParams): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { search: query, ...params },
    });
    return response;
  },

  getContentByCategory: async (
    categoryId: string,
    limit: number = 20,
    page: number = 1
  ): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { category_id: categoryId, limit, page },
    });
    return response;
  },

  toggleFavorite: async (contentId: string): Promise<{ is_favorited: boolean }> => {
    const response = await apiClient.post<{ success: boolean; data: { is_favorited: boolean } }>(
      `/contents/${contentId}/favorite`,
      {}
    );
    return response.data;
  },

  rateContent: async (contentId: string, rating: number, review?: string): Promise<RatingResponse> => {
    const response = await apiClient.post<RatingResponse>(`/contents/${contentId}/rate`, {
      rating,
      review,
    });
    return response;
  },

  recordView: async (contentId: string): Promise<void> => {
    await apiClient.post(`/contents/${contentId}/view`, {});
  },

  recordDownload: async (contentId: string): Promise<void> => {
    await apiClient.post(`/contents/${contentId}/download`, {});
  },

  downloadFile: async (contentId: string): Promise<Blob> => {
    const response = await apiClient.get(`/contents/${contentId}/download`, {
      responseType: 'blob',
    });
    return response;
  },

  getFavorites: async (limit: number = 20, page: number = 1): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/user/favorites', {
      params: { limit, page },
    });
    return response;
  },

  getHistory: async (limit: number = 20, page: number = 1): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/history', {
      params: { limit, page },
    });
    return response;
  },
};
```

---

### Prompt 6: Category API

```typescript
// src/api/category.api.ts
Create category API functions:

1. getCategories(lang?: string): Promise<Category[]>
   - GET /categories
   - Query params: lang

2. getCategoryById(id: string, lang?: string): Promise<Category>
   - GET /categories/{id}
   - Query params: lang

3. getFeaturedCategories(limit: number): Promise<Category[]>
   - GET /categories?featured=1&limit={limit}

4. getCategoryWithContent(id: string, limit: number): Promise<CategoryWithContents>
   - GET /categories/{id}/with-content?limit={limit}

5. searchCategories(query: string): Promise<Category[]>
   - GET /categories/search?q={query}

Example:
import apiClient from './client';
import { Category, CategoryWithContents } from '../types/category.types';

export const categoryApi = {
  getCategories: async (lang?: string): Promise<Category[]> => {
    const params = lang ? { lang } : {};
    const response = await apiClient.get<{ data: Category[] }>('/categories', { params });
    return response.data || [];
  },

  getCategoryById: async (id: string, lang?: string): Promise<Category> => {
    const params = lang ? { lang } : {};
    const response = await apiClient.get<{ data: Category }>(`/categories/${id}`, { params });
    return response.data;
  },

  getFeaturedCategories: async (limit: number = 6): Promise<Category[]> => {
    const response = await apiClient.get<{ data: Category[] }>('/categories', {
      params: { featured: 1, limit },
    });
    return response.data || [];
  },

  getCategoryWithContent: async (id: string, limit: number = 20): Promise<CategoryWithContents> => {
    const response = await apiClient.get<{ data: CategoryWithContents }>(`/categories/${id}/with-content`, {
      params: { limit },
    });
    return response.data;
  },

  searchCategories: async (query: string): Promise<Category[]> => {
    const response = await apiClient.get<{ data: Category[] }>('/categories/search', {
      params: { q: query },
    });
    return response.data || [];
  },
};
```

---

## 🗂️ State Management Setup

### Prompt 7: Redux Store Configuration

```typescript
// src/store/index.ts
Create Redux store with Redux Toolkit:

1. Configure store with:
   - authSlice
   - contentSlice
   - categorySlice
   - userSlice

2. Add middleware:
   - Redux Thunk (for async actions)
   - Redux Logger (dev only)

3. Export typed hooks:
   - useAppDispatch
   - useAppSelector

Example:
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import contentReducer from './slices/contentSlice';
import categoryReducer from './slices/categorySlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    content: contentReducer,
    category: categoryReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

### Prompt 8: Auth Slice

```typescript
// src/store/slices/authSlice.ts
Create authentication slice with:

1. State:
   - user: User | null
   - token: string | null
   - isAuthenticated: boolean
   - isLoading: boolean
   - rememberMe: boolean
   - error: string | null

2. Actions:
   - loginAsync (thunk)
   - registerAsync (thunk)
   - logoutAsync (thunk)
   - checkAutoLogin (thunk)
   - updateUser
   - clearError

3. Reducers:
   - Handle login success/failure
   - Handle register success/failure
   - Handle logout
   - Handle user update
   - Handle error clearing

Example:
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api/auth.api';
import { LoginCredentials, RegisterData, User } from '../../types/auth.types';
import { getItem, setItem, removeItem } from '../../utils/storage';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  rememberMe: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  rememberMe: false,
  error: null,
};

export const loginAsync = createAsyncThunk(
  'auth/login',
  async ({ credentials, rememberMe }: { credentials: LoginCredentials; rememberMe: boolean }, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      if (response.success) {
        await setItem('auth_token', response.data.access_token);
        await setItem('user', JSON.stringify(response.data.user));
        await setItem('remember_me', rememberMe.toString());
        return { user: response.data.user, token: response.data.access_token, rememberMe };
      }
      return rejectWithValue('Login failed');
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const registerAsync = createAsyncThunk(
  'auth/register',
  async ({ data, rememberMe }: { data: RegisterData; rememberMe: boolean }, { rejectWithValue }) => {
    try {
      const response = await authApi.register(data);
      if (response.success) {
        await setItem('auth_token', response.data.access_token);
        await setItem('user', JSON.stringify(response.data.user));
        await setItem('remember_me', rememberMe.toString());
        return { user: response.data.user, token: response.data.access_token, rememberMe };
      }
      return rejectWithValue('Registration failed');
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

export const logoutAsync = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    await authApi.logout();
    await removeItem('auth_token');
    await removeItem('user');
    await removeItem('remember_me');
    return true;
  } catch (error) {
    // Even if logout fails, clear local data
    await removeItem('auth_token');
    await removeItem('user');
    await removeItem('remember_me');
    return true;
  }
});

export const checkAutoLogin = createAsyncThunk('auth/checkAutoLogin', async (_, { rejectWithValue }) => {
  try {
    const rememberMe = await getItem('remember_me');
    if (rememberMe === 'true') {
      const token = await getItem('auth_token');
      const userStr = await getItem('user');
      if (token && userStr) {
        const user = JSON.parse(userStr);
        return { user, token, rememberMe: true };
      }
    }
    return rejectWithValue('No stored credentials');
  } catch (error) {
    return rejectWithValue('Failed to check auto-login');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      setItem('user', JSON.stringify(action.payload));
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.rememberMe = action.payload.rememberMe;
        state.error = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Register
      .addCase(registerAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.rememberMe = action.payload.rememberMe;
        state.error = null;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logoutAsync.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.rememberMe = false;
        state.error = null;
      })
      // Check Auto Login
      .addCase(checkAutoLogin.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.rememberMe = action.payload.rememberMe;
      });
  },
});

export const { updateUser, clearError } = authSlice.actions;
export default authSlice.reducer;
```

---

## 📱 Screen Implementation

### Prompt 9: Login Screen

```typescript
// src/screens/auth/LoginScreen.tsx
Create login screen with:

1. Form fields:
   - Email (text input)
   - Password (secure text input)
   - Remember Me (checkbox)

2. Form validation:
   - Email: required, valid email format
   - Password: required, min 8 characters

3. Actions:
   - Login button (calls loginAsync)
   - Register link (navigate to register)
   - Forgot password link (navigate to forgot password)

4. State management:
   - Use loginAsync from authSlice
   - Show loading state
   - Show error messages
   - Navigate to home on success

5. Remember Me:
   - Store rememberMe flag
   - Pre-fill email if rememberMe was true

Example:
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { loginAsync } from '../../store/slices/authSlice';
import { getItem } from '../../utils/storage';
import { RootState, AppDispatch } from '../../store';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Load remember me email
    const loadRememberMeEmail = async () => {
      const rememberMe = await getItem('remember_me');
      if (rememberMe === 'true') {
        setRememberMe(true);
        const savedEmail = await getItem('remember_me_email');
        if (savedEmail) {
          setEmail(savedEmail);
        }
      }
    };
    loadRememberMeEmail();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await dispatch(loginAsync({ credentials: { email, password }, rememberMe })).unwrap();
      navigation.navigate('Home' as never);
    } catch (err: any) {
      Alert.alert('Login Failed', err || 'Invalid credentials');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 30 }}>Login</Text>
      
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 10, marginBottom: 15, borderRadius: 5 }}
      />
      
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 15, borderRadius: 5 }}
      />
      
      <TouchableOpacity
        onPress={() => setRememberMe(!rememberMe)}
        style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}
      >
        <View style={{ width: 20, height: 20, borderWidth: 1, marginRight: 10 }} />
        <Text>Remember Me</Text>
      </TouchableOpacity>
      
      {error && <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>}
      
      <TouchableOpacity
        onPress={handleLogin}
        disabled={isLoading}
        style={{ backgroundColor: '#007AFF', padding: 15, borderRadius: 5, alignItems: 'center' }}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Login</Text>
        )}
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.navigate('Register' as never)} style={{ marginTop: 20 }}>
        <Text style={{ textAlign: 'center', color: '#007AFF' }}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
```

---

## 🔄 Continue with More Screens...

This guide continues with:
- Home Screen implementation
- Category Screens
- Content Detail Screen
- Profile Screen
- Search Screen
- Favorites Screen
- Navigation setup
- Internationalization
- Storage utilities
- Error handling
- Testing strategies

See the full implementation in the complete guide file.

