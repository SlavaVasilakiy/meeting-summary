import { useState } from 'react';
import { languageCookie, themeCookie, type Theme } from '../lib/preferences';
import { translations, type Language } from '../lib/translations';

function savePreference(name: string, value: string) {
  try {
    document.cookie = `${name}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
  } catch {
    // The preference still works until the page is reloaded.
  }
}

export function usePreferences(initialLanguage: Language, initialTheme: Theme) {
  const [language, setLanguage] = useState(initialLanguage);
  const [theme, setTheme] = useState(initialTheme);
  const [hasChangedTheme, setHasChangedTheme] = useState(false);

  function changeLanguage(nextLanguage: Language) {
    document.documentElement.lang = nextLanguage;
    setLanguage(nextLanguage);
    savePreference(languageCookie, nextLanguage);
  }

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    setHasChangedTheme(true);
    savePreference(themeCookie, nextTheme);
  }

  return {
    language,
    theme,
    hasChangedTheme,
    t: translations[language],
    changeLanguage,
    toggleTheme,
  };
}
