import { exampleMeetingResult } from "../../../examples/meeting-result";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Некорректный формат JSON." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("text" in body) ||
    typeof body.text !== "string" ||
    body.text.trim().length === 0
  ) {
    return Response.json({ error: "Введите текст встречи." }, { status: 400 });
  }

  return Response.json(exampleMeetingResult);
}
