import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Quiz Builder</h1>
        <p className="mt-2 text-gray-600">
          Build custom quizzes with boolean, short-answer, and checkbox questions.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/create"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Create a quiz
        </Link>
        <Link
          href="/quizzes"
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Browse quizzes
        </Link>
      </div>
    </div>
  );
}
