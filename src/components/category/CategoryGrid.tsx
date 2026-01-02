import React from 'react';
import { Category } from '../../types/category.types';
import CategoryCard from './CategoryCard';
import Loading from '../common/Loading';
import ErrorMessage from '../common/ErrorMessage';
import './CategoryGrid.css';

interface CategoryGridProps {
  categories: Category[] | undefined;
  onCategoryPress: (category: Category) => void;
  columns?: number;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  language?: 'en' | 'ar';
}

const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  onCategoryPress,
  columns = 2,
  loading = false,
  error = null,
  onRetry,
  language = 'en',
}) => {
  if (loading) {
    return <Loading message="Loading categories..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="category-grid-empty">
        <p>No categories available</p>
      </div>
    );
  }

  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
  };

  return (
    <div className="category-grid" style={gridStyle}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onPress={onCategoryPress}
          language={language}
        />
      ))}
    </div>
  );
};

export default CategoryGrid;

