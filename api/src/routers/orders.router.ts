import { Router } from "express";
import * as orderController from "../controllers/order.controller"
import { checkRoleAndSetUser } from "../middlewares/acces-control-middleware";

export const router = Router();

router.get("/admin/orders", checkRoleAndSetUser(["admin"]), orderController.getAllOrder);
router.get("/orders", checkRoleAndSetUser(["user","admin"]), orderController.getAllOrderByUserId)
router.get("/order/:orderId", checkRoleAndSetUser(["user", "admin"]), orderController.getOneOrder)
router.post("/order", checkRoleAndSetUser(["user","admin"]), orderController.createOrder)
router.patch("/order/:orderId", checkRoleAndSetUser(["user", "admin"]), orderController.updateOrder)
router.delete("/order/:orderId", checkRoleAndSetUser(["user", "admin"]), orderController.deleteOrder)