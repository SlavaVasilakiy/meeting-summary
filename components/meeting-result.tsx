import { translations, type Language } from '../lib/translations';
import type { MeetingResult as MeetingResultData } from '../types/meeting';
import { ResultWithCopy } from './result-with-copy';
import styles from '../app/page.module.css';

export type MeetingError = 'generic' | 'request-rejected' | null;

type Props = {
  language: Language;
  result: MeetingResultData | null;
  isProcessing: boolean;
  error: MeetingError;
};

export function MeetingResult({
  language,
  result,
  isProcessing,
  error,
}: Props) {
  const t = translations[language];

  return (
    <section
      className={`${styles['meeting-page__panel']} ${styles['meeting-page__panel--result']}`}
      aria-labelledby='result-title'
      aria-busy={isProcessing}
    >
      <div className={styles['meeting-page__panel-heading']}>
        <div>
          <h2 id='result-title' className={styles['meeting-page__panel-title']}>
            {t.resultTitle}
          </h2>
        </div>
      </div>
      {isProcessing && (
        <div className={styles['meeting-page__empty']}>
          <span className={styles['meeting-page__loader']} aria-hidden='true' />
          <p className={styles['meeting-page__shimmer']}>{t.processing}</p>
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
            {error === 'request-rejected' ?
              t.requestRejectedError
            : t.genericError}
          </h3>
          <p className={styles['meeting-page__empty-description']}>
            {error === 'request-rejected' ? t.textSaved : t.textSavedRetry}
          </p>
          <button
            className={styles['meeting-page__retry']}
            type='submit'
            form='meeting-form'
          >
            {t.retry}
          </button>
        </div>
      )}
      {!isProcessing && !error && !result && (
        <div className={styles['meeting-page__empty']}>
          <h3 className={styles['meeting-page__empty-title']}>
            {t.emptyResultTitle}
          </h3>
          <p className={styles['meeting-page__empty-description']}>
            {t.emptyResultDescription}
          </p>
        </div>
      )}
      {result && <ResultWithCopy result={result} language={language} />}
    </section>
  );
}
