import * as cartConrtoller from "../controllers/cart.controller.tsx"

import { Router } from "express"

export const router = Router();

router.get("/carts", cartConrtoller.getUserCart);
router.post("/cart/:productId", cartConrtoller.addItemToCart);
router.get("/cart/:productId", cartConrtoller.removeItemFromCart);
router.get("/carts", cartConrtoller.deleteAllCart);