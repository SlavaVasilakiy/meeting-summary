import { formatMeetingResult } from '../lib/format-meeting-result';
import { translations, type Language } from '../lib/translations';
import type { MeetingResult } from '../types/meeting';
import styles from '../app/page.module.css';
import { CopyButton } from './copy-button';
import { SummaryCard } from './summary-card';

export function ResultWithCopy({
  result,
  language,
}: {
  result: MeetingResult;
  language: Language;
}) {
  const t = translations[language];

  return (
    <div className={styles['meeting-result']}>
      <div className={styles['meeting-result__toolbar']}>
        <span className={styles['meeting-result__ready']}>
          <span
            className={styles['meeting-result__ready-dot']}
            aria-hidden='true'
          >
            ●
          </span>{' '}
          {t.ready}
        </span>
        <CopyButton
          text={formatMeetingResult(result, language)}
          label={t.copyAllLabel}
          language={language}
          showLabel
        />
      </div>
      <SummaryCard result={result} language={language} />
    </div>
  );
}
