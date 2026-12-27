import { useEffect, useId, useRef, useState } from "react";
import styles from "../app/page.module.css";

type CopyButtonProps = {
  text: string;
  label: string;
  showLabel?: boolean;
};

export function CopyButton({ text, label, showLabel = false }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackId = useId();

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  async function handleCopy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("success");
      timerRef.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles["copy-control"]}>
      <button
        type="button"
        className={`${styles["copy-control__button"]} ${showLabel ? styles["copy-control__button--labelled"] : ""}`}
        onClick={handleCopy}
        aria-label={label}
        title={label}
      >
        {status === "success" ? (
          <svg className={`${styles["copy-control__icon"]} ${styles["copy-control__icon--success"]}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
        ) : (
          <svg className={styles["copy-control__icon"]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
        )}
        {showLabel && <span>{status === "success" ? "Скопировано" : "Скопировать всё"}</span>}
      </button>
      <span className={styles["meeting-page__visually-hidden"]} role="status">{status === "success" ? "Скопировано" : ""}</span>
      {status === "error" && (
        <div className={styles["copy-control__fallback"]} role="alert">
          <label htmlFor={fallbackId}>Не удалось скопировать. Скопируйте текст вручную.</label>
          <textarea className={styles["copy-control__textarea"]} id={fallbackId} readOnly value={text} rows={4} onFocus={(event) => event.currentTarget.select()} />
        </div>
      )}
    </div>
  );
}
