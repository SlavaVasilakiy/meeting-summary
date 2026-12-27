"use client";

import { useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { ResultWithCopy } from "../components/result-with-copy";
import type { MeetingResult } from "../types/meeting";

export default function Home() {
  const [meetingText, setMeetingText] = useState("");
  const [result, setResult] = useState<MeetingResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const processingRef = useRef(false);
  const isTextEmpty = meetingText.trim().length === 0;
  const isSubmitDisabled = isTextEmpty || isProcessing;
  const emptyTextHint = "Введите текст встречи, чтобы сформировать итоги";

  function handleTextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setMeetingText(event.target.value);
    setResult(null);
    setError("");
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isTextEmpty || processingRef.current) return;

    processingRef.current = true;
    setIsProcessing(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: meetingText }),
      });

      if (!response.ok) throw new Error("Не удалось сформировать итоги.");

      setResult((await response.json()) as MeetingResult);
    } catch {
      setError("Не удалось сформировать итоги. Попробуйте ещё раз.");
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }

  return (
    <main>
      <h1>Резюме встречи</h1>
      <p>Краткие итоги встреч и список задач.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="meeting-text">Текст встречи</label>
        <textarea
          id="meeting-text"
          rows={3}
          value={meetingText}
          onChange={handleTextChange}
          placeholder={emptyTextHint}
          disabled={isProcessing}
        />
        <span
          title={isTextEmpty ? emptyTextHint : undefined}
          style={isSubmitDisabled ? { cursor: "not-allowed" } : undefined}
        >
          <button
            type="submit"
            disabled={isSubmitDisabled}
            title={isTextEmpty ? emptyTextHint : undefined}
            style={isSubmitDisabled ? { cursor: "not-allowed" } : undefined}
          >
            Сформировать итоги
          </button>
        </span>
      </form>
      {isProcessing && <p role="status">Формируем итоги...</p>}
      {error && <p role="alert">{error}</p>}
      {result && <ResultWithCopy result={result} />}
    </main>
  );
}
