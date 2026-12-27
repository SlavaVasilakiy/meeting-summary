'use client';

import { useRef, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { ResultWithCopy } from '../components/result-with-copy';
import type { MeetingResult } from '../types/meeting';
import styles from './page.module.css';

export default function Home() {
  const [meetingText, setMeetingText] = useState('');
  const [result, setResult] = useState<MeetingResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const processingRef = useRef(false);
  const isTextEmpty = meetingText.trim().length === 0;
  const isSubmitDisabled = isTextEmpty || isProcessing;
  const emptyTextHint = 'Введите текст встречи, чтобы сформировать итоги';

  function handleTextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setMeetingText(event.target.value);
    setResult(null);
    setError('');
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isTextEmpty || processingRef.current) return;

    processingRef.current = true;
    setIsProcessing(true);
    setResult(null);
    setError('');

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: meetingText }),
      });

      if (!response.ok) throw new Error('Не удалось сформировать итоги.');

      setResult((await response.json()) as MeetingResult);
    } catch {
      setError('Не удалось сформировать итоги. Попробуйте ещё раз.');
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }

  return (
    <main className={styles['meeting-page']}>
      <header className={styles['meeting-page__header']}>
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
        <h1 className={styles['meeting-page__title']}>
          Встречи становятся понятнее
        </h1>
        <p className={styles['meeting-page__subtitle']}>
          Превратите текст встречи в ясные итоги и следующие шаги.
        </p>
      </header>

      <div className={styles['meeting-page__workspace']}>
        <section
          className={`${styles['meeting-page__panel']} ${styles['meeting-page__panel--input']}`}
          aria-labelledby='input-title'
        >
          <div className={styles['meeting-page__panel-heading']}>
            <div>
              <h2
                id='input-title'
                className={styles['meeting-page__panel-title']}
              >
                Текст встречи
              </h2>
            </div>
          </div>
          <form
            id='meeting-form'
            className={styles['meeting-page__form']}
            onSubmit={handleSubmit}
          >
            <label
              className={styles['meeting-page__visually-hidden']}
              htmlFor='meeting-text'
            >
              Текст встречи
            </label>
            <textarea
              id='meeting-text'
              className={styles['meeting-page__textarea']}
              value={meetingText}
              onChange={handleTextChange}
              placeholder={emptyTextHint}
              disabled={isProcessing}
            />
            <div className={styles['meeting-page__form-footer']}>
              <span
                title={isTextEmpty ? emptyTextHint : undefined}
                className={`${styles['meeting-page__submit-wrap']} ${isSubmitDisabled ? styles['meeting-page__submit-wrap--disabled'] : ''}`}
              >
                <button
                  className={styles['meeting-page__submit']}
                  type='submit'
                  disabled={isSubmitDisabled}
                  title={isTextEmpty ? emptyTextHint : undefined}
                >
                  <span
                    className={
                      isProcessing ? styles['meeting-page__shimmer'] : undefined
                    }
                  >
                    Сформировать итоги
                  </span>
                </button>
              </span>
            </div>
          </form>
        </section>

        <section
          className={`${styles['meeting-page__panel']} ${styles['meeting-page__panel--result']}`}
          aria-labelledby='result-title'
          aria-busy={isProcessing}
        >
          <div className={styles['meeting-page__panel-heading']}>
            <div>
              <h2
                id='result-title'
                className={styles['meeting-page__panel-title']}
              >
                Резюме встречи
              </h2>
            </div>
          </div>
          {isProcessing && (
            <div className={styles['meeting-page__empty']} role='status'>
              <span
                className={styles['meeting-page__loader']}
                aria-hidden='true'
              />
              <p className={styles['meeting-page__shimmer']}>
                Формируем итоги...
              </p>
            </div>
          )}
          {error && (
            <div className={styles['meeting-page__empty']} role='alert'>
              <span
                className={styles['meeting-page__empty-icon']}
                aria-hidden='true'
              >
                !
              </span>
              <h3 className={styles['meeting-page__empty-title']}>
                Не удалось сформировать итоги
              </h3>
              <p className={styles['meeting-page__empty-description']}>
                Текст встречи сохранён. Попробуйте ещё раз.
              </p>
              <button
                className={styles['meeting-page__retry']}
                type='submit'
                form='meeting-form'
              >
                Попробовать ещё раз
              </button>
            </div>
          )}
          {!isProcessing && !error && !result && (
            <div className={styles['meeting-page__empty']}>
              <h3 className={styles['meeting-page__empty-title']}>
                Здесь появятся итоги встречи
              </h3>
              <p className={styles['meeting-page__empty-description']}>
                Вставьте текст и нажмите «Сформировать итоги».
              </p>
            </div>
          )}
          {result && <ResultWithCopy result={result} />}
        </section>
      </div>
    </main>
  );
}
