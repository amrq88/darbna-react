import React from 'react';
import { Content } from '../../types/content.types';
import Card from '../common/Card';
import './ContentCard.css';

interface ContentCardProps {
  content: Content;
  onPress: (content: Content) => void;
  onFavoritePress?: (content: Content) => void;
  showCategory?: boolean;
  showDescription?: boolean;
  layout?: 'vertical' | 'horizontal';
  language?: 'en' | 'ar';
}

const ContentCard: React.FC<ContentCardProps> = ({
  content,
  onPress,
  onFavoritePress,
  showCategory = true,
  showDescription = true,
  layout = 'vertical',
  language = 'en',
}) => {
  const title = language === 'ar' && content.title_ar ? content.title_ar : content.title;
  const description = language === 'ar' && content.description_ar ? content.description_ar : content.description;
  const categoryName = content.category
    ? language === 'ar' && content.category.name_ar
      ? content.category.name_ar
      : content.category.name
    : '';

  // Handle thumbnail as string or object
  const thumbnailUrl = typeof content.thumbnail === 'string' 
    ? content.thumbnail 
    : content.thumbnail?.url || content.thumbnail?.thumb || '';

  return (
    <Card onClick={() => onPress(content)} className={`content-card content-card-${layout}`}>
      {thumbnailUrl && (
        <div className="content-card-thumbnail">
          <img src={thumbnailUrl} alt={title} />
          {content.youtube_url && (
            <div className="content-card-youtube-badge">▶</div>
          )}
        </div>
      )}
      <div className="content-card-body">
        {showCategory && categoryName && (
          <span className="content-card-category">{categoryName}</span>
        )}
        <h3 className="content-card-title">{title}</h3>
        {showDescription && description && (
          <p className="content-card-description">{description}</p>
        )}
        <div className="content-card-footer">
          <div className="content-card-stats">
            {content.average_rating && (
              <span className="content-card-rating">
                ⭐ {Number(content.average_rating || 0).toFixed(1)}
              </span>
            )}
            {content.total_views !== undefined && (
              <span className="content-card-views">👁 {content.total_views}</span>
            )}
          </div>
          {onFavoritePress && (
            <button
              className={`content-card-favorite ${content.is_favorited ? 'favorited' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onFavoritePress(content);
              }}
            >
              {content.is_favorited ? '❤️' : '🤍'}
            </button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ContentCard;

