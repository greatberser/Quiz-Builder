export type QuestionType = "BOOLEAN" | "INPUT" | "CHECKBOX";

export interface QuestionDto {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
  correctAnswer: boolean | string | string[];
  order: number;
}

export interface QuizSummaryDto {
  id: string;
  title: string;
  createdAt: string;
  questionCount: number;
}

export interface QuizDetailDto {
  id: string;
  title: string;
  createdAt: string;
  questions: QuestionDto[];
}

export type CreateQuestionInput =
  | { type: "BOOLEAN"; text: string; correctAnswer: boolean }
  | { type: "INPUT"; text: string; correctAnswer: string }
  | { type: "CHECKBOX"; text: string; options: string[]; correctAnswer: string[] };

export interface CreateQuizInput {
  title: string;
  questions: CreateQuestionInput[];
}
