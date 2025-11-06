import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  text: Record<string, string>;
  dir: 'ltr' | 'rtl';
}

const translations = {
    en: {
        navHome: 'Home',
        navStories: 'Stories',
        navCreate: 'Create Idea',
        navAbout: 'About',
        navContact: 'Contact',
    },
    ar: {
        navHome: 'الرئيسية',
        navStories: 'القصص',
        navCreate: 'ابتكر فكرة',
        navAbout: 'من نحن',
        navContact: 'اتصل بنا',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'ar';
  });
  
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const setLanguage = (lang: Language) => {
    localStorage.setItem('language', lang);
    setLanguageState(lang);
  };

  const text = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, text, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
