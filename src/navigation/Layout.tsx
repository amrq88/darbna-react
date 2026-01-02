import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { t } = useTranslation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="layout">
      <nav className="layout-nav">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
          <span className="nav-icon">🏠</span>
          <span className="nav-label">{t('home.title')}</span>
        </Link>
        <Link to="/categories" className={`nav-link ${isActive('/categories') ? 'active' : ''}`}>
          <span className="nav-icon">📁</span>
          <span className="nav-label">{t('categories.title')}</span>
        </Link>
        <Link to="/search" className={`nav-link ${isActive('/search') ? 'active' : ''}`}>
          <span className="nav-icon">🔍</span>
          <span className="nav-label">{t('search.title')}</span>
        </Link>
        <Link to="/favorites" className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}>
          <span className="nav-icon">❤️</span>
          <span className="nav-label">{t('favorites.title')}</span>
        </Link>
        <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
          <span className="nav-icon">👤</span>
          <span className="nav-label">{t('profile.title')}</span>
        </Link>
      </nav>
      <main className="layout-main">{children}</main>
    </div>
  );
};

export default Layout;

