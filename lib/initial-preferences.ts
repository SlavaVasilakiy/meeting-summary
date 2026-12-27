import { cookies } from 'next/headers';
import { languageCookie, themeCookie, type Theme } from './preferences';
import type { Language } from './translations';

export async function getInitialPreferences() {
  const cookieStore = await cookies();
  const language = cookieStore
    .getAll(languageCookie)
    .find((cookie) => cookie.value === 'ru' || cookie.value === 'en')?.value;
  const theme = cookieStore
    .getAll(themeCookie)
    .find(
      (cookie) => cookie.value === 'light' || cookie.value === 'dark',
    )?.value;

  const initialLanguage: Language = language === 'en' ? 'en' : 'ru';
  const initialTheme: Theme = theme === 'dark' ? 'dark' : 'light';
  return { initialLanguage, initialTheme };
}
