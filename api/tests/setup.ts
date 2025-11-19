import "dotenv/config";
import { beforeAll, afterAll } from "vitest";
import { GenericContainer } from "testcontainers";
import { PrismaClient } from "../prisma/generated";
import { execSync } from "node:child_process";

export let prisma: PrismaClient;
let container: any;

beforeAll(async () => {
  process.env.JWT_SECRET = "ma_super_secret_key";

  console.log("[SETUP] Starting Postgres container...");

  // Lancer PostgreSQL via Testcontainers
  container = await new GenericContainer("postgres:15")
    .withEnvironment({
      POSTGRES_USER: "test",
      POSTGRES_PASSWORD: "test",
      POSTGRES_DB: "testdb",
    })
    .withExposedPorts(5432)
    .start();

  const host = container.getHost();
  const port = container.getMappedPort(5432);

  // ⚡ Définir DATABASE_URL AVANT d’importer Prisma
  process.env.DATABASE_URL = `postgres://test:test@${host}:${port}/testdb`;
  console.log("[SETUP] DATABASE_URL set:", process.env.DATABASE_URL);

  
  // Générer le client Prisma
  execSync("npx prisma db push --accept-data-loss", { stdio: "inherit" });

  // Initialiser Prisma
  prisma = new PrismaClient();
  await prisma.$connect();

  console.log("[SETUP] Prisma connected");
});

afterAll(async () => {
  if (prisma) await prisma.$disconnect();
  if (container) await container.stop();
  console.log("[SETUP] Teardown done");
});
