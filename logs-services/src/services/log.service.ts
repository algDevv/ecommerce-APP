import { ObjectId, type Document, type Filter } from "mongodb"
import { getClient } from "../lib/db.ts"
import z from "zod";

export const createLogSchema = z.object({
  level: z.string(),
  message: z.string(),
  service: z.string(),
  timestamp: z.coerce.date().optional(),
}).loose();

export const createLogBatchSchema = z.object({
  data: z.array(createLogSchema).max(1000, 'Le tableau doit contenir au maximum 1000 logs'),
});

export const logsFilterSchema = z.object({
  service: z.string().optional(),
  level: z.string().optional(),
  environment: z.string().optional(),
  userId: z.string().optional(),
  requestId: z.string().optional(),
  limit: z
    // coerce permet de convertir une chaîne de caractères dans le format que l'on souhaite
    .coerce
    // ici, on convertit en nombre
    .number()
    // On impose des limites car on ne veut pas que l'utilisateur puisse demander 1 million de logs d'un coup
    .min(1)
    .max(500)
    // Si l'utilisateur ne fournit pas de limit, on met 10 par défaut
    .default(10),
  offset: z
    .coerce
    .number()
    .min(0)
    .default(0),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
});

// Avec zod, on peut extraire un type TypeScript à partir d'un schéma
// Cela permet d'être sûr que le type TypeScript est toujours à jour avec le schéma de validation
export type CreateLog = z.infer<typeof createLogSchema>;
export type CreateLogBatch = z.infer<typeof createLogBatchSchema>;
export type LogsFilter = z.infer<typeof logsFilterSchema>;

async function getLogCollection() {
  const client = await getClient();
  return client.db().collection('logs');
}

export async function createLog(logData: CreateLog) {
  const logCollection = await getLogCollection();

  return logCollection.insertOne({
    ...logData,
    // Je met un timestamp par défaut si l'utilisateur n'envoie pas de timestamp
    timestamp: logData.timestamp ?? new Date(),
  });
}

export async function createLogsBatch(logsData: CreateLogBatch) {
  const logCollection = await getLogCollection();

  const logsToInsert = logsData.data.map(log => ({
    ...log,
    // Je met un timestamp par défaut si l'utilisateur n'envoie pas de timestamp
    timestamp: log.timestamp ?? new Date(),
  }));

  return logCollection.insertMany(logsToInsert);
}

export async function getLogs(filters: LogsFilter) {
  const logCollection = await getLogCollection();

  const mongoFilters: Filter<Document> = {}

  if(filters.service) {
    mongoFilters.service = filters.service;
  }

  if(filters.level) {
    mongoFilters.level = filters.level;
  }

  if(filters.environment) {
    mongoFilters.environment = filters.environment;
  }

  if(filters.userId) {
    mongoFilters.userId = filters.userId;
  }

  if(filters.requestId) {
    mongoFilters.requestId = filters.requestId;
  }

  // Pour borner une date entre deux valeurs, on utilise les opérateurs $gte (greater than or equal) et $lte (less than or equal)
  if(filters.startDate || filters.endDate) {
    mongoFilters.timestamp = {};

    if(filters.startDate) {
      mongoFilters.timestamp.$gte = filters.startDate;
    }
    if(filters.endDate) {
      mongoFilters.timestamp.$lte = filters.endDate;
    }
  }

  // Je récupère les logs en base avec les filtres, le tri, la pagination
  const data = await logCollection
    .find(mongoFilters)
    .sort({ timestamp: -1 })
    .skip(filters.offset)
    .limit(filters.limit)
    .toArray();

  // Je compte le nombre total de logs correspondant aux filtres
  const total = await logCollection.countDocuments(mongoFilters);

  return {
    data,
    total
  }
}

export async function getLogById(id: string) {
  const logCollection = await getLogCollection();

  // Pour faire une recherche par _id, il faut utiliser un ObjectId
  // C'est une classe fournie par le driver MongoDB, qui permet de manipuler les IDs
  return logCollection.findOne({ _id: new ObjectId(id) });
}
