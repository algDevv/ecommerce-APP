import type { NextFunction, Request, Response } from "express";
import { prettifyError, ZodError } from "zod";
import { HttpClientError } from "../lib/error";
import { logger } from "../lib/log";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function globalErrorHandler(error: Error, req: Request, res: Response, _next: NextFunction) {
  logger.error('Global error handler caught an error', { error });

  // Si ZodError => 422 (Unprocessable Entity)
  if (error instanceof ZodError) {
    res.status(422).json({ status: 422, error: prettifyError(error) });
    return;
  }

  // Si HttpClientError => Code associé
  if (error instanceof HttpClientError) {
    res.status(error.status).json({ status: error.status, error: error.message });
    return;
  }

  // 2) Répondre au client
  res.status(500).json({ status: 500, error: "Unexpected Server Error" });
}
