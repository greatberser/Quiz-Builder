import type { Metadata } from "next";
import { QuizList } from "@/components/quiz-list";
import { fetchQuizzes } from "@/lib/api";

export const metadata: Metadata = {
  title: "All Quizzes | Quiz Builder",
};

export default async function QuizzesPage() {
  const quizzes = await fetchQuizzes();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">All quizzes</h1>
      <QuizList initialQuizzes={quizzes} />
    </div>
  );
}
