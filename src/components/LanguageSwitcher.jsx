import React, { useState } from 'react';
import { useLanguage, languages } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
  const { currentLanguage, setCurrentLanguage } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  const languageNames = {
    [languages.ENGLISH]: { name: 'English', flag: '🇬🇧', short: 'EN' },
    [languages.AMHARIC]: { name: 'አማርኛ', flag: '🇪🇹', short: 'አማ' },
    [languages.OROMO]: { name: 'Oromoo', flag: '🇪🇹', short: 'OR' },
    [languages.TIGRINYA]: { name: 'ትግርኛ', flag: '🇪🇹', short: 'ትግ' }
  };

  const handleLanguageChange = (lang) => {
    setCurrentLanguage(lang);
    localStorage.setItem('preferredLanguage', lang);
  };

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-200">
        <Globe size={18} className="text-gray-600" />
        <span className="font-medium text-gray-700">{languageNames[currentLanguage].short}</span>
      </button>
      
      {isHovered && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
          {Object.entries(languages).map(([key, lang]) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`w-full text-left px-4 py-3 hover:bg-orange-50 transition-colors duration-150 flex items-center gap-3 ${
                currentLanguage === lang ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
              }`}
            >
              <span className="text-xl">{languageNames[lang].flag}</span>
              <span className={`flex-1 ${currentLanguage === lang ? 'font-semibold' : ''}`}>
                {languageNames[lang].name}
              </span>
              {currentLanguage === lang && (
                <span className="text-orange-500">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;