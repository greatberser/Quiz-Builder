import type { QuestionDto, QuestionType } from "@/types/quiz";

interface QuestionSummaryProps {
  question: QuestionDto;
  index: number;
}

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  BOOLEAN: "True / False",
  INPUT: "Short answer",
  CHECKBOX: "Checkbox",
};

export function QuestionSummary({ question, index }: QuestionSummaryProps) {
  return (
    <li className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium text-gray-900">
          {index + 1}. {question.text}
        </p>
        <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
          {QUESTION_TYPE_LABELS[question.type]}
        </span>
      </div>
      <div className="mt-3">
        <QuestionAnswer question={question} />
      </div>
    </li>
  );
}

function QuestionAnswer({ question }: { question: QuestionDto }) {
  if (question.type === "BOOLEAN") {
    const isTrue = question.correctAnswer === true;
    return (
      <div className="flex gap-4 text-sm">
        <span className={isTrue ? "font-semibold text-green-700" : "text-gray-500"}>
          {isTrue ? "✓" : "○"} True
        </span>
        <span className={!isTrue ? "font-semibold text-green-700" : "text-gray-500"}>
          {!isTrue ? "✓" : "○"} False
        </span>
      </div>
    );
  }

  if (question.type === "INPUT") {
    return (
      <p className="text-sm text-gray-700">
        Expected answer:{" "}
        <span className="font-medium text-gray-900">{String(question.correctAnswer)}</span>
      </p>
    );
  }

  const correctAnswers = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
  return (
    <ul className="flex flex-col gap-1 text-sm">
      {question.options.map((option) => {
        const isCorrect = correctAnswers.includes(option);
        return (
          <li key={option} className={isCorrect ? "font-semibold text-green-700" : "text-gray-600"}>
            {isCorrect ? "☑" : "☐"} {option}
          </li>
        );
      })}
    </ul>
  );
}
