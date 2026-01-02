import { Content } from './content.types';

export interface CategoryThumbnail {
  url: string;
  thumb: string;
  preview: string;
}

export interface Category {
  id: number;
  name: string;
  name_ar: string;
  description?: string;
  description_ar?: string;
  category_thumbnail?: CategoryThumbnail | null;
  contents_count?: number;
  is_featured?: boolean | number;
  created_at: string;
  updated_at: string;
}

export interface CategoryWithContents extends Category {
  contents: Content[];
}

