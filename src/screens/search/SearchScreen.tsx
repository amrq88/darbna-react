import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { searchContent, toggleFavoriteAsync } from '../../store/slices/contentSlice';
import ContentList from '../../components/content/ContentList';
import Input from '../../components/common/Input';
import { useTranslation } from 'react-i18next';
import './SearchScreen.css';

const SearchScreen: React.FC = () => {
  const [query, setQuery] = useState('');
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation();
  const { items: contents, isLoading, error } = useAppSelector((state) => state.content);
  const language = (i18n.language as 'en' | 'ar') || 'en';

  useEffect(() => {
    if (query.trim()) {
      const timer = setTimeout(() => {
        dispatch(searchContent({ query: query.trim(), params: { per_page: 15, page: 1 } }));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [query, dispatch]);

  const handleContentPress = (content: any) => {
    window.location.href = `/contents/${content.id}`;
  };

  const handleFavoriteToggle = async (content: any) => {
    await dispatch(toggleFavoriteAsync(content.id.toString()));
  };

  return (
    <div className="search-screen">
      <div className="search-container">
        <h1 className="search-title">{t('search.title')}</h1>
        <div className="search-input-wrapper">
          <Input
            value={query}
            onChange={setQuery}
            placeholder={t('search.placeholder')}
            className="search-input"
          />
        </div>
        {query.trim() && (
          <div className="search-results">
            <ContentList
              contents={contents}
              onContentPress={handleContentPress}
              onFavoriteToggle={handleFavoriteToggle}
              loading={isLoading}
              error={error}
              language={language}
            />
          </div>
        )}
        {!query.trim() && (
          <div className="search-empty">
            <div className="search-empty-icon">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p>{t('search.placeholder')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchScreen;

