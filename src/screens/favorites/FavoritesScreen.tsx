import React, { useEffect } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { contentApi } from '../../api/content.api';
import { toggleFavoriteAsync } from '../../store/slices/contentSlice';
import ContentList from '../../components/content/ContentList';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import Loading from '../../components/common/Loading';
import './FavoritesScreen.css';

const FavoritesScreen: React.FC = () => {
  const [contents, setContents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation();
  const language = (i18n.language as 'en' | 'ar') || 'en';

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        setIsLoading(true);
        const response = await contentApi.getFavorites(15, 1);
        // Favorites response structure: {data: [{id, content: {...}, created_at}, ...], current_page, ...}
        // Extract content from each favorite item
        const favorites = response.data || [];
        const contents = favorites.map((item: any) => item.content || item);
        setContents(contents);
      } catch (error) {
        console.error('Failed to load favorites:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadFavorites();
  }, []);

  const handleContentPress = (content: any) => {
    window.location.href = `/contents/${content.id}`;
  };

  const handleFavoriteToggle = async (content: any) => {
    await dispatch(toggleFavoriteAsync(content.id.toString()));
    // Reload favorites
    const response = await contentApi.getFavorites(15, 1);
    const favorites = response.data || [];
    const contents = favorites.map((item: any) => item.content || item);
    setContents(contents);
  };

  if (isLoading) {
    return <Loading fullScreen message={t('common.loading')} />;
  }

  return (
    <div className="favorites-screen">
      <div className="favorites-container">
        <h1 className="favorites-title">{t('favorites.title')}</h1>
        {contents.length === 0 ? (
          <div className="favorites-empty">
            <p>{t('favorites.empty')}</p>
            <p className="favorites-empty-description">{t('favorites.emptyDescription')}</p>
          </div>
        ) : (
          <ContentList
            contents={contents}
            onContentPress={handleContentPress}
            onFavoriteToggle={handleFavoriteToggle}
            language={language}
          />
        )}
      </div>
    </div>
  );
};

export default FavoritesScreen;

