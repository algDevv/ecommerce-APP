import { Router } from "express";
import { productsRouter } from "./products.router";
import { router as authRoutes } from "./auth.routes.ts"
import { router as cartRoutes } from "./cart.routes.ts"
import { router as orderRoutes} from "./orders.router.ts"
import { router as userRoutes } from "./admin/user.routes.ts"


export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// Products routes

router.use(productsRouter);
router.use(authRoutes);
router.use(cartRoutes);
router.use(orderRoutes);
router.use(userRoutes)
