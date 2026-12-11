import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Bilingual, Locale, PolarityTheme } from '@/types';

interface AppContextValue {
  locale: Locale;
  isZh: boolean;
  toggleLocale: () => void;
  t: (text: Bilingual) => string;
  polarity: PolarityTheme;
  togglePolarity: () => void;
  setPolarity: (next: PolarityTheme) => void;
  awakened: boolean;
  triggerAwaken: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'zh';
    const saved = window.localStorage.getItem('nz-locale');
    return saved === 'en' ? 'en' : 'zh';
  });

  const [polarity, setPolarityState] = useState<PolarityTheme>(() => {
    if (typeof window === 'undefined') return 'demon';
    const saved = window.localStorage.getItem('nz-polarity');
    return saved === 'pearl' ? 'pearl' : 'demon';
  });

  const [awakened, setAwakened] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (polarity === 'demon') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    window.localStorage.setItem('nz-polarity', polarity);
  }, [polarity]);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    window.localStorage.setItem('nz-locale', locale);
  }, [locale]);

  const toggleLocale = () => setLocale((prev) => (prev === 'zh' ? 'en' : 'zh'));

  const togglePolarity = () =>
    setPolarityState((prev) => (prev === 'demon' ? 'pearl' : 'demon'));

  const setPolarity = (next: PolarityTheme) => setPolarityState(next);

  const t = (text: Bilingual) => (locale === 'zh' ? text.zh : text.en);

  const triggerAwaken = () => {
    setAwakened(true);
    window.setTimeout(() => setAwakened(false), 1800);
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        isZh: locale === 'zh',
        toggleLocale,
        t,
        polarity,
        togglePolarity,
        setPolarity,
        awakened,
        triggerAwaken,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
