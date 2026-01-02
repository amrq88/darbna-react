import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userApi } from '../../api/user.api';
import { UserStats, UserSettings } from '../../types/user.types';
import { setItem } from '../../utils/storage';

interface UserState {
  profile: any | null;
  stats: UserStats | null;
  settings: UserSettings | null;
  isLoading: boolean;
  isLoadingSettings: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  stats: null,
  settings: null,
  isLoading: false,
  isLoadingSettings: false,
  error: null,
};

export const fetchUserStats = createAsyncThunk('user/fetchStats', async () => {
  const stats = await userApi.getStats();
  return stats;
});

export const fetchUserSettings = createAsyncThunk('user/fetchSettings', async () => {
  const settings = await userApi.getSettings();
  return settings;
});

export const updateUserSettings = createAsyncThunk(
  'user/updateSettings',
  async (settings: Partial<UserSettings>, { rejectWithValue }) => {
    try {
      const updatedSettings = await userApi.updateSettings(settings);
      return updatedSettings;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update settings');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearStats: (state) => {
      state.stats = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUserStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload;
      })
      .addCase(fetchUserStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch user stats';
      })
      .addCase(fetchUserSettings.pending, (state) => {
        state.isLoadingSettings = true;
      })
      .addCase(fetchUserSettings.fulfilled, (state, action) => {
        state.isLoadingSettings = false;
        state.settings = action.payload;
        // Save to localStorage as backup
        setItem('accessibility_settings', JSON.stringify(action.payload));
      })
      .addCase(fetchUserSettings.rejected, (state, action) => {
        state.isLoadingSettings = false;
        state.error = action.error.message || 'Failed to fetch user settings';
      })
      .addCase(updateUserSettings.pending, (state) => {
        state.isLoadingSettings = true;
      })
      .addCase(updateUserSettings.fulfilled, (state, action) => {
        state.isLoadingSettings = false;
        state.settings = action.payload;
        // Save to localStorage as backup
        setItem('accessibility_settings', JSON.stringify(action.payload));
      })
      .addCase(updateUserSettings.rejected, (state, action) => {
        state.isLoadingSettings = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearStats } = userSlice.actions;
export default userSlice.reducer;

