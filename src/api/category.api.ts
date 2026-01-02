import apiClient from './client';
import { Category, CategoryWithContents } from '../types/category.types';

export const categoryApi = {
  getCategories: async (lang?: string): Promise<Category[]> => {
    const params = lang ? { lang } : {};
    // Categories endpoint returns simple array, not wrapped in {data: [...]}
    const response = await apiClient.get<Category[]>('/categories', { params });
    return (response as unknown) as Category[];
  },

  getCategoryById: async (id: string, lang?: string): Promise<Category> => {
    const params = lang ? { lang } : {};
    const response = await apiClient.get<Category>(`/categories/${id}`, { params });
    return response as unknown as Category;
  },

  getFeaturedCategories: async (): Promise<Category[]> => {
    // Get all categories and filter featured on client side, or use categories endpoint
    // Since API doesn't have featured filter for categories, we'll get all and filter
    const response = await apiClient.get<Category[]>('/categories');
    const categories = (response as unknown) as Category[];
    // Ensure categories is an array before filtering
    if (!Array.isArray(categories)) {
      return [];
    }
    return categories.filter(cat => cat.is_featured === 1 || cat.is_featured === true);
  },
};

