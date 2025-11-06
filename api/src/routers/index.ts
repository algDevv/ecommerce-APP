import { Router } from "express";
import { productsRouter } from "./products.router";
import { router as authRoutes } from "../routers/auth.routes.ts"
import { router as cartRoutes } from "../routers/cart.routes.ts"
import { router as orderRoutes} from "./orders.router.ts"


export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// Products routes

router.use(productsRouter);
router.use(authRoutes);
router.use(cartRoutes);
router.use(orderRoutes);
