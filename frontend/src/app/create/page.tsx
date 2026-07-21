import type { Metadata } from "next";
import { CreateQuizForm } from "@/components/create-quiz-form";

export const metadata: Metadata = {
  title: "Create Quiz | Quiz Builder",
};

export default function CreateQuizPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create a quiz</h1>
        <p className="mt-1 text-sm text-gray-600">
          Add a title and one or more questions, then submit to save the quiz.
        </p>
      </div>
      <CreateQuizForm />
    </div>
  );
}
