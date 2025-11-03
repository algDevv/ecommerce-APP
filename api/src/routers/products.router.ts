import { Router } from 'express';
import { productsController } from '../controllers/products.controller';

export const productsRouter = Router();

// Get All :
productsRouter.get('/products', productsController.getAllProducts);
productsRouter.get('/products/scientific-names', productsController.getAllProductsByScientificName);
productsRouter.get('/products/prices', productsController.getAllProductsByPrice);
productsRouter.get('/products/species', productsController.getAllProductsBySpecies);
productsRouter.get('/products/countries', productsController.getAllProductsByCountry);

// Get One :
productsRouter.get('/products/:slug', productsController.getProductBySlug);