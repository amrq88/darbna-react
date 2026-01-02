import apiClient from './client';
import { Content, ContentParams, PaginatedResponse, RatingResponse } from '../types/content.types';

export const contentApi = {
  getContents: async (params: ContentParams): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', { params });
    return response as unknown as PaginatedResponse<Content>;
  },

  getContentById: async (id: string, lang?: string): Promise<Content> => {
    const params = lang ? { lang } : {};
    const response = await apiClient.get<Content>(`/contents/${id}`, { params });
    // Note: Views are automatically tracked when authenticated user views content
    return response as unknown as Content;
  },

  getFeaturedContent: async (per_page: number = 10): Promise<Content[]> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { featured: 1, per_page, page: 1 },
    });
    return ((response as unknown) as PaginatedResponse<Content>).data || [];
  },

  getRecentContent: async (per_page: number = 10): Promise<Content[]> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { per_page, page: 1, sort: 'latest' },
    });
    return ((response as unknown) as PaginatedResponse<Content>).data || [];
  },

  searchContent: async (query: string, params?: ContentParams): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { search: query, ...params },
    });
    return response as unknown as PaginatedResponse<Content>;
  },

  getContentByCategory: async (
    categoryId: string,
    per_page: number = 15,
    page: number = 1
  ): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<PaginatedResponse<Content>>('/contents', {
      params: { category_id: categoryId, per_page, page },
    });
    return response as unknown as PaginatedResponse<Content>;
  },

  toggleFavorite: async (contentId: string): Promise<{ is_favorited: boolean; content: Content }> => {
    const response = await apiClient.post<{ success: boolean; message: string; data: { is_favorited: boolean; content: Content } }>(
      `/contents/${contentId}/favorite`,
      {}
    );
    // Response interceptor returns {success: true, data: {is_favorited: true, content: {...}}}
    return (response as any).data;
  },

  rateContent: async (contentId: string, rating: number): Promise<RatingResponse> => {
    const response = await apiClient.post<RatingResponse>(`/contents/${contentId}/rate`, {
      rating,
    });
    return response as unknown as RatingResponse;
  },

  downloadFile: async (contentId: string): Promise<Blob> => {
    const response = await apiClient.get(`/contents/${contentId}/download`, {
      responseType: 'blob',
    });
    // Note: Downloads are automatically tracked when authenticated user downloads content
    return response as unknown as Blob;
  },

  getFavorites: async (per_page: number = 15, page: number = 1): Promise<PaginatedResponse<Content>> => {
    const response = await apiClient.get<{ success: boolean; data: PaginatedResponse<Content> }>('/user/favorites', {
      params: { per_page, page },
    });
    // Response interceptor returns {success: true, data: {data: [...], current_page, ...}}
    // Extract the nested data object which contains the paginated response
    return (response as any).data;
  },
};

