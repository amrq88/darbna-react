# State Management Guide

## Overview

This guide explains the state management approach using Redux Toolkit for the React implementation.

## Redux Store Structure

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    rememberMe: boolean,
    error: string | null
  },
  content: {
    items: Content[],
    featured: Content[],
    recent: Content[],
    favorites: Content[],
    currentContent: Content | null,
    isLoading: boolean,
    error: string | null,
    pagination: {
      currentPage: number,
      totalPages: number,
      totalItems: number
    }
  },
  category: {
    items: Category[],
    featured: Category[],
    currentCategory: Category | null,
    isLoading: boolean,
    error: string | null
  },
  user: {
    profile: User | null,
    stats: UserStats | null,
    isLoading: boolean,
    error: string | null
  }
}
```

## Slice Implementations

### Auth Slice (Complete)

See REACT_MIGRATION_GUIDE.md Prompt 8 for complete implementation.

### Content Slice

```typescript
// src/store/slices/contentSlice.ts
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
  async (limit: number = 10) => {
    const content = await contentApi.getFeaturedContent(limit);
    return content;
  }
);

export const fetchRecentContent = createAsyncThunk(
  'content/fetchRecent',
  async (limit: number = 10) => {
    const content = await contentApi.getRecentContent(limit);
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
  async ({ categoryId, limit, page }: { categoryId: string; limit: number; page: number }) => {
    const response = await contentApi.getContentByCategory(categoryId, limit, page);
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
      .addCase(fetchContentByCategory.fulfilled, (state, action) => {
        state.items = action.payload.data;
        state.pagination = {
          currentPage: action.payload.meta?.current_page || 1,
          totalPages: action.payload.meta?.last_page || 1,
          totalItems: action.payload.meta?.total || 0,
        };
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
      });
  },
});

export const { clearCurrentContent, clearError } = contentSlice.actions;
export default contentSlice.reducer;
```

### Category Slice

```typescript
// src/store/slices/categorySlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { categoryApi } from '../../api/category.api';
import { Category } from '../../types/category.types';

interface CategoryState {
  items: Category[];
  featured: Category[];
  currentCategory: Category | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  items: [],
  featured: [],
  currentCategory: null,
  isLoading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk('category/fetchAll', async () => {
  const categories = await categoryApi.getCategories();
  return categories;
});

export const fetchFeaturedCategories = createAsyncThunk(
  'category/fetchFeatured',
  async (limit: number = 6) => {
    const categories = await categoryApi.getFeaturedCategories(limit);
    return categories;
  }
);

export const fetchCategoryById = createAsyncThunk(
  'category/fetchById',
  async (id: string) => {
    const category = await categoryApi.getCategoryById(id);
    return category;
  }
);

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    clearCurrentCategory: (state) => {
      state.currentCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(fetchFeaturedCategories.fulfilled, (state, action) => {
        state.featured = action.payload;
      })
      .addCase(fetchCategoryById.fulfilled, (state, action) => {
        state.currentCategory = action.payload;
      });
  },
});

export const { clearCurrentCategory } = categorySlice.actions;
export default categorySlice.reducer;
```

## Custom Hooks

### useAuth Hook

```typescript
// src/hooks/useAuth.ts
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { loginAsync, registerAsync, logoutAsync, checkAutoLogin } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (email: string, password: string, rememberMe: boolean) => {
    return dispatch(loginAsync({ credentials: { email, password }, rememberMe }));
  };

  const register = async (data: any, rememberMe: boolean) => {
    return dispatch(registerAsync({ data, rememberMe }));
  };

  const logout = async () => {
    return dispatch(logoutAsync());
  };

  const checkAuth = async () => {
    return dispatch(checkAutoLogin());
  };

  return {
    ...auth,
    login,
    register,
    logout,
    checkAuth,
  };
};
```

### useContent Hook

```typescript
// src/hooks/useContent.ts
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import {
  fetchContentById,
  toggleFavoriteAsync,
  rateContentAsync,
} from '../store/slices/contentSlice';

export const useContent = (contentId?: string) => {
  const dispatch = useDispatch<AppDispatch>();
  const content = useSelector((state: RootState) =>
    contentId
      ? state.content.items.find(item => item.id.toString() === contentId) ||
        state.content.currentContent
      : null
  );
  const isLoading = useSelector((state: RootState) => state.content.isLoading);

  const loadContent = async (id: string) => {
    return dispatch(fetchContentById(id));
  };

  const toggleFavorite = async (id: string) => {
    return dispatch(toggleFavoriteAsync(id));
  };

  return {
    content,
    isLoading,
    loadContent,
    toggleFavorite,
  };
};
```

## Persistence

### Redux Persist Setup

```typescript
// src/store/persistConfig.ts
import { persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authReducer from './slices/authSlice';

const authPersistConfig = {
  key: 'auth',
  storage: AsyncStorage,
  whitelist: ['user', 'token', 'rememberMe'], // Only persist these fields
};

export const persistedAuthReducer = persistReducer(authPersistConfig, authReducer);
```

## Best Practices

1. **Use Async Thunks**: All API calls should be async thunks
2. **Normalize State**: Keep state flat and normalized
3. **Selectors**: Use memoized selectors for derived data
4. **Error Handling**: Always handle errors in thunks
5. **Loading States**: Track loading states for better UX
6. **Optimistic Updates**: Update UI immediately, sync with server

