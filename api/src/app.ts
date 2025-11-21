import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "../config.ts";
import { router } from "./routers/index.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();

console.log("allowed origin:", config.allowedOrigin);

// ⚡ CORS
app.use(cors({ origin: config.allowedOrigin, credentials: true }));

// ⚡ Static files
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// ⚡ Body parser
app.use(express.json());

// ⚡ Routes API
app.use("/api/v1", router);

// ⚡ Global error handler
app.use(globalErrorHandler);

// ⚡ Health check simple
app.get("/health", (_req, res) => res.send("Server is running"));
