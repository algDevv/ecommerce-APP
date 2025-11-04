import { Router } from "express";
import * as logController from "../controllers/log.controller.ts";

export const logRouter = Router();

logRouter.post('/logs', logController.createLog);
logRouter.post('/logs/batch', logController.createLogsBatch);
logRouter.get('/logs/:id', logController.getLogById);
logRouter.get('/logs', logController.getLogs);
