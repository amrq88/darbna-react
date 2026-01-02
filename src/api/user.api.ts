import apiClient from './client';
import { UserStats, UserSettings } from '../types/user.types';

export const userApi = {
  getStats: async (): Promise<UserStats> => {
    const response = await apiClient.get<{ success: boolean; data: UserStats }>('/user/stats');
    return (response as any).data;
  },

  getRatings: async (per_page: number = 15, page: number = 1): Promise<any> => {
    const response = await apiClient.get<{ success: boolean; data: any }>('/user/ratings', {
      params: { per_page, page },
    });
    return (response as any).data;
  },

  getSettings: async (): Promise<UserSettings> => {
    const response = await apiClient.get<{ success: boolean; data: UserSettings }>('/user/settings');
    return (response as any).data;
  },

  updateSettings: async (settings: Partial<UserSettings>): Promise<UserSettings> => {
    const response = await apiClient.put<{ success: boolean; message: string; data: UserSettings }>('/user/settings', settings);
    return (response as any).data;
  },
};

