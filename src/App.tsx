import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import AppRouter from './navigation/AppRouter';
import { useRTL } from './hooks/useRTL';
import { useAccessibilitySettings } from './hooks/useAccessibilitySettings';
import './i18n';
import './App.css';

const AppContent: React.FC = () => {
  // Handle RTL layout based on language
  useRTL();
  
  // Handle accessibility settings (dark mode, font size, etc.)
  useAccessibilitySettings();
  
  return <AppRouter />;
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;

