# Routing Configuration Guide

## React Native Navigation (React Navigation)

### Installation

```bash
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install react-native-gesture-handler
```

### Navigation Structure

```typescript
// src/navigation/AppNavigator.tsx
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector, useDispatch } from 'react-redux';
import { checkAutoLogin } from '../store/slices/authSlice';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import ContentDetailScreen from '../screens/content/ContentDetailScreen';
import CategoryContentScreen from '../screens/categories/CategoryContentScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const isLoading = useSelector(state => state.auth.isLoading);

  useEffect(() => {
    dispatch(checkAutoLogin());
  }, [dispatch]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen 
              name="ContentDetail" 
              component={ContentDetailScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen 
              name="CategoryContent" 
              component={CategoryContentScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
```

### Auth Navigator

```typescript
// src/navigation/AuthNavigator.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
```

### Tab Navigator

```typescript
// src/navigation/TabNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/home/HomeScreen';
import CategoriesScreen from '../screens/categories/CategoriesScreen';
import SearchScreen from '../screens/search/SearchScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Categories') {
            iconName = focused ? 'grid' : 'grid-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Favorites') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        headerShown: true,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
```

## React Web Routing (React Router)

### Installation

```bash
npm install react-router-dom
```

### Router Setup

```typescript
// src/navigation/AppRouter.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import CategoriesScreen from '../screens/categories/CategoriesScreen';
import CategoryContentScreen from '../screens/categories/CategoryContentScreen';
import ContentDetailScreen from '../screens/content/ContentDetailScreen';
import SearchScreen from '../screens/search/SearchScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import PrivateRoute from './PrivateRoute';

const AppRouter = () => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <LoginScreen /> : <Navigate to="/" />} />
        <Route path="/register" element={!isAuthenticated ? <RegisterScreen /> : <Navigate to="/" />} />
        
        <Route path="/" element={<PrivateRoute><HomeScreen /></PrivateRoute>} />
        <Route path="/categories" element={<PrivateRoute><CategoriesScreen /></PrivateRoute>} />
        <Route path="/categories/:id" element={<PrivateRoute><CategoryContentScreen /></PrivateRoute>} />
        <Route path="/contents/:id" element={<PrivateRoute><ContentDetailScreen /></PrivateRoute>} />
        <Route path="/search" element={<PrivateRoute><SearchScreen /></PrivateRoute>} />
        <Route path="/favorites" element={<PrivateRoute><FavoritesScreen /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><ProfileScreen /></PrivateRoute>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
```

### Private Route Component

```typescript
// src/navigation/PrivateRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

interface PrivateRouteProps {
  children: React.ReactElement;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
```

## Route Parameters

### Accessing Route Params

**React Navigation:**
```typescript
import { useRoute } from '@react-navigation/native';

const CategoryContentScreen = () => {
  const route = useRoute();
  const { id } = route.params as { id: string };
  // Use id
};
```

**React Router:**
```typescript
import { useParams } from 'react-router-dom';

const CategoryContentScreen = () => {
  const { id } = useParams<{ id: string }>();
  // Use id
};
```

## Navigation Helpers

### useNavigation Hook

```typescript
// src/hooks/useNavigation.ts
import { useNavigation as useRNNavigation } from '@react-navigation/native';
import { useNavigate as useRRNavigation } from 'react-router-dom';

// For React Native
export const useAppNavigation = () => {
  const navigation = useRNNavigation();
  
  return {
    navigate: (screen: string, params?: any) => {
      navigation.navigate(screen as never, params as never);
    },
    goBack: () => navigation.goBack(),
    replace: (screen: string, params?: any) => {
      navigation.replace(screen as never, params as never);
    },
  };
};

// For React Web
export const useAppNavigation = () => {
  const navigate = useRRNavigation();
  
  return {
    navigate: (path: string) => navigate(path),
    goBack: () => navigate(-1),
    replace: (path: string) => navigate(path, { replace: true }),
  };
};
```

## Deep Linking

### React Native Deep Links

```typescript
// src/navigation/linking.ts
import { LinkingOptions } from '@react-navigation/native';

export const linking: LinkingOptions<any> = {
  prefixes: ['darbna://', 'https://darbnaapp.com'],
  config: {
    screens: {
      Main: {
        screens: {
          Home: 'home',
          Categories: 'categories',
          ContentDetail: 'contents/:id',
          CategoryContent: 'categories/:id',
        },
      },
    },
  },
};

// Usage in AppNavigator
<NavigationContainer linking={linking}>
  {/* ... */}
</NavigationContainer>
```

## Navigation Guards

### Auth Guard

```typescript
// src/navigation/guards/AuthGuard.tsx
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

export const AuthGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigation = useNavigation();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.navigate('Login' as never);
    }
  }, [isAuthenticated, navigation]);

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};
```

