import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUserSettings } from '../store/slices/userSlice';
import { getItem, setItem } from '../utils/storage';
import { UserSettings } from '../types/user.types';

const applyAccessibilitySettings = (settings: Partial<UserSettings>) => {
  const root = document.documentElement;
  const body = document.body;
  
  // Apply font size
  if (settings.font_size) {
    root.setAttribute('data-font-size', settings.font_size);
  } else {
    // Default to medium if not set
    root.setAttribute('data-font-size', 'medium');
  }
  
  // Apply high contrast
  if (settings.high_contrast) {
    root.classList.add('high-contrast');
    body.classList.add('high-contrast');
  } else {
    root.classList.remove('high-contrast');
    body.classList.remove('high-contrast');
  }
  
  // Apply dark mode
  if (settings.dark_mode) {
    root.classList.add('dark-mode');
    body.classList.add('dark-mode');
  } else {
    root.classList.remove('dark-mode');
    body.classList.remove('dark-mode');
  }
  
  // Apply screen reader optimizations
  if (settings.screen_reader) {
    root.classList.add('screen-reader-optimized');
    body.classList.add('screen-reader-optimized');
    body.setAttribute('aria-live', 'polite');
  } else {
    root.classList.remove('screen-reader-optimized');
    body.classList.remove('screen-reader-optimized');
    body.removeAttribute('aria-live');
  }
};

export const useAccessibilitySettings = () => {
  const dispatch = useAppDispatch();
  const { settings, isLoadingSettings } = useAppSelector((state) => state.user);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Load settings from localStorage immediately for instant application
    const loadSettingsFromStorage = async () => {
      try {
        const storedSettings = await getItem('accessibility_settings');
        if (storedSettings) {
          const parsedSettings = JSON.parse(storedSettings) as Partial<UserSettings>;
          applyAccessibilitySettings(parsedSettings);
        }
      } catch (error) {
        console.error('Error loading settings from storage:', error);
      }
    };

    // Load from localStorage first (instant)
    loadSettingsFromStorage();

    // If user is authenticated, fetch settings from API
    if (isAuthenticated) {
      dispatch(fetchUserSettings());
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    // Apply settings from Redux when they're loaded
    if (settings) {
      applyAccessibilitySettings(settings);
      // Also save to localStorage as backup
      setItem('accessibility_settings', JSON.stringify(settings));
    }
  }, [settings]);
};

