import { z } from "zod";
import type { CreateQuestionInput, CreateQuizInput, QuestionType } from "@/types/quiz";

const checkboxOptionSchema = z.object({
  value: z.string(),
  correct: z.boolean(),
});

const questionFormSchema = z
  .object({
    type: z.enum(["BOOLEAN", "INPUT", "CHECKBOX"]),
    text: z.string().trim().min(1, "Question text is required"),
    booleanAnswer: z.enum(["true", "false"]),
    inputAnswer: z.string(),
    checkboxOptions: z.array(checkboxOptionSchema),
  })
  .superRefine((question, ctx) => {
    if (question.type === "INPUT" && question.inputAnswer.trim().length === 0) {
      ctx.addIssue({
        code: "custom",
        message: "Expected answer is required",
        path: ["inputAnswer"],
      });
    }

    if (question.type === "CHECKBOX") {
      const nonEmptyOptions = question.checkboxOptions.filter((o) => o.value.trim().length > 0);
      if (nonEmptyOptions.length < 2) {
        ctx.addIssue({
          code: "custom",
          message: "Provide at least two options",
          path: ["checkboxOptions"],
        });
      }
      if (!nonEmptyOptions.some((o) => o.correct)) {
        ctx.addIssue({
          code: "custom",
          message: "Select at least one correct answer",
          path: ["checkboxOptions"],
        });
      }
    }
  });

export const createQuizFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  questions: z.array(questionFormSchema).min(1, "Add at least one question"),
});

export type CreateQuizFormValues = z.infer<typeof createQuizFormSchema>;
export type QuestionFormValues = CreateQuizFormValues["questions"][number];

export function createDefaultQuestion(type: QuestionType): QuestionFormValues {
  return {
    type,
    text: "",
    booleanAnswer: "true",
    inputAnswer: "",
    checkboxOptions:
      type === "CHECKBOX"
        ? [
            { value: "", correct: false },
            { value: "", correct: false },
          ]
        : [],
  };
}

export function toCreateQuizInput(values: CreateQuizFormValues): CreateQuizInput {
  return {
    title: values.title.trim(),
    questions: values.questions.map((question): CreateQuestionInput => {
      if (question.type === "BOOLEAN") {
        return {
          type: "BOOLEAN",
          text: question.text.trim(),
          correctAnswer: question.booleanAnswer === "true",
        };
      }

      if (question.type === "INPUT") {
        return {
          type: "INPUT",
          text: question.text.trim(),
          correctAnswer: question.inputAnswer.trim(),
        };
      }

      const options = question.checkboxOptions
        .map((o) => o.value.trim())
        .filter((value) => value.length > 0);
      const correctAnswer = question.checkboxOptions
        .filter((o) => o.correct && o.value.trim().length > 0)
        .map((o) => o.value.trim());

      return { type: "CHECKBOX", text: question.text.trim(), options, correctAnswer };
    }),
  };
}
