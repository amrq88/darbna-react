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
        if (rememberMe) {
          await setItem('remember_me_email', credentials.email);
        }
        return { user: response.data.user, token: response.data.access_token, rememberMe };
      }
      return rejectWithValue('Login failed');
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Login failed');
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
        if (rememberMe) {
          await setItem('remember_me_email', data.email);
        }
        return { user: response.data.user, token: response.data.access_token, rememberMe };
      }
      return rejectWithValue('Registration failed');
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Registration failed');
    }
  }
);

export const logoutAsync = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    await authApi.logout();
  } catch (error) {
    // Continue with logout even if API call fails
  } finally {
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

export const updateProfileAsync = createAsyncThunk(
  'auth/updateProfile',
  async (data: Partial<User>, { rejectWithValue }) => {
    try {
      const updatedUser = await authApi.updateProfile(data);
      await setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update profile');
    }
  }
);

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
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.rememberMe = false;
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
      })
      // Update Profile
      .addCase(updateProfileAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfileAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(updateProfileAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { updateUser, clearError, logout } = authSlice.actions;
export default authSlice.reducer;

