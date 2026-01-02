import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchContentById, toggleFavoriteAsync, rateContentAsync } from '../../store/slices/contentSlice';
import ContentDetail from '../../components/content/ContentDetail';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import { useTranslation } from 'react-i18next';
import './ContentDetailScreen.css';

const ContentDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { currentContent, isLoading, error } = useAppSelector((state) => state.content);
  const language = (i18n.language as 'en' | 'ar') || 'en';

  useEffect(() => {
    if (id) {
      dispatch(fetchContentById(id));
    }
  }, [id, dispatch]);

  const handleFavoriteToggle = async (content: any) => {
    await dispatch(toggleFavoriteAsync(content.id.toString()));
  };

  const handleRate = async (contentId: string, rating: number) => {
    await dispatch(rateContentAsync({ contentId, rating }));
  };

  if (isLoading) {
    return <Loading fullScreen message={t('common.loading')} />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => id && dispatch(fetchContentById(id))} />;
  }

  if (!currentContent) {
    return <div>Content not found</div>;
  }

  return (
    <div className="content-detail-screen">
      <div className="content-detail-container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← {t('common.back')}
        </button>
        <ContentDetail
          content={currentContent}
          onFavoriteToggle={handleFavoriteToggle}
          onRate={handleRate}
          language={language}
        />
      </div>
    </div>
  );
};

export default ContentDetailScreen;

