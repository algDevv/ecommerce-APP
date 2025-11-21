import "dotenv/config";
import { beforeAll, afterAll } from "vitest";
import { GenericContainer } from "testcontainers";
import { PrismaClient } from "../prisma/generated";
import { execSync } from "node:child_process";
import * as prismaSingleton from "../src/models/index.ts";

export let prisma: PrismaClient;
let container: any;

beforeAll(async () => {
  process.env.JWT_SECRET = "ma_super_secret_key";

  console.log("[SETUP] Starting Postgres container...");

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

  process.env.DATABASE_URL = `postgres://test:test@${host}:${port}/testdb`;
  console.log("[SETUP] DATABASE_URL set:", process.env.DATABASE_URL);

  // Générer Prisma
  // execSync("npx prisma generate", { stdio: "inherit" });

  // Appliquer les migrations / push schema
  execSync("npx prisma db push", { stdio: "inherit" });

  // Retry connexion Prisma
  prisma = new PrismaClient();
  let connected = false;
  let attempts = 0;

  while (!connected && attempts < 5) {
    try {
      await prisma.$connect();
      connected = true;
    } catch (err) {
      attempts++;
      console.log(`[SETUP] Waiting for DB, attempt ${attempts}`);
      await new Promise(res => setTimeout(res, 1000));
    }
  }

  if (!connected) throw new Error("❌ Cannot connect to the database");

  console.log("[SETUP] ✓ Prisma connected");

  // MONKEY-PATCH du prisma utilisé par l'API
  // Ceci remplace le Prisma client du projet (prisma.ts) par le Prisma lié au conteneur Testcontainers
  prismaSingleton.setPrismaClient(prisma);
  console.log("[SETUP] ✓ Prisma singleton patched");
}, 60000);

afterAll(async () => {
  if (prisma) await prisma.$disconnect();
  if (container) await container.stop();
  console.log("[SETUP] Teardown done");
});
