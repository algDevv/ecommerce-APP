import * as cartController from "../controllers/cart.controller.ts"
import { Router } from "express"
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware.ts";

export const router = Router();

router.get("/carts", checkRoleAndSetUser(["user"]), cartController.getUserCart);
router.post("/cart/:productId", checkRoleAndSetUser(["user"]), cartController.addItemToCart);
router.delete("/cart/:productId", checkRoleAndSetUser(["user"]), cartController.removeItemFromCart);
router.delete("/carts", checkRoleAndSetUser(["user"]), cartController.deleteAllCart);