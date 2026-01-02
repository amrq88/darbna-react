import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchContentByCategory, toggleFavoriteAsync } from '../../store/slices/contentSlice';
import { fetchCategoryById } from '../../store/slices/categorySlice';
import ContentList from '../../components/content/ContentList';
import { useTranslation } from 'react-i18next';
import './CategoryContentScreen.css';

const CategoryContentScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { items: contents, pagination, isLoading, error } = useAppSelector((state) => state.content);
  const { currentCategory } = useAppSelector((state) => state.category);
  const language = (i18n.language as 'en' | 'ar') || 'en';

  useEffect(() => {
    if (id) {
      dispatch(fetchCategoryById(id));
      dispatch(fetchContentByCategory({ categoryId: id, per_page: 15, page: 1 }));
    }
  }, [id, dispatch]);

  const handleContentPress = (content: any) => {
    navigate(`/contents/${content.id}`);
  };

  const handleFavoriteToggle = async (content: any) => {
    await dispatch(toggleFavoriteAsync(content.id.toString()));
  };

  const categoryName = currentCategory
    ? language === 'ar' && currentCategory.name_ar
      ? currentCategory.name_ar
      : currentCategory.name
    : 'Category';

  return (
    <div className="category-content-screen">
      <div className="category-content-container">
        <h1 className="category-content-title">{categoryName}</h1>
        <ContentList
          contents={contents}
          onContentPress={handleContentPress}
          onFavoriteToggle={handleFavoriteToggle}
          language={language}
          loading={isLoading}
          error={error}
          onRetry={() => id && dispatch(fetchContentByCategory({ categoryId: id, per_page: 15, page: 1 }))}
        />
      </div>
    </div>
  );
};

export default CategoryContentScreen;

