import { useEffect, useState, useSyncExternalStore } from 'react';
import { translations, type Language } from '../lib/translations';

export type Theme = 'light' | 'dark';

// The server and the first client render use the same defaults.
const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function readPreference(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Preferences still work for the current page when storage is unavailable.
  }
}

export function usePreferences() {
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(
    null,
  );
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [hasChangedTheme, setHasChangedTheme] = useState(false);
  const storedLanguage =
    hydrated ? readPreference('meeting-summary-language') : null;
  const storedTheme = hydrated ? readPreference('meeting-summary-theme') : null;
  const language = selectedLanguage ?? (storedLanguage === 'en' ? 'en' : 'ru');
  const theme = selectedTheme ?? (storedTheme === 'dark' ? 'dark' : 'light');
  const t = translations[language];
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(nextLanguage: Language) {
    setSelectedLanguage(nextLanguage);
    savePreference('meeting-summary-language', nextLanguage);
  }

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setHasChangedTheme(true);
    setSelectedTheme(nextTheme);
    savePreference('meeting-summary-theme', nextTheme);
  }

  return { language, theme, hasChangedTheme, t, changeLanguage, toggleTheme };
}
