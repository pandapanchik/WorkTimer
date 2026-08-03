import { createContext, useContext, useState, useCallback } from 'react';
import { t as translate } from '../i18n';

const LangContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('wms_lang') || 'en');

  const changeLang = useCallback((l) => {
    setLang(l);
    localStorage.setItem('wms_lang', l);
  }, []);

  const t = useCallback((key) => translate(lang, key), [lang]);

  return (
    <LangContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
};
