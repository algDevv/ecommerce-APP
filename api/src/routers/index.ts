import { Router } from "express";
import { productsRouter } from "./products.router";
import { router as authRoutes } from "../routers/auth.routes.ts"


export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// Products routes

router.use(productsRouter);
router.use(authRoutes);

router.use(authRoutes);
