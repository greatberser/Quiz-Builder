"use client";

import Link from "next/link";
import { useState } from "react";
import { deleteQuiz } from "@/lib/api";
import type { QuizSummaryDto } from "@/types/quiz";

interface QuizListProps {
  initialQuizzes: QuizSummaryDto[];
}

export function QuizList({ initialQuizzes }: QuizListProps) {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setError(null);
    setDeletingId(id);
    try {
      await deleteQuiz(id);
      setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete quiz");
    } finally {
      setDeletingId(null);
    }
  };

  if (quizzes.length === 0) {
    return (
      <p className="text-sm text-gray-600">
        No quizzes yet.{" "}
        <Link href="/create" className="font-medium text-indigo-600 hover:text-indigo-500">
          Create the first one
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {error && <p className="text-sm text-red-600">{error}</p>}
      <ul className="flex flex-col divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
        {quizzes.map((quiz) => (
          <li key={quiz.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <Link href={`/quizzes/${quiz.id}`} className="flex-1">
              <p className="font-medium text-gray-900 hover:text-indigo-600">{quiz.title}</p>
              <p className="text-sm text-gray-500">
                {quiz.questionCount} question{quiz.questionCount === 1 ? "" : "s"}
              </p>
            </Link>
            <button
              type="button"
              onClick={() => handleDelete(quiz.id, quiz.title)}
              disabled={deletingId === quiz.id}
              aria-label={`Delete quiz ${quiz.title}`}
              className="rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482 41.03 41.03 0 0 0-2.365-.298V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
