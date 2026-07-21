"use client";

import { useFieldArray, type UseFormReturn } from "react-hook-form";
import type { CreateQuizFormValues } from "@/lib/quiz-form-schema";
import type { QuestionType } from "@/types/quiz";

interface QuestionFieldsProps {
  form: UseFormReturn<CreateQuizFormValues>;
  index: number;
  onRemove: () => void;
  onTypeChange: (type: QuestionType) => void;
  canRemove: boolean;
}

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  BOOLEAN: "True / False",
  INPUT: "Short answer",
  CHECKBOX: "Checkbox",
};

const inputClass =
  "mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

export function QuestionFields({
  form,
  index,
  onRemove,
  onTypeChange,
  canRemove,
}: QuestionFieldsProps) {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = form;

  const type = watch(`questions.${index}.type`);
  const questionErrors = errors.questions?.[index];

  const {
    fields: optionFields,
    append: appendOption,
    remove: removeOption,
  } = useFieldArray({ control, name: `questions.${index}.checkboxOptions` });

  return (
    <fieldset className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <span className="text-sm font-semibold text-gray-500">Question {index + 1}</span>
        <div className="flex items-center gap-3">
          <select
            value={type}
            onChange={(e) => onTypeChange(e.target.value as QuestionType)}
            className="rounded-md border border-gray-300 px-2 py-1 text-sm"
            aria-label={`Question ${index + 1} type`}
          >
            {Object.entries(QUESTION_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {canRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="text-sm font-medium text-red-600 hover:text-red-500"
              aria-label={`Remove question ${index + 1}`}
            >
              Remove
            </button>
          )}
        </div>
      </div>

      <div className="mt-3">
        <label className="block text-sm font-medium text-gray-900">Question text</label>
        <input
          type="text"
          {...register(`questions.${index}.text`)}
          className={inputClass}
          placeholder="Enter the question"
        />
        {questionErrors?.text && (
          <p className="mt-1 text-sm text-red-600">{questionErrors.text.message}</p>
        )}
      </div>

      {type === "BOOLEAN" && (
        <div className="mt-3">
          <span className="block text-sm font-medium text-gray-900">Correct answer</span>
          <div className="mt-1 flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="radio" value="true" {...register(`questions.${index}.booleanAnswer`)} />
              True
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="radio" value="false" {...register(`questions.${index}.booleanAnswer`)} />
              False
            </label>
          </div>
        </div>
      )}

      {type === "INPUT" && (
        <div className="mt-3">
          <label className="block text-sm font-medium text-gray-900">Expected answer</label>
          <input
            type="text"
            {...register(`questions.${index}.inputAnswer`)}
            className={inputClass}
            placeholder="Expected text answer"
          />
          {questionErrors?.inputAnswer && (
            <p className="mt-1 text-sm text-red-600">{questionErrors.inputAnswer.message}</p>
          )}
        </div>
      )}

      {type === "CHECKBOX" && (
        <div className="mt-3">
          <span className="block text-sm font-medium text-gray-900">
            Options (check the correct ones)
          </span>
          <div className="mt-1 flex flex-col gap-2">
            {optionFields.map((option, optionIndex) => (
              <div key={option.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...register(`questions.${index}.checkboxOptions.${optionIndex}.correct`)}
                  aria-label={`Mark option ${optionIndex + 1} as correct`}
                />
                <input
                  type="text"
                  {...register(`questions.${index}.checkboxOptions.${optionIndex}.value`)}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  placeholder={`Option ${optionIndex + 1}`}
                />
                {optionFields.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(optionIndex)}
                    className="px-1 text-sm text-red-600 hover:text-red-500"
                    aria-label={`Remove option ${optionIndex + 1}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => appendOption({ value: "", correct: false })}
            className="mt-2 text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            + Add option
          </button>
          {questionErrors?.checkboxOptions?.root?.message && (
            <p className="mt-1 text-sm text-red-600">
              {questionErrors.checkboxOptions.root.message}
            </p>
          )}
        </div>
      )}
    </fieldset>
  );
}
