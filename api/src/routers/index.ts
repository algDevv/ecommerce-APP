import { Router } from "express";
import { productsRouter } from "./products.router";
import { router as authRoutes } from "./auth.routes.ts"
import { router as cartRoutes } from "./cart.routes.ts"
import { router as orderRoutes } from "./orders.router.ts"
import { router as userRoutes } from "./user.routes.ts"
import { router as contactRouter } from "./contact.router.ts"
import stripeRoutes from "./stripe.routes";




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
router.use(stripeRoutes); // juste avant ou après paymentRoutes


// Contact routes

router.use(contactRouter);
