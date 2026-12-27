import { formatMeetingResult } from "../lib/format-meeting-result";
import type { MeetingResult } from "../types/meeting";
import styles from "../app/page.module.css";
import { CopyButton } from "./copy-button";
import { SummaryCard } from "./summary-card";

export function ResultWithCopy({ result }: { result: MeetingResult }) {
  return (
    <div className={styles["meeting-result"]}>
      <div className={styles["meeting-result__toolbar"]}>
        <span className={styles["meeting-result__ready"]}><span className={styles["meeting-result__ready-dot"]} aria-hidden="true">●</span> Готово</span>
        <CopyButton text={formatMeetingResult(result)} label="Скопировать все итоги" showLabel />
      </div>
      <SummaryCard result={result} />
    </div>
  );
}
