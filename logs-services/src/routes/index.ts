import { Router } from "express";
import { logRouter } from "./logs.routes.ts";

export const router = Router();

router.use(logRouter);
