import { useState, useCallback } from 'react';
import { translations } from '../data/translations';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'ru'>('ru');

  const switchLanguage = useCallback((lang: 'en' | 'ru') => {
    setCurrentLanguage(lang);
  }, []);

  const t = translations[currentLanguage];

  return {
    currentLanguage,
    switchLanguage,
    t
  };
};