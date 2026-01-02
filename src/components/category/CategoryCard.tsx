import React from 'react';
import { Category } from '../../types/category.types';
import Card from '../common/Card';
import './CategoryCard.css';

interface CategoryCardProps {
  category: Category;
  onPress: (category: Category) => void;
  size?: 'small' | 'medium' | 'large';
  language?: 'en' | 'ar';
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onPress,
  size = 'medium',
  language = 'en',
}) => {
  const name = language === 'ar' && category.name_ar ? category.name_ar : category.name;
  const description = language === 'ar' && category.description_ar ? category.description_ar : category.description;

  // Handle category_thumbnail as string or object
  const thumbnailUrl = typeof category.category_thumbnail === 'string'
    ? category.category_thumbnail
    : category.category_thumbnail?.url || category.category_thumbnail?.thumb || '';

  return (
    <Card onClick={() => onPress(category)} className={`category-card category-card-${size}`}>
      {thumbnailUrl && (
        <div className="category-card-thumbnail">
          <img src={thumbnailUrl} alt={name} />
        </div>
      )}
      <div className="category-card-body">
        <h3 className="category-card-name">{name}</h3>
        {description && (
          <p className="category-card-description">{description}</p>
        )}
        {category.contents_count !== undefined && (
          <span className="category-card-count">
            {category.contents_count} {category.contents_count === 1 ? 'item' : 'items'}
          </span>
        )}
        {category.is_featured === 1 && (
          <span className="category-card-featured">Featured</span>
        )}
      </div>
    </Card>
  );
};

export default CategoryCard;

