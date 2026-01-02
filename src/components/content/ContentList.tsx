import React from 'react';
import { Content } from '../../types/content.types';
import ContentCard from './ContentCard';
import Loading from '../common/Loading';
import ErrorMessage from '../common/ErrorMessage';
import './ContentList.css';

interface ContentListProps {
  contents: Content[] | undefined;
  onContentPress: (content: Content) => void;
  onFavoriteToggle?: (content: Content) => void;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  language?: 'en' | 'ar';
}

const ContentList: React.FC<ContentListProps> = ({
  contents,
  onContentPress,
  onFavoriteToggle,
  loading = false,
  error = null,
  onRetry,
  language = 'en',
}) => {
  if (loading) {
    return <Loading message="Loading content..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!contents || contents.length === 0) {
    return (
      <div className="content-list-empty">
        <p>No content available</p>
      </div>
    );
  }

  return (
    <div className="content-list">
      {contents.map((content) => (
        <ContentCard
          key={content.id}
          content={content}
          onPress={onContentPress}
          onFavoritePress={onFavoriteToggle}
          language={language}
        />
      ))}
    </div>
  );
};

export default ContentList;

