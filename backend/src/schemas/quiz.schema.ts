import { z } from 'zod';

const booleanQuestionSchema = z.object({
  type: z.literal('BOOLEAN'),
  text: z.string().trim().min(1, 'Question text is required'),
  correctAnswer: z.boolean(),
});

const inputQuestionSchema = z.object({
  type: z.literal('INPUT'),
  text: z.string().trim().min(1, 'Question text is required'),
  correctAnswer: z.string().trim().min(1, 'Expected answer is required'),
});

const checkboxQuestionSchema = z.object({
  type: z.literal('CHECKBOX'),
  text: z.string().trim().min(1, 'Question text is required'),
  options: z.array(z.string().trim().min(1)).min(2, 'Provide at least two options'),
  correctAnswer: z.array(z.string().trim().min(1)).min(1, 'Select at least one correct answer'),
});

const questionSchema = z
  .discriminatedUnion('type', [booleanQuestionSchema, inputQuestionSchema, checkboxQuestionSchema])
  .superRefine((question, ctx) => {
    if (question.type !== 'CHECKBOX') return;
    const hasInvalidAnswer = question.correctAnswer.some(
      (answer) => !question.options.includes(answer),
    );
    if (hasInvalidAnswer) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'correctAnswer values must be a subset of options',
        path: ['correctAnswer'],
      });
    }
  });

export const createQuizSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  questions: z.array(questionSchema).min(1, 'Add at least one question'),
});

export type CreateQuizInput = z.infer<typeof createQuizSchema>;

export const idParamSchema = z.object({
  id: z.string().uuid('Invalid quiz id'),
});
