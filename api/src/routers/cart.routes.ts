import * as cartController from "../controllers/cart.controller.ts"
import { Router } from "express"
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware.ts";

export const router = Router();

router.get("/carts", checkRoleAndSetUser(["user", 'admin']), cartController.getUserCart);
router.post("/cart/:productId", checkRoleAndSetUser(["user", 'admin']), cartController.addItemToCart);
router.patch("/cart/:productId" , checkRoleAndSetUser(["user", 'admin']), cartController.updateItemFromCart)
router.delete("/cart/:productId", checkRoleAndSetUser(["user", 'admin']), cartController.removeItemFromCart);
router.delete("/carts", checkRoleAndSetUser(["user", 'admin']), cartController.deleteAllCart);
