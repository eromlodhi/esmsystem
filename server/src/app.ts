import cors from 'cors';
import express from 'express';
import { config } from './config.js';
import { employeesRouter } from './routes/employees.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.clientOrigin }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  app.use('/api/employees', employeesRouter);

  return app;
}
