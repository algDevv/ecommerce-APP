import { Router } from "express";
import { Login, Register, GetMe } from "../controllers/auth.controller.ts";
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware.ts";

export const router = Router();

router.post("/auth/register", Register);
router.post("/auth/login", Login);
router.get("/auth/me",checkRoleAndSetUser(["user"]), GetMe);
