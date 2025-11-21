import { PrismaClient } from "../../prisma/generated/client.js";

let prisma: PrismaClient;

// Si un client existe déjà (par exemple patché dans les tests), on le réutilise
if (!(global as any)._prisma) {
  (global as any)._prisma = new PrismaClient();
}

prisma = (global as any)._prisma;

// Ajout d’un setter pour patcher Prisma durant les tests
export function setPrismaClient(client: PrismaClient) {
  (global as any)._prisma = client;
  prisma = client;
}

export { prisma };
