import { useEffect, useRef, useState } from 'react';
import { translations, type Language } from '../lib/translations';
import type { Theme } from '../lib/preferences';
import styles from '../app/page.module.css';

type Props = {
  language: Language;
  theme: Theme;
  onLanguageChange: (language: Language) => void;
  onThemeToggle: () => void;
};

export function PreferencesControls({
  language,
  theme,
  onLanguageChange,
  onThemeToggle,
}: Props) {
  const t = translations[language];
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isLanguageMenuOpen) return;

    function handleOutsidePointer(event: PointerEvent) {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        setIsLanguageMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointer);
    return () =>
      document.removeEventListener('pointerdown', handleOutsidePointer);
  }, [isLanguageMenuOpen]);

  return (
    <div className={styles['meeting-page__preferences']}>
      <div
        className={styles['meeting-page__language-menu']}
        ref={languageMenuRef}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsLanguageMenuOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isLanguageMenuOpen) {
            setIsLanguageMenuOpen(false);
            languageButtonRef.current?.focus();
          }
        }}
      >
        <button
          className={styles['meeting-page__language']}
          ref={languageButtonRef}
          type='button'
          aria-label={`${t.language}: ${language.toUpperCase()}`}
          aria-expanded={isLanguageMenuOpen}
          aria-controls='language-options'
          onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
        >
          {language.toUpperCase()}
        </button>
        <div
          id='language-options'
          className={`${styles['meeting-page__language-options']} ${
            isLanguageMenuOpen ?
              styles['meeting-page__language-options--open']
            : ''
          }`}
          role='group'
          aria-label={t.language}
          aria-hidden={!isLanguageMenuOpen}
        >
          {(['ru', 'en'] as const).map((option) => (
            <button
              className={styles['meeting-page__language-option']}
              type='button'
              key={option}
              lang={option}
              aria-pressed={language === option}
              tabIndex={isLanguageMenuOpen ? 0 : -1}
              onClick={() => {
                onLanguageChange(option);
                setIsLanguageMenuOpen(false);
                languageButtonRef.current?.focus();
              }}
            >
              {option === 'ru' ? 'Русский' : 'English'}
            </button>
          ))}
        </div>
      </div>
      <button
        className={styles['meeting-page__theme']}
        type='button'
        title={theme === 'light' ? t.switchToDark : t.switchToLight}
        onClick={onThemeToggle}
      >
        <span
          className={`${styles['meeting-page__visually-hidden']} ${styles['meeting-page__theme--light']}`}
        >
          {t.switchToDark}
        </span>
        <span
          className={`${styles['meeting-page__visually-hidden']} ${styles['meeting-page__theme--dark']}`}
        >
          {t.switchToLight}
        </span>
        <svg
          className={styles['meeting-page__theme--dark']}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.7'
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <path d='M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z' />
        </svg>
        <svg
          className={styles['meeting-page__theme--light']}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.7'
          strokeLinecap='round'
          aria-hidden='true'
        >
          <circle cx='12' cy='12' r='4' />
          <path d='M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42' />
        </svg>
      </button>
    </div>
  );
}
