import Link from "next/link";

export function SiteNav() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-semibold text-gray-900">
          Quiz Builder
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/quizzes" className="text-gray-600 hover:text-gray-900">
            All Quizzes
          </Link>
          <Link
            href="/create"
            className="rounded-md bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-500"
          >
            Create Quiz
          </Link>
        </div>
      </nav>
    </header>
  );
}
