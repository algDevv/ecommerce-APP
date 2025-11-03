import { Router } from "express";
import { productsRouter } from "./products.router";

export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// Products routes

router.use(productsRouter);