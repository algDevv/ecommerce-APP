import { Router } from 'express';
import { productsController } from '../controllers/products.controller';
import upload from '../services/uploadService';

export const productsRouter = Router();

// Get All :
productsRouter.get('/products', productsController.getAllProducts);

// Get One :
productsRouter.get('/products/:slug', productsController.getProductBySlug);

// Post :
productsRouter.post("/products", upload.single('picture'), productsController.createProduct);

// Put :
productsRouter.put("/products/:slug", upload.single('picture'), productsController.updateProduct);

// Delete :
productsRouter.delete("/products/:slug", productsController.deleteProduct);
