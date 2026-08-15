import React, { createContext, useContext, useState, useEffect } from 'react';
import { LanguageCode } from '../types';
import { translations, TranslationSchema, getTranslatedPlant, getTranslatedDisease } from './translations';
import { useAuth } from '../context/AuthContext';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: keyof TranslationSchema, params?: Record<string, string>) => string;
  tPlant: (plantName: string) => string;
  tDisease: (diseaseName: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, updateUser } = useAuth();
  
  // Initialize language from localStorage or user preferred language or default 'en'
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('agrizenith_lang') as LanguageCode;
    if (saved && ['en', 'ta', 'hi'].includes(saved)) {
      return saved;
    }
    return 'en';
  });

  // Sync when user logs in with preferred language
  useEffect(() => {
    if (user?.preferredLanguage && ['en', 'ta', 'hi'].includes(user.preferredLanguage)) {
      setLanguageState(user.preferredLanguage);
      localStorage.setItem('agrizenith_lang', user.preferredLanguage);
    }
  }, [user?.id, user?.preferredLanguage]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('agrizenith_lang', lang);
    if (user) {
      updateUser({ ...user, preferredLanguage: lang });
    }
  };

  const t = (key: keyof TranslationSchema, params?: Record<string, string>): string => {
    const dict = translations[language] || translations['en'];
    let text = dict[key] || translations['en'][key] || key;
    if (params) {
      Object.entries(params).forEach(([paramKey, paramVal]) => {
        text = text.replace(`{${paramKey}}`, paramVal);
      });
    }
    return text;
  };

  const tPlant = (plantName: string): string => {
    return getTranslatedPlant(plantName, language);
  };

  const tDisease = (diseaseName: string): string => {
    return getTranslatedDisease(diseaseName, language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, tPlant, tDisease }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
