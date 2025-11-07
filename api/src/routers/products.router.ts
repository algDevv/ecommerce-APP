import { Router } from 'express';
import { productsController } from '../controllers/products.controller';

export const productsRouter = Router();

// Get All :
productsRouter.get('/products', productsController.getAllProducts);

// Get One :
productsRouter.get('/products/:slug', productsController.getProductBySlug);

// Post :
productsRouter.post("/products", productsController.createProduct);

// Put :
productsRouter.put("/products/:slug", productsController.updateProduct);

// Delete : 
productsRouter.delete("/products/:slug", productsController.deleteProduct);