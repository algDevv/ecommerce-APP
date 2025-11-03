import { Router } from "express";
import { Login, Register } from "../controllers/auth.controller.ts";

export const router = Router();

router.post("/auth/register", Register);
router.post("/auth/login", Login);
