import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from 'react';
import { translations, type Language } from '../lib/translations';
import styles from '../app/page.module.css';

type Props = {
  language: Language;
  meetingText: string;
  isProcessing: boolean;
  onTextChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
};

export function MeetingInput({
  language,
  meetingText,
  isProcessing,
  onTextChange,
  onSubmit,
}: Props) {
  const t = translations[language];
  const [isHintVisible, setIsHintVisible] = useState(false);
  const submitWrapRef = useRef<HTMLSpanElement>(null);
  const isTextEmpty = meetingText.trim().length === 0;
  const isSubmitDisabled = isTextEmpty || isProcessing;
  const emptyTextHint = t.emptyTextHint;

  useEffect(() => {
    if (!isHintVisible) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsHintVisible(false);
    }

    function handleOutsidePointer(event: PointerEvent) {
      if (!submitWrapRef.current?.contains(event.target as Node)) {
        setIsHintVisible(false);
      }
    }

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handleOutsidePointer);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', handleOutsidePointer);
    };
  }, [isHintVisible]);

  return (
    <section
      className={`${styles['meeting-page__panel']} ${styles['meeting-page__panel--input']}`}
      aria-labelledby='input-title'
    >
      <div className={styles['meeting-page__panel-heading']}>
        <div>
          <h2 id='input-title' className={styles['meeting-page__panel-title']}>
            {t.inputTitle}
          </h2>
        </div>
      </div>
      <form
        id='meeting-form'
        className={styles['meeting-page__form']}
        onSubmit={onSubmit}
      >
        <label
          className={styles['meeting-page__visually-hidden']}
          htmlFor='meeting-text'
        >
          {t.inputTitle}
        </label>
        <span
          id='meeting-text-hint'
          className={styles['meeting-page__visually-hidden']}
        >
          {emptyTextHint}
        </span>
        <textarea
          id='meeting-text'
          className={styles['meeting-page__textarea']}
          value={meetingText}
          onChange={(event) => {
            setIsHintVisible(false);
            onTextChange(event);
          }}
          onFocus={() => setIsHintVisible(false)}
          onPointerDown={() => setIsHintVisible(false)}
          placeholder={emptyTextHint}
          aria-describedby={
            isTextEmpty && !isProcessing ? 'meeting-text-hint' : undefined
          }
          disabled={isProcessing}
        />
        <div className={styles['meeting-page__form-footer']}>
          <span
            ref={submitWrapRef}
            className={`${styles['meeting-page__submit-wrap']} ${isSubmitDisabled ? styles['meeting-page__submit-wrap--disabled'] : ''}`}
            onPointerEnter={(event) => {
              if (
                event.pointerType !== 'touch' &&
                isTextEmpty &&
                !isProcessing
              ) {
                setIsHintVisible(true);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== 'touch') setIsHintVisible(false);
            }}
            onPointerDown={() => {
              if (isTextEmpty && !isProcessing) setIsHintVisible(true);
            }}
          >
            {isTextEmpty && !isProcessing && isHintVisible && (
              <span className={styles['meeting-page__hint']} aria-hidden='true'>
                <span className={styles['meeting-page__hint-text']}>
                  {emptyTextHint}
                </span>
              </span>
            )}
            <button
              className={styles['meeting-page__submit']}
              type='submit'
              disabled={isSubmitDisabled}
            >
              <span
                className={
                  isProcessing ? styles['meeting-page__shimmer'] : undefined
                }
              >
                {t.submit}
              </span>
            </button>
          </span>
        </div>
      </form>
    </section>
  );
}
