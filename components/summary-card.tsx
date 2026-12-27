import type { MeetingResult } from '../types/meeting';
import { formatTask } from '../lib/format-meeting-result';
import { translations, type Language } from '../lib/translations';
import styles from '../app/page.module.css';
import { CopyButton } from './copy-button';

export function SummaryCard({
  result,
  language,
}: {
  result: MeetingResult;
  language: Language;
}) {
  const t = translations[language];
  return (
    <div className={styles['meeting-result__content']}>
      <section className={styles['result-card']}>
        <div className={styles['result-card__heading']}>
          <h3 className={styles['result-card__title']}>{t.resultTitle}</h3>
          <CopyButton
            text={result.summary}
            label={t.copySummary}
            language={language}
          />
        </div>
        <p className={styles['result-card__text']}>{result.summary}</p>
      </section>

      <section className={styles['meeting-result__section']}>
        <div className={styles['meeting-result__section-heading']}>
          <h3 className={styles['meeting-result__section-title']}>{t.tasks}</h3>
          <span className={styles['meeting-result__count']}>
            {result.tasks.length}
          </span>
        </div>
        {result.tasks.length === 0 ?
          <p className={styles['meeting-result__empty-tasks']}>{t.noTasks}</p>
        : <ul className={styles['meeting-result__tasks']}>
            {result.tasks.map((task, index) => (
              <li className={styles['result-card']} key={index}>
                <div className={styles['result-card__heading']}>
                  <p className={styles['result-card__task-title']}>
                    {task.action}
                  </p>
                  <CopyButton
                    text={formatTask(task, language)}
                    label={`${t.copyTask}: ${task.action}`}
                    language={language}
                  />
                </div>
                <div className={styles['result-card__details']}>
                  <p className={styles['result-card__detail']}>
                    <span className={styles['result-card__detail-label']}>
                      {t.assignee}
                    </span>{' '}
                    {task.assignee.value ?? t.unassigned}
                  </p>
                  {task.assignee.options.length > 0 && (
                    <p className={styles['result-card__detail']}>
                      <span className={styles['result-card__detail-label']}>
                        {t.options}
                      </span>{' '}
                      {task.assignee.options.join(', ')}
                    </p>
                  )}
                  <p className={styles['result-card__detail']}>
                    <span className={styles['result-card__detail-label']}>
                      {t.deadline}
                    </span>{' '}
                    {task.deadline.value ?? t.noDeadline}
                  </p>
                  {task.deadline.options.length > 0 && (
                    <>
                      <p className={styles['result-card__detail']}>
                        <span className={styles['result-card__detail-label']}>
                          {t.options}
                        </span>{' '}
                        {task.deadline.options.join(', ')}
                      </p>
                      {task.deadline.value === null && (
                        <p className={styles['result-card__detail']}>
                          {t.notDecided}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        }
      </section>

      {(result.openQuestions.length > 0 || result.suggestions.length > 0) && (
        <hr className={styles['meeting-result__divider']} aria-hidden='true' />
      )}

      {result.openQuestions.length > 0 && (
        <section className={styles['result-card']}>
          <div className={styles['result-card__heading']}>
            <h3 className={styles['result-card__title']}>{t.questions}</h3>
            <CopyButton
              text={result.openQuestions
                .map((question) => `- ${question}`)
                .join('\n')}
              label={t.copyQuestions}
              language={language}
            />
          </div>
          <ul className={styles['result-card__list']}>
            {result.openQuestions.map((question, index) => (
              <li className={styles['result-card__list-item']} key={index}>
                {question}
              </li>
            ))}
          </ul>
        </section>
      )}
      {result.suggestions.length > 0 && (
        <section className={styles['result-card']}>
          <div className={styles['result-card__heading']}>
            <h3 className={styles['result-card__title']}>{t.suggestions}</h3>
            <CopyButton
              text={result.suggestions
                .map((suggestion) => `- ${suggestion}`)
                .join('\n')}
              label={t.copySuggestions}
              language={language}
            />
          </div>
          <ul className={styles['result-card__list']}>
            {result.suggestions.map((suggestion, index) => (
              <li className={styles['result-card__list-item']} key={index}>
                {suggestion}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
