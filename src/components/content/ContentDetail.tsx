import React, { useEffect } from 'react';
import { Content } from '../../types/content.types';
import { getYouTubeEmbedUrl } from '../../utils/youtube';
import { contentApi } from '../../api/content.api';
import './ContentDetail.css';
import Button from '../common/Button';

interface ContentDetailProps {
  content: Content;
  onFavoriteToggle: (content: Content) => void;
  onRate?: (contentId: string, rating: number) => void;
  language?: 'en' | 'ar';
}

const ContentDetail: React.FC<ContentDetailProps> = ({
  content,
  onFavoriteToggle,
  onRate,
  language = 'en',
}) => {
  const title = language === 'ar' && content.title_ar ? content.title_ar : content.title;
  const description = language === 'ar' && content.description_ar ? content.description_ar : content.description;
  const contentText = language === 'ar' && content.content_text_ar ? content.content_text_ar : content.content_text;
  const categoryName = content.category
    ? language === 'ar' && content.category.name_ar
      ? content.category.name_ar
      : content.category.name
    : '';

  const youtubeEmbedUrl = content.youtube_url ? getYouTubeEmbedUrl(content.youtube_url) : null;

  // Note: Views are automatically tracked when authenticated user views content
  // No need to call a separate endpoint

  const handleDownload = async () => {
    if (fileUrl && content.id) {
      try {
        // Downloads are automatically tracked when authenticated user downloads
        const blob = await contentApi.downloadFile(content.id.toString());
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        let fileName = `${title}.pdf`;
        if (content.file_upload) {
          if (typeof content.file_upload === 'string') {
            fileName = content.file_upload.split('/').pop() || fileName;
          } else {
            fileName = content.file_upload.name || fileName;
          }
        }
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } catch (error) {
        console.error('Download failed:', error);
      }
    }
  };

  const handleRate = async (rating: number) => {
    if (onRate && content.id) {
      await onRate(content.id.toString(), rating);
    }
  };

  // Handle thumbnail as string or object
  const thumbnailUrl = typeof content.thumbnail === 'string' 
    ? content.thumbnail 
    : content.thumbnail?.url || content.thumbnail?.preview || '';

  // Handle file_upload as string or object
  const fileUrl = typeof content.file_upload === 'string'
    ? content.file_upload
    : content.file_upload?.url;

  // Function to convert URLs in text to clickable links
  const makeLinksClickable = (text: string): string => {
    if (!text) return '';
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color: #0066FF; text-decoration: underline;">${url}</a>`;
    });
  };

  // Process content text to make links clickable
  const processedContentText = contentText ? makeLinksClickable(contentText) : '';

  return (
    <div className="content-detail">
      {/* Show YouTube video if available, otherwise show thumbnail image */}
      {youtubeEmbedUrl ? (
        <div className="content-detail-thumbnail content-detail-video-thumbnail">
          <iframe
            src={youtubeEmbedUrl}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="content-detail-thumbnail-video"
          />
        </div>
      ) : thumbnailUrl ? (
        <div className="content-detail-thumbnail">
          <img src={thumbnailUrl} alt={title} />
        </div>
      ) : null}

      <div className="content-detail-body">
        {/* Category and Favorite button in the same row */}
        <div className="content-detail-header">
          {categoryName && (
            <span className="content-detail-category">{categoryName}</span>
          )}
          <Button
            title={content.is_favorited ? 'Remove from Favorites' : 'Add to Favorites'}
            onPress={() => onFavoriteToggle(content)}
            variant={content.is_favorited ? 'secondary' : 'outline'}
            icon={content.is_favorited ? <span>❤️</span> : <span>🤍</span>}
            className="content-detail-favorite-btn"
          />
        </div>
        
        <h1 className="content-detail-title">{title}</h1>
        
        <div className="content-detail-meta">
          {content.average_rating !== undefined && content.average_rating !== null && (
            <span className="content-detail-rating">
              ⭐ {Number(content.average_rating).toFixed(1)} ({content.total_ratings || 0} ratings)
            </span>
          )}
          {content.total_views !== undefined && (
            <span className="content-detail-views">👁 {content.total_views} views</span>
          )}
          {content.total_downloads !== undefined && (
            <span className="content-detail-downloads">⬇ {content.total_downloads} downloads</span>
          )}
        </div>

        {/* Download button */}
        {fileUrl && (
          <div className="content-detail-actions">
            <Button
              title="Download"
              onPress={handleDownload}
              variant="primary"
              icon={<span>⬇</span>}
            />
          </div>
        )}

        {description && (
          <div className="content-detail-description">
            <h2>Description</h2>
            <p>{description}</p>
          </div>
        )}

        {contentText && (
          <div className="content-detail-text">
            <h2>Content</h2>
            <div dangerouslySetInnerHTML={{ __html: processedContentText }} />
          </div>
        )}

        {onRate && (
          <div className="content-detail-rating-section">
            <h2>Rate this content</h2>
            <div className="rating-buttons">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  className="rating-button"
                  onClick={() => handleRate(rating)}
                >
                  ⭐ {rating}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentDetail;

