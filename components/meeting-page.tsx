'use client';

import { useRef, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { MeetingInput } from './meeting-input';
import { MeetingResult, type MeetingError } from './meeting-result';
import { PreferencesControls } from './preferences-controls';
import { usePreferences } from '../hooks/use-preferences';
import type { Theme } from '../lib/preferences';
import type { Language } from '../lib/translations';
import type { MeetingResult as MeetingResultData } from '../types/meeting';
import styles from '../app/page.module.css';

export function MeetingPage({
  initialLanguage,
  initialTheme,
}: {
  initialLanguage: Language;
  initialTheme: Theme;
}) {
  const { language, theme, hasChangedTheme, t, changeLanguage, toggleTheme } =
    usePreferences(initialLanguage, initialTheme);
  const [meetingText, setMeetingText] = useState('');
  const [result, setResult] = useState<MeetingResultData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<MeetingError>(null);
  const processingRef = useRef(false);
  const isTextEmpty = meetingText.trim().length === 0;

  function handleTextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setMeetingText(event.target.value);
    setResult(null);
    setError(null);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isTextEmpty || processingRef.current) return;

    processingRef.current = true;
    setIsProcessing(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: meetingText, language }),
      });

      if (!response.ok) {
        setError(response.status === 429 ? 'request-rejected' : 'generic');
        return;
      }

      setResult((await response.json()) as MeetingResultData);
    } catch {
      setError('generic');
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }

  return (
    <main
      className={styles['meeting-page']}
      data-animate-theme={hasChangedTheme || undefined}
      lang={language}
    >
      <header className={styles['meeting-page__header']}>
        <div className={styles['meeting-page__topbar']}>
          <div className={styles['meeting-page__brand']}>
            <svg
              className={styles['meeting-page__brand-mark']}
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.7'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M6 3.5h8l4 4v13H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z' />
              <path d='M14 3.5v4h4M8 13l1.8 1.8L14 10.5M8 18h6' />
            </svg>
            <span>Meeting Summary</span>
          </div>
          <PreferencesControls
            language={language}
            theme={theme}
            onLanguageChange={changeLanguage}
            onThemeToggle={toggleTheme}
          />
        </div>
        <h1 className={styles['meeting-page__title']}>{t.title}</h1>
        <p className={styles['meeting-page__subtitle']}>{t.subtitle}</p>
      </header>

      <span className={styles['meeting-page__visually-hidden']} role='status'>
        {isProcessing && t.processing}
        {!isProcessing && result && t.completed}
      </span>

      <div className={styles['meeting-page__workspace']}>
        <MeetingInput
          language={language}
          meetingText={meetingText}
          isProcessing={isProcessing}
          onTextChange={handleTextChange}
          onSubmit={handleSubmit}
        />

        <MeetingResult
          language={language}
          result={result}
          isProcessing={isProcessing}
          error={error}
        />
      </div>
    </main>
  );
}
