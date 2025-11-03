import type { Request, Response } from "express";
import * as logService from "../services/log.service.ts";
import z from "zod";
import { ObjectId } from "mongodb";

const idParamsSchema = z.object({
  id: z
    .string()
    // Il est possible avec zod de faire des validations personnalisées
    // Ici, je vais vérifier que l'ID est un ObjectId MongoDB valide
    .refine(ObjectId.isValid, { message: "ID invalide" }),
});

export async function createLog(req: Request, res: Response) {
  // ON VALIDE TOUJOURS LES DONNÉES ENTRANTES
  const logData = await logService.createLogSchema.parseAsync(req.body);

  // On les passe au service qui va les insérer en base
  const logCreated = await logService.createLog(logData);

  res
    .status(201)
    .json(logCreated);
}

export async function createLogsBatch(req: Request, res: Response) {
  // ON VALIDE TOUJOURS LES DONNÉES ENTRANTES
  const logsData = await logService.createLogBatchSchema.parseAsync(req.body);

  // On les passe au service qui va les insérer en base
  const logsCreated = await logService.createLogsBatch(logsData);

  res
    .status(201)
    .json(logsCreated);
}

export async function getLogById(req: Request, res: Response) {
  // ON VALIDE TOUJOURS LES DONNÉES ENTRANTES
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
      // Pour savoir si on a une page suivante il faut calculer
      // Est-ce que le nombre d'élément passé (offset) + le nombre d'élément récupéré (data.length) est inférieur au total ?
      hasNext: filters.offset + data.length < total,
      // Pour savoir si on a une page précédente, c'est plus simple
      // Il suffit de regarder si on a passé des éléments (offset > 0)
      hasPrevious: filters.offset > 0,
    }
  });
}
