import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchFeaturedContent, fetchRecentContent } from '../../store/slices/contentSlice';
import { fetchFeaturedCategories } from '../../store/slices/categorySlice';
import { toggleFavoriteAsync } from '../../store/slices/contentSlice';
import ContentList from '../../components/content/ContentList';
import CategoryGrid from '../../components/category/CategoryGrid';
import { useTranslation } from 'react-i18next';
import './HomeScreen.css';

const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { featured, recent, isLoading } = useAppSelector((state) => state.content);
  const { featured: featuredCategories, isLoading: categoriesLoading } = useAppSelector((state) => state.category);
  const language = (i18n.language as 'en' | 'ar') || 'en';

  useEffect(() => {
    dispatch(fetchFeaturedContent(10));
    dispatch(fetchRecentContent(10));
    dispatch(fetchFeaturedCategories());
  }, [dispatch]);

  const handleContentPress = (content: any) => {
    navigate(`/contents/${content.id}`);
  };

  const handleCategoryPress = (category: any) => {
    navigate(`/categories/${category.id}`);
  };

  const handleFavoriteToggle = async (content: any) => {
    await dispatch(toggleFavoriteAsync(content.id.toString()));
  };

  if (isLoading && featured.length === 0 && recent.length === 0) {
    return (
      <div className="home-screen">
        <div className="home-container">
          <h1 className="home-title">{t('home.title')}</h1>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-screen">
      <div className="home-container">
        <h1 className="home-title">{t('home.title')}</h1>
        
        {!categoriesLoading && featuredCategories.length > 0 && (
          <section className="home-section">
            <h2 className="section-title">{t('home.categories')}</h2>
            <CategoryGrid
              categories={featuredCategories}
              onCategoryPress={handleCategoryPress}
              columns={3}
              language={language}
            />
          </section>
        )}
        
        {featured.length > 0 && (
          <section className="home-section">
            <h2 className="section-title">{t('home.featured')}</h2>
            <ContentList
              contents={featured}
              onContentPress={handleContentPress}
              onFavoriteToggle={handleFavoriteToggle}
              language={language}
            />
          </section>
        )}
        
        {recent.length > 0 && (
          <section className="home-section">
            <h2 className="section-title">{t('home.recent')}</h2>
            <ContentList
              contents={recent}
              onContentPress={handleContentPress}
              onFavoriteToggle={handleFavoriteToggle}
              language={language}
            />
          </section>
        )}
        
        {!isLoading && featured.length === 0 && recent.length === 0 && featuredCategories.length === 0 && (
          <div className="home-empty">
            <p>No content available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;

