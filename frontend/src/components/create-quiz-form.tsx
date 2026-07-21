"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { createQuiz } from "@/lib/api";
import {
  createDefaultQuestion,
  createQuizFormSchema,
  toCreateQuizInput,
  type CreateQuizFormValues,
} from "@/lib/quiz-form-schema";
import type { QuestionType } from "@/types/quiz";
import { QuestionFields } from "./question-fields";

const ADD_QUESTION_OPTIONS: { type: QuestionType; label: string }[] = [
  { type: "BOOLEAN", label: "True / False question" },
  { type: "INPUT", label: "Short answer question" },
  { type: "CHECKBOX", label: "Checkbox question" },
];

export function CreateQuizForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<CreateQuizFormValues>({
    resolver: zodResolver(createQuizFormSchema),
    defaultValues: { title: "", questions: [createDefaultQuestion("BOOLEAN")] },
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const { fields, append, remove, update } = useFieldArray({ control, name: "questions" });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const quiz = await createQuiz(toCreateQuizInput(values));
      router.push(`/quizzes/${quiz.id}`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to create quiz");
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8" noValidate>
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-900">
          Quiz title
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="e.g. General Knowledge"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      <div className="flex flex-col gap-6">
        {fields.map((field, index) => (
          <QuestionFields
            key={field.id}
            form={form}
            index={index}
            canRemove={fields.length > 1}
            onRemove={() => remove(index)}
            onTypeChange={(type) =>
              update(index, { ...createDefaultQuestion(type), text: field.text })
            }
          />
        ))}
      </div>

      {errors.questions?.root?.message && (
        <p className="text-sm text-red-600">{errors.questions.root.message}</p>
      )}

      <div className="flex flex-wrap gap-2">
        {ADD_QUESTION_OPTIONS.map((option) => (
          <button
            key={option.type}
            type="button"
            onClick={() => append(createDefaultQuestion(option.type))}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            + {option.label}
          </button>
        ))}
      </div>

      {submitError && <p className="text-sm text-red-600">{submitError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
      >
        {isSubmitting ? "Creating..." : "Create quiz"}
      </button>
    </form>
  );
}
