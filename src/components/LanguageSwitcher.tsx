import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  currentLanguage: 'ru' | 'en';
  onLanguageChange: (lang: 'en' | 'ru') => void;
  isScrolled?: boolean;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLanguage,
  onLanguageChange,
  isScrolled = false,
}) => {
  return (
    <div className="flex items-center space-x-2">
      <Globe
        className={`w-4 h-4 ${isScrolled ? 'text-gray-600' : 'text-gray-800'}`}
      />
      <div className="flex space-x-1">
        <button
          onClick={() => onLanguageChange('en')}
          className={`px-2 py-1 text-sm rounded transition-colors ${
            currentLanguage === 'en'
              ? 'bg-amber-600 text-gray-800'
              : `${
                  isScrolled
                    ? 'text-gray-600 hover:text-gray-800'
                    : 'text-gray-800 hover:text-amber-300'
                }`
          }`}
        >
          EN
        </button>
        <button
          onClick={() => onLanguageChange('ru')}
          className={`px-2 py-1 text-sm rounded transition-colors ${
            currentLanguage === 'ru'
              ? 'bg-amber-600 text-gray-800'
              : `${
                  isScrolled
                    ? 'text-gray-600 hover:text-amber-600'
                    : 'text-gray-800 hover:text-amber-300'
                }`
          }`}
        >
          RU
        </button>
      </div>
    </div>
  );
};

export default LanguageSwitcher;
