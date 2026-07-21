import type { CreateQuizInput, QuizDetailDto, QuizSummaryDto } from "@/types/quiz";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

async function parseErrorMessage(res: Response): Promise<string> {
  const body = await res.json().catch(() => null);
  return body?.message ?? `Request failed with status ${res.status}`;
}

export async function fetchQuizzes(): Promise<QuizSummaryDto[]> {
  const res = await fetch(`${API_URL}/quizzes`, { cache: "no-store" });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  return res.json();
}

export async function fetchQuiz(id: string): Promise<QuizDetailDto | null> {
  const res = await fetch(`${API_URL}/quizzes/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  return res.json();
}

export async function createQuiz(input: CreateQuizInput): Promise<QuizDetailDto> {
  const res = await fetch(`${API_URL}/quizzes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
  return res.json();
}

export async function deleteQuiz(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/quizzes/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(await parseErrorMessage(res));
}
