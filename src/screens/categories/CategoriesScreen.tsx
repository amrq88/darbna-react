import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchCategories } from '../../store/slices/categorySlice';
import CategoryGrid from '../../components/category/CategoryGrid';
import { useTranslation } from 'react-i18next';
import './CategoriesScreen.css';

const CategoriesScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { items: categories, isLoading, error } = useAppSelector((state) => state.category);
  const language = (i18n.language as 'en' | 'ar') || 'en';

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCategoryPress = (category: any) => {
    navigate(`/categories/${category.id}`);
  };

  return (
    <div className="categories-screen">
      <div className="categories-container">
        <h1 className="categories-title">{t('categories.title')}</h1>
        <CategoryGrid
          categories={categories}
          onCategoryPress={handleCategoryPress}
          columns={3}
          loading={isLoading}
          error={error}
          language={language}
        />
      </div>
    </div>
  );
};

export default CategoriesScreen;

