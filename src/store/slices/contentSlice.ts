import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { contentApi } from '../../api/content.api';
import { Content, ContentParams } from '../../types/content.types';

interface ContentState {
  items: Content[];
  featured: Content[];
  recent: Content[];
  favorites: Content[];
  currentContent: Content | null;
  isLoading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
  };
}

const initialState: ContentState = {
  items: [],
  featured: [],
  recent: [],
  favorites: [],
  currentContent: null,
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  },
};

export const fetchFeaturedContent = createAsyncThunk(
  'content/fetchFeatured',
  async (per_page: number = 10) => {
    const content = await contentApi.getFeaturedContent(per_page);
    return content;
  }
);

export const fetchRecentContent = createAsyncThunk(
  'content/fetchRecent',
  async (per_page: number = 10) => {
    const content = await contentApi.getRecentContent(per_page);
    return content;
  }
);

export const fetchContentById = createAsyncThunk(
  'content/fetchById',
  async (id: string) => {
    const content = await contentApi.getContentById(id);
    return content;
  }
);

export const fetchContentByCategory = createAsyncThunk(
  'content/fetchByCategory',
  async ({ categoryId, per_page, page }: { categoryId: string; per_page: number; page: number }) => {
    const response = await contentApi.getContentByCategory(categoryId, per_page, page);
    return response;
  }
);

export const searchContent = createAsyncThunk(
  'content/search',
  async ({ query, params }: { query: string; params?: ContentParams }) => {
    const response = await contentApi.searchContent(query, params);
    return response;
  }
);

export const toggleFavoriteAsync = createAsyncThunk(
  'content/toggleFavorite',
  async (contentId: string) => {
    const response = await contentApi.toggleFavorite(contentId);
    return { contentId, isFavorited: response.is_favorited };
  }
);

export const rateContentAsync = createAsyncThunk(
  'content/rate',
  async ({ contentId, rating }: { contentId: string; rating: number }) => {
    const response = await contentApi.rateContent(contentId, rating);
    return { contentId, rating, averageRating: response.data.average_rating };
  }
);

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    clearCurrentContent: (state) => {
      state.currentContent = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Featured Content
      .addCase(fetchFeaturedContent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFeaturedContent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.featured = action.payload;
      })
      .addCase(fetchFeaturedContent.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch featured content';
      })
      // Recent Content
      .addCase(fetchRecentContent.fulfilled, (state, action) => {
        state.recent = action.payload;
      })
      // Content By ID
      .addCase(fetchContentById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchContentById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentContent = action.payload;
      })
      // Content By Category
      .addCase(fetchContentByCategory.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchContentByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data || [];
        // Handle both meta object and direct fields
        const meta = action.payload.meta;
        state.pagination = {
          currentPage: meta?.current_page || action.payload.current_page || 1,
          totalPages: meta?.last_page || action.payload.last_page || 1,
          totalItems: meta?.total || action.payload.total || 0,
        };
      })
      .addCase(fetchContentByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch content by category';
      })
      // Search Content
      .addCase(searchContent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(searchContent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data || [];
        // Handle both meta object and direct fields
        const meta = action.payload.meta;
        state.pagination = {
          currentPage: meta?.current_page || action.payload.current_page || 1,
          totalPages: meta?.last_page || action.payload.last_page || 1,
          totalItems: meta?.total || action.payload.total || 0,
        };
      })
      .addCase(searchContent.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to search content';
      })
      // Toggle Favorite
      .addCase(toggleFavoriteAsync.fulfilled, (state, action) => {
        const { contentId, isFavorited } = action.payload;
        // Update in items
        const item = state.items.find(item => item.id.toString() === contentId);
        if (item) {
          item.is_favorited = isFavorited;
        }
        // Update in featured
        const featuredItem = state.featured.find(item => item.id.toString() === contentId);
        if (featuredItem) {
          featuredItem.is_favorited = isFavorited;
        }
        // Update in recent
        const recentItem = state.recent.find(item => item.id.toString() === contentId);
        if (recentItem) {
          recentItem.is_favorited = isFavorited;
        }
        // Update current content
        if (state.currentContent?.id.toString() === contentId) {
          state.currentContent.is_favorited = isFavorited;
        }
      })
      // Rate Content
      .addCase(rateContentAsync.fulfilled, (state, action) => {
        const { contentId, averageRating } = action.payload;
        if (state.currentContent?.id.toString() === contentId) {
          state.currentContent.average_rating = averageRating;
        }
      });
  },
});

export const { clearCurrentContent, clearError } = contentSlice.actions;
export default contentSlice.reducer;

