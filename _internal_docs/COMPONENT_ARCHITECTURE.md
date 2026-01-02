# Component Architecture Guide

## Overview

This document outlines the component structure and patterns for the React implementation of the Darbna mobile app.

## Component Hierarchy

```
App
├── NavigationContainer
│   ├── AuthNavigator (if not authenticated)
│   │   ├── LoginScreen
│   │   ├── RegisterScreen
│   │   └── ForgotPasswordScreen
│   └── TabNavigator (if authenticated)
│       ├── HomeTab
│       │   └── HomeScreen
│       │       ├── Header
│       │       ├── CategoryGrid
│       │       └── ContentList
│       ├── CategoriesTab
│       │   └── CategoriesScreen
│       │       └── CategoryGrid
│       ├── SearchTab
│       │   └── SearchScreen
│       ├── FavoritesTab
│       │   └── FavoritesScreen
│       └── ProfileTab
│           └── ProfileScreen
└── ContentDetailScreen (modal/stack)
```

## Component Types

### 1. Layout Components

**Header Component**
```typescript
// src/components/layout/Header.tsx
Props:
- title: string
- showBack?: boolean
- rightAction?: ReactNode

Features:
- Back button navigation
- Title display
- Optional right action button
```

**TabBar Component**
```typescript
// src/components/layout/TabBar.tsx
Features:
- Bottom tab navigation
- Icons for each tab
- Badge support (for notifications)
- Active state styling
```

**Container Component**
```typescript
// src/components/layout/Container.tsx
Props:
- children: ReactNode
- padding?: number
- backgroundColor?: string

Features:
- Consistent padding
- Safe area handling
- Scrollable content
```

### 2. Content Components

**ContentCard Component**
```typescript
// src/components/content/ContentCard.tsx
Props:
- content: Content
- onPress: (content: Content) => void
- onFavoritePress?: (content: Content) => void
- showCategory?: boolean
- showDescription?: boolean
- layout?: 'vertical' | 'horizontal'

Features:
- Thumbnail/image display
- Title and description
- Category badge
- Favorite button
- Rating display
- View/download counts
- YouTube video indicator
```

**ContentList Component**
```typescript
// src/components/content/ContentList.tsx
Props:
- contents: Content[]
- onContentPress: (content: Content) => void
- onFavoriteToggle?: (content: Content) => void
- loading?: boolean
- onLoadMore?: () => void
- hasMore?: boolean

Features:
- FlatList rendering
- Pull-to-refresh
- Infinite scroll
- Loading states
- Empty state
- Error state
```

**ContentDetail Component**
```typescript
// src/components/content/ContentDetail.tsx
Props:
- content: Content
- onFavoriteToggle: (content: Content) => void
- onRate: (contentId: string, rating: number) => void

Features:
- YouTube video embed (if youtube_url exists)
- Content text with HTML rendering
- Description with clickable links
- Favorite button
- Rating component
- Download button
- Share button
- Category navigation
```

### 3. Category Components

**CategoryCard Component**
```typescript
// src/components/category/CategoryCard.tsx
Props:
- category: Category
- onPress: (category: Category) => void
- size?: 'small' | 'medium' | 'large'

Features:
- Thumbnail/icon display
- Category name
- Content count
- Featured badge
```

**CategoryGrid Component**
```typescript
// src/components/category/CategoryGrid.tsx
Props:
- categories: Category[]
- onCategoryPress: (category: Category) => void
- columns?: number
- loading?: boolean

Features:
- Grid layout
- Responsive columns (2 columns default)
- Loading skeleton
- Empty state
```

### 4. Common Components

**Button Component**
```typescript
// src/components/common/Button.tsx
Props:
- title: string
- onPress: () => void
- variant?: 'primary' | 'secondary' | 'outline'
- loading?: boolean
- disabled?: boolean
- icon?: ReactNode

Features:
- Multiple variants
- Loading state
- Disabled state
- Icon support
```

**Input Component**
```typescript
// src/components/common/Input.tsx
Props:
- label?: string
- value: string
- onChangeText: (text: string) => void
- placeholder?: string
- secureTextEntry?: boolean
- error?: string
- icon?: ReactNode

Features:
- Label support
- Error display
- Icon support
- Validation feedback
```

**Loading Component**
```typescript
// src/components/common/Loading.tsx
Props:
- size?: 'small' | 'large'
- color?: string
- message?: string

Features:
- Spinner display
- Optional message
- Full screen overlay option
```

**ErrorMessage Component**
```typescript
// src/components/common/ErrorMessage.tsx
Props:
- message: string
- onRetry?: () => void

Features:
- Error icon
- Error message
- Retry button
```

**Card Component**
```typescript
// src/components/common/Card.tsx
Props:
- children: ReactNode
- onPress?: () => void
- padding?: number
- elevation?: number

Features:
- Touchable card
- Consistent styling
- Shadow/elevation
```

## Component Patterns

### 1. Container/Presentational Pattern

Separate logic from presentation:

```typescript
// Container (Smart Component)
const HomeScreenContainer = () => {
  const dispatch = useDispatch();
  const { featuredContent, recentContent, categories } = useSelector(state => state.content);
  
  useEffect(() => {
    dispatch(fetchFeaturedContent());
    dispatch(fetchRecentContent());
    dispatch(fetchCategories());
  }, [dispatch]);
  
  return (
    <HomeScreen
      featuredContent={featuredContent}
      recentContent={recentContent}
      categories={categories}
      onContentPress={(content) => navigation.navigate('ContentDetail', { contentId: content.id })}
    />
  );
};

// Presentational (Dumb Component)
const HomeScreen = ({ featuredContent, recentContent, categories, onContentPress }) => {
  return (
    <Container>
      <ContentList contents={featuredContent} onContentPress={onContentPress} />
      <CategoryGrid categories={categories} />
      <ContentList contents={recentContent} onContentPress={onContentPress} />
    </Container>
  );
};
```

### 2. Custom Hooks Pattern

Extract reusable logic:

```typescript
// src/hooks/useContent.ts
export const useContent = (contentId: string) => {
  const dispatch = useDispatch();
  const content = useSelector(state => 
    state.content.items.find(item => item.id === contentId)
  );
  const isLoading = useSelector(state => state.content.isLoading);
  
  useEffect(() => {
    if (!content) {
      dispatch(fetchContentById(contentId));
    }
  }, [contentId, content, dispatch]);
  
  const toggleFavorite = useCallback(() => {
    dispatch(toggleFavoriteAsync(contentId));
  }, [contentId, dispatch]);
  
  return { content, isLoading, toggleFavorite };
};
```

### 3. Higher-Order Component Pattern

For authentication and other cross-cutting concerns:

```typescript
// src/components/hoc/withAuth.tsx
export const withAuth = (Component: React.ComponentType) => {
  return (props: any) => {
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
    const navigation = useNavigation();
    
    useEffect(() => {
      if (!isAuthenticated) {
        navigation.navigate('Login');
      }
    }, [isAuthenticated, navigation]);
    
    if (!isAuthenticated) {
      return null;
    }
    
    return <Component {...props} />;
  };
};
```

## Styling Approach

### 1. StyleSheet API (React Native)

```typescript
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});
```

### 2. Styled Components (Optional)

```typescript
import styled from 'styled-components/native';

const Container = styled.View`
  flex: 1;
  padding: 16px;
  background-color: #fff;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
`;
```

### 3. Theme System

```typescript
// src/constants/theme.ts
export const theme = {
  colors: {
    primary: '#007AFF',
    secondary: '#5856D6',
    success: '#34C759',
    danger: '#FF3B30',
    warning: '#FF9500',
    background: '#F2F2F7',
    text: '#000000',
    textSecondary: '#8E8E93',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: 'bold' },
    h2: { fontSize: 24, fontWeight: 'bold' },
    h3: { fontSize: 20, fontWeight: '600' },
    body: { fontSize: 16 },
    caption: { fontSize: 14 },
  },
};
```

## Performance Optimization

### 1. Memoization

```typescript
import React, { memo, useMemo, useCallback } from 'react';

const ContentCard = memo(({ content, onPress }) => {
  const handlePress = useCallback(() => {
    onPress(content);
  }, [content, onPress]);
  
  const thumbnailUrl = useMemo(() => {
    return content.thumbnail || content.thumbnail_url || '';
  }, [content.thumbnail, content.thumbnail_url]);
  
  return (
    <Card onPress={handlePress}>
      <Image source={{ uri: thumbnailUrl }} />
      <Text>{content.title}</Text>
    </Card>
  );
});
```

### 2. FlatList Optimization

```typescript
<FlatList
  data={contents}
  renderItem={({ item }) => <ContentCard content={item} />}
  keyExtractor={(item) => item.id.toString()}
  getItemLayout={(data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
  removeClippedSubviews
  maxToRenderPerBatch={10}
  windowSize={10}
  initialNumToRender={10}
/>
```

### 3. Image Optimization

```typescript
import FastImage from 'react-native-fast-image';

<FastImage
  source={{ uri: content.thumbnail }}
  style={styles.thumbnail}
  resizeMode={FastImage.resizeMode.cover}
  priority={FastImage.priority.normal}
/>
```

## Accessibility

### 1. Accessibility Labels

```typescript
<TouchableOpacity
  accessible={true}
  accessibilityLabel="Login button"
  accessibilityRole="button"
  accessibilityHint="Double tap to login"
>
  <Text>Login</Text>
</TouchableOpacity>
```

### 2. Screen Reader Support

```typescript
<View accessible={true} accessibilityLabel={`Content: ${content.title}`}>
  <Text>{content.title}</Text>
  <Text>{content.description}</Text>
</View>
```

## Testing Components

### 1. Component Testing

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import ContentCard from '../ContentCard';

test('renders content card correctly', () => {
  const content = { id: 1, title: 'Test Content' };
  const { getByText } = render(<ContentCard content={content} />);
  expect(getByText('Test Content')).toBeTruthy();
});

test('calls onPress when pressed', () => {
  const content = { id: 1, title: 'Test Content' };
  const onPress = jest.fn();
  const { getByText } = render(<ContentCard content={content} onPress={onPress} />);
  fireEvent.press(getByText('Test Content'));
  expect(onPress).toHaveBeenCalledWith(content);
});
```

