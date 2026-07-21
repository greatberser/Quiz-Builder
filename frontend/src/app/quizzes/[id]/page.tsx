import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuestionSummary } from "@/components/question-summary";
import { fetchQuiz } from "@/lib/api";

interface QuizDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: QuizDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const quiz = await fetchQuiz(id);
  return { title: quiz ? `${quiz.title} | Quiz Builder` : "Quiz not found | Quiz Builder" };
}

export default async function QuizDetailPage({ params }: QuizDetailPageProps) {
  const { id } = await params;
  const quiz = await fetchQuiz(id);

  if (!quiz) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {quiz.questions.length} question{quiz.questions.length === 1 ? "" : "s"}
        </p>
      </div>
      <ol className="flex flex-col gap-4">
        {quiz.questions.map((question, index) => (
          <QuestionSummary key={question.id} question={question} index={index} />
        ))}
      </ol>
    </div>
  );
}
