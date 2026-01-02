import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkAutoLogin } from '../store/slices/authSlice';
import PrivateRoute from './PrivateRoute';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import CategoriesScreen from '../screens/categories/CategoriesScreen';
import CategoryContentScreen from '../screens/categories/CategoryContentScreen';
import ContentDetailScreen from '../screens/content/ContentDetailScreen';
import SearchScreen from '../screens/search/SearchScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import Layout from './Layout';
import Loading from '../components/common/Loading';

const AppRouter: React.FC = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const isLoading = useAppSelector((state) => state.auth.isLoading);

  useEffect(() => {
    dispatch(checkAutoLogin());
  }, [dispatch]);

  if (isLoading) {
    return <Loading fullScreen message="Loading..." />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <LoginScreen /> : <Navigate to="/" />} />
        <Route path="/register" element={!isAuthenticated ? <RegisterScreen /> : <Navigate to="/" />} />
        
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout>
                <HomeScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <PrivateRoute>
              <Layout>
                <CategoriesScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/categories/:id"
          element={
            <PrivateRoute>
              <Layout>
                <CategoryContentScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/contents/:id"
          element={
            <PrivateRoute>
              <Layout>
                <ContentDetailScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/search"
          element={
            <PrivateRoute>
              <Layout>
                <SearchScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/favorites"
          element={
            <PrivateRoute>
              <Layout>
                <FavoritesScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Layout>
                <ProfileScreen />
              </Layout>
            </PrivateRoute>
          }
        />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;

