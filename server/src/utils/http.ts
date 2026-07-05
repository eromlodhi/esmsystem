import type { Response } from 'express';
import { ZodError } from 'zod';

export function sendError(response: Response, error: unknown) {
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: 'Validation failed',
      issues: error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message }))
    });
  }

  if (error instanceof Error && error.name === 'MongoServerError') {
    return response.status(409).json({ message: 'Duplicate employee identifier or email' });
  }

  return response.status(500).json({ message: error instanceof Error ? error.message : 'Unexpected server error' });
}
