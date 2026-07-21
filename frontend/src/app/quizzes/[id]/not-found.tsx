import Link from "next/link";

export default function QuizNotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-bold text-gray-900">Quiz not found</h1>
      <p className="text-gray-600">This quiz may have been deleted or never existed.</p>
      <Link href="/quizzes" className="font-medium text-indigo-600 hover:text-indigo-500">
        Back to all quizzes
      </Link>
    </div>
  );
}
