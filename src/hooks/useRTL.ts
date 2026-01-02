import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Hook to handle RTL (Right-to-Left) layout direction based on language
 * Updates the document direction when language changes
 */
export const useRTL = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    const language = i18n.language || 'en';
    const isRTL = language === 'ar';
    
    // Update document direction
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
    
    // Update body class for CSS targeting
    document.body.classList.toggle('rtl', isRTL);
    document.body.classList.toggle('ltr', !isRTL);
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('rtl', 'ltr');
    };
  }, [i18n.language]);
};

