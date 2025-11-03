import { HttpClientError } from "../lib/error";
import { prisma } from "../models/index.ts";

export const productsController = {

    async getAllProducts(req, res) {
        try {
            const products = await prisma.product.findMany({
                orderBy: {name: 'asc'},
            });

            res.status(200).json(products);

        } catch (error) {
            throw new HttpClientError("Failed to fetch products", 500);
        }
    },

    
};