import { Router } from 'express';
import * as quizController from '../controllers/quiz.controller';
import { validateBody, validateParams } from '../middleware/validate';
import { createQuizSchema, idParamSchema } from '../schemas/quiz.schema';

export const quizRouter = Router();

quizRouter.get('/', quizController.getQuizzes);
quizRouter.post('/', validateBody(createQuizSchema), quizController.postQuiz);
quizRouter.get('/:id', validateParams(idParamSchema), quizController.getQuiz);
quizRouter.delete('/:id', validateParams(idParamSchema), quizController.removeQuiz);
