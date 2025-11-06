import express from "express";
import cors from "cors";
import { config } from "../config.ts";
import { router } from "./routers/index.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.ts";

// Création de l'app Express
export const app = express();

console.log('allowed origin : ', config.allowedOrigin)

app.use(cors({ origin: config.allowedOrigin, credentials: true }));

app.use(express.json());

app.use('/api/v1', router);

app.use(globalErrorHandler);
