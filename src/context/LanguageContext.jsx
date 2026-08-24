import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Read saved preference or default to English
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('treek_lang') || 'en';
  });

  const toggleLanguage = () => {
    const newLang = lang === 'en' ? 'ko' : 'en';
    setLang(newLang);
    localStorage.setItem('treek_lang', newLang);
  };

  const t = (keyPath) => {
    const keys = keyPath.split('.');
    let result = translations[lang];
    for (const key of keys) {
      if (result && result[key]) {
        result = result[key];
      } else {
        // Fallback to English if translation key missing
        let fallback = translations['en'];
        for (const fk of keys) {
          fallback = fallback ? fallback[fk] : null;
        }
        return fallback || keyPath;
      }
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
