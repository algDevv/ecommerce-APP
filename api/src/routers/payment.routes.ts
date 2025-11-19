import { Router } from "express";
import { createCheckoutSession } from "../controllers/payment.controller";

export const router = Router();

router.post("/create-checkout-session", createCheckoutSession);
