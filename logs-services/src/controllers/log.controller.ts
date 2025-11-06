import type { Request, Response } from "express";
import * as logService from "../services/log.service.ts";
import z from "zod";
import { ObjectId } from "mongodb";

const idParamsSchema = z.object({
  id: z
    .string()
    .refine(ObjectId.isValid, { message: "ID invalide" }),
});

export async function createLog(req: Request, res: Response) {
  const logData = await logService.createLogSchema.parseAsync(req.body);
  const logCreated = await logService.createLog(logData);

  console.log('coucou')

  res
    .status(201)
    .json(logCreated);
}

export async function createLogsBatch(req: Request, res: Response) {
  const logsData = await logService.createLogBatchSchema.parseAsync(req.body);
  const logsCreated = await logService.createLogsBatch(logsData);

  res
    .status(201)
    .json(logsCreated);
}

export async function getLogById(req: Request, res: Response) {
  const { id } = await idParamsSchema.parseAsync(req.params);
  const log = await logService.getLogById(id);

  if (!log) {
    return res
      .status(404)
      .json({ message: 'Log non trouvé' });
  }

  res.json({
    data: log,
  });
}

export async function getLogs(req: Request, res: Response) {
  const filters = await logService.logsFilterSchema.parseAsync(req.query);

  const { data, total } = await logService.getLogs(filters);

  res.json({
    data,
    pagination: {
      total,
      limit: filters.limit,
      offset: filters.offset,
      hasNext: filters.offset + data.length < total,
      hasPrevious: filters.offset > 0,
    }
  });
}
