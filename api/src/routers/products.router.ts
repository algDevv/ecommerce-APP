import { Router } from 'express';
import { productsController } from '../controllers/products.controller';

export const productsRouter = Router();

productsRouter.get('/products', productsController.getAllProducts);