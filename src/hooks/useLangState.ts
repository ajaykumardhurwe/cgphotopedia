import { useCallback, useEffect, useState } from 'react';

type Lang = 'en' | 'hi';

function getInitialLang(): Lang {
  const saved = localStorage.getItem('cgp-lang');
  if (saved === 'en' || saved === 'hi') return saved;
  return navigator.language.toLowerCase().startsWith('hi') ? 'hi' : 'en';
}

export function useLangState(): { lang: Lang; setLang: (l: Lang) => void } {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<Lang>).detail;
      if (detail === 'en' || detail === 'hi') setLangState(detail);
    };
    window.addEventListener('cgp-lang', handler);
    return () => window.removeEventListener('cgp-lang', handler);
  }, []);

  const setLang = useCallback((l: Lang) => {
    localStorage.setItem('cgp-lang', l);
    setLangState(l);
    window.dispatchEvent(new CustomEvent('cgp-lang', { detail: l }));
  }, []);

  return { lang, setLang };
}
