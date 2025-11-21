import { Router } from "express";
import { createCheckoutSession } from "../controllers/payment.controller";
import { confirmOrder } from "../controllers/stripe.controller";

const router = Router();

router.post("/create-checkout-session", createCheckoutSession);
router.get("/confirm-order", confirmOrder);

export default router;
