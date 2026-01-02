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
  async () => {
    const categories = await categoryApi.getFeaturedCategories();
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
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch categories';
      })
      .addCase(fetchFeaturedCategories.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFeaturedCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.featured = action.payload;
      })
      .addCase(fetchFeaturedCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch featured categories';
      })
      .addCase(fetchCategoryById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCategoryById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentCategory = action.payload;
      })
      .addCase(fetchCategoryById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch category';
      });
  },
});

export const { clearCurrentCategory } = categorySlice.actions;
export default categorySlice.reducer;

