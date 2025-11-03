import express from "express";
import { config } from "../config.ts";
import { router } from "./routers/index.ts";

// Création de l'app Express
export const app = express();

app.use(express.json());


app.use('/api/v1', router);
