import type { MeetingResult } from "../types/meeting";

export function SummaryCard({ result }: { result: MeetingResult }) {
  return (
    <section>
      <h2>Резюме встречи</h2>
      <p>{result.summary}</p>
      <h2>Задачи</h2>
      {result.tasks.length === 0 ? (
        <p>Задачи не выявлены</p>
      ) : (
        <ul>
          {result.tasks.map((task, index) => (
            <li key={index}>
              <p>{task.action}</p>
              <p>Ответственный: {task.assignee.value ?? "Не назначен"}</p>
              {task.assignee.options.length > 0 && (
                <p>Варианты: {task.assignee.options.join(", ")}</p>
              )}
              <p>Срок: {task.deadline.value ?? "Не определён"}</p>
              {task.deadline.options.length > 0 && (
                <>
                  <p>Варианты: {task.deadline.options.join(", ")}</p>
                  {task.deadline.value === null && <p>Окончательное решение не принято</p>}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {result.openQuestions.length > 0 && (
        <section>
          <h2>Открытые вопросы</h2>
          <ul>
            {result.openQuestions.map((question, index) => (
              <li key={index}>{question}</li>
            ))}
          </ul>
        </section>
      )}
      {result.suggestions.length > 0 && (
        <section>
          <h2>Предложения</h2>
          <ul>
            {result.suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
