import { Request, Response } from 'express';
import { HealthResponse } from '@link-shortener/shared';

export function getHealth(_req: Request, res: Response): void {
  const response: HealthResponse = { status: 'ok' };

  res.status(200).json(response);
}
