import { Router } from "express";
import { getUserById, getUsers } from "../controllers/user.controller";
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware";

export const router = Router();

router.get('/users', getUsers)
router.get('/users/:id', checkRoleAndSetUser(["user", "admin"]), getUserById)
