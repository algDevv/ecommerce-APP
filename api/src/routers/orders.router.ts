import { Router } from "express";
import * as orderController from "../controllers/order.controller"
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware";

export const router = Router();

router.get("/orders", checkRoleAndSetUser(["user", "admin"]), orderController.getAllOrder);
router.get("/order/:orderId", checkRoleAndSetUser(["user", "admin"]), orderController.getOneOrder)
router.post("/order", checkRoleAndSetUser(["user"]), orderController.createOrder)
router.patch("/order/:orderId", checkRoleAndSetUser(["user", "admin"]), orderController.updateOrder)
router.delete("/order/:orderId", checkRoleAndSetUser(["user", "admin"]), orderController.deleteOrder)