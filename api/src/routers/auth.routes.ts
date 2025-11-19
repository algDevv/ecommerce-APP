import { Router } from "express";
import { Login, refreshToken, Register } from "../controllers/auth.controller.ts";
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware.ts";

export const router = Router();

router.post("/auth/register", Register);
router.post("/auth/login", Login);
router.post("/auth/refresh-token", refreshToken);