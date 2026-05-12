import { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

function detectDefaultLanguage() {
  const saved = localStorage.getItem('app_language');
  if (saved) return saved;
  const browserLang = navigator.language || navigator.userLanguage || 'pt';
  return browserLang.startsWith('pt') ? 'pt' : 'es';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useLocalStorage('app_language', detectDefaultLanguage());

  const setLang = (newLang) => {
    setLangState(newLang);
  };

  // t('nav.home') → translations[lang].nav.home
  const t = (key) => {
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
      value = value?.[k];
    }
    return value ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
