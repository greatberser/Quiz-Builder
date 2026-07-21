import { NextFunction, Request, Response } from 'express';
import * as quizService from '../services/quiz.service';

export const getQuizzes = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const quizzes = await quizService.listQuizzes();
    res.json(quizzes);
  } catch (err) {
    next(err);
  }
};

export const getQuiz = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const quiz = await quizService.getQuizById(req.params.id);
    res.json(quiz);
  } catch (err) {
    next(err);
  }
};

export const postQuiz = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const quiz = await quizService.createQuiz(req.body);
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
};

export const removeQuiz = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await quizService.deleteQuiz(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
