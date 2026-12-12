import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { kn } from '../locales/kn';
import { en } from '../locales/en';
import type { BilingualText, Language } from '../types/portfolio';

type LocaleDictionary = typeof kn | typeof en;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: LocaleDictionary;
  pick: (text: BilingualText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'vishwaroopa_portfolio_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'kn';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'en' || urlLang === 'kn') {
    return urlLang;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'en' || stored === 'kn') {
    return stored;
  }
  return 'kn';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'kn' ? 'en' : 'kn'));
  }, []);

  const pick = useCallback(
    (text: BilingualText) => text[lang],
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: lang === 'kn' ? kn : en,
      pick,
    }),
    [lang, setLang, toggleLang, pick]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
