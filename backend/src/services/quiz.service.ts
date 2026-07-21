import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { HttpError } from '../middleware/error-handler';
import { CreateQuizInput } from '../schemas/quiz.schema';

export const listQuizzes = async () => {
  const quizzes = await prisma.quiz.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      createdAt: true,
      _count: { select: { questions: true } },
    },
  });

  return quizzes.map(({ _count, ...quiz }) => ({
    ...quiz,
    questionCount: _count.questions,
  }));
};

export const getQuizById = async (id: string) => {
  const quiz = await prisma.quiz.findUnique({
    where: { id },
    include: { questions: { orderBy: { order: 'asc' } } },
  });

  if (!quiz) {
    throw new HttpError(404, 'Quiz not found');
  }

  return quiz;
};

export const createQuiz = async (input: CreateQuizInput) => {
  return prisma.quiz.create({
    data: {
      title: input.title,
      questions: {
        create: input.questions.map((question, index) => ({
          text: question.text,
          type: question.type,
          options: question.type === 'CHECKBOX' ? question.options : [],
          correctAnswer: question.correctAnswer as Prisma.InputJsonValue,
          order: index,
        })),
      },
    },
    include: { questions: { orderBy: { order: 'asc' } } },
  });
};

export const deleteQuiz = async (id: string) => {
  const quiz = await prisma.quiz.findUnique({ where: { id } });
  if (!quiz) {
    throw new HttpError(404, 'Quiz not found');
  }

  await prisma.quiz.delete({ where: { id } });
};
