import * as cartConrtoller from "../controllers/cart.controller"

import { Router } from "express"
import { VerifyToken } from "../lib/token.ts";
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware.ts";

export const router = Router();

router.get("/carts", checkRoleAndSetUser(["user"]), cartConrtoller.getUserCart);
router.post("/cart/:productId", checkRoleAndSetUser(["user"]), cartConrtoller.addItemToCart);
router.delete("/cart/:productId", checkRoleAndSetUser(["user"]), cartConrtoller.removeItemFromCart);
router.delete("/carts", checkRoleAndSetUser(["user"]), cartConrtoller.deleteAllCart);