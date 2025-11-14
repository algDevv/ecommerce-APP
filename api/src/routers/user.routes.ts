import { Router } from "express";
import { getUserById, getUsers, updateUserById } from "../controllers/user.controller";
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware";

export const router = Router();

router.get('/users',checkRoleAndSetUser(["admin"]), getUsers)
router.get('/users/:id', checkRoleAndSetUser(["user", "admin"]), getUserById)
router.put('/users/:id', checkRoleAndSetUser(['user', 'admin']), updateUserById)
