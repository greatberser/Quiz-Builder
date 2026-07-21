import cors from 'cors';
import express from 'express';
import { errorHandler, notFoundHandler } from './middleware/error-handler';
import { quizRouter } from './routes/quiz.routes';

export const createApp = () => {
  const app = express();

  app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000' }));
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/quizzes', quizRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
