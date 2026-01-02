import { Category } from './category.types';
import { User } from './auth.types';

export interface Thumbnail {
  url: string;
  thumb: string;
  preview: string;
}

export interface FileUpload {
  url: string;
  name: string;
  size: number;
}

export interface Content {
  id: number;
  title: string;
  title_ar: string;
  description: string;
  description_ar: string;
  content_text?: string;
  content_text_ar?: string;
  youtube_url?: string;
  content_type: string;
  is_featured: boolean | number;
  file_upload?: FileUpload | string | null;
  thumbnail?: Thumbnail | string;
  average_rating?: number | string;
  total_ratings?: number;
  total_views?: number;
  total_downloads?: number;
  category?: Category;
  created_by?: User;
  is_favorited?: boolean;
  user_rating?: number | null;
  created_at: string;
  updated_at: string;
}

export interface ContentParams {
  page?: number;
  per_page?: number;
  category_id?: number | string;
  search?: string;
  content_type?: string;
  featured?: boolean | number;
  sort?: string;
  lang?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  links?: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta?: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
  // Direct fields (for backward compatibility)
  current_page?: number;
  per_page?: number;
  total?: number;
  last_page?: number;
  from?: number;
  to?: number;
}

export interface RatingResponse {
  success: boolean;
  message: string;
  data: {
    rating: number;
    average_rating: number;
  };
}

