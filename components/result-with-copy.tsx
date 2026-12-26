import { useState } from "react";
import { formatMeetingResult } from "../lib/format-meeting-result";
import type { MeetingResult } from "../types/meeting";
import { SummaryCard } from "./summary-card";

export function ResultWithCopy({ result }: { result: MeetingResult }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">("idle");
  const resultText = formatMeetingResult(result);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(resultText);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <>
      <p>Тестовый пример</p>
      <SummaryCard result={result} />
      <button type="button" onClick={handleCopy}>Копировать итоги</button>
      {copyStatus === "success" && <p role="status">Итоги скопированы.</p>}
      {copyStatus === "error" && (
        <>
          <p role="alert">Не удалось скопировать итоги. Выделите и скопируйте текст вручную.</p>
          <label htmlFor="copy-result">Итоги для ручного копирования</label>
          <textarea id="copy-result" readOnly value={resultText} rows={10} />
        </>
      )}
    </>
  );
}
