import { HttpClientError } from "../lib/error";
import { prisma } from "../models/index.ts";

export const productsController = {

// GetALL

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

    async getAllProductsByScientificName(req, res) {
        try {
            const products = await prisma.product.findMany({
                orderBy: {scientific_name: 'asc'},
            });

            res.status(200).json(products);

        } catch (error) {
            throw new HttpClientError("Failed to fetch products", 500);
        }
    },

    async getAllProductsByPrice(req, res) {
        try {
            const products = await prisma.product.findMany({
                orderBy: {price: 'asc'},
            });

            res.status(200).json(products);

        } catch (error) {
            throw new HttpClientError("Failed to fetch products", 500);
        }
    },

    async getAllProductsBySpecies(req, res) {
        try {
            const products = await prisma.product.findMany({
                orderBy: {species: 'asc'},
            });

            res.status(200).json(products);

        } catch (error) {
            throw new HttpClientError("Failed to fetch products", 500);
        }
    },

    async getAllProductsByCountry(req, res) {
        try {
            const products = await prisma.product.findMany({
                orderBy: {planting_country: 'asc'},
            });

            res.status(200).json(products);

        } catch (error) {
            throw new HttpClientError("Failed to fetch products", 500);
        }
    },

// Get One
    
    async getProductBySlug(req, res) {
        try {
            const { slug } = req.params;
            const product = await prisma.product.findUnique({
                where: { slug },
            });

            if (!product) {
                throw new HttpClientError("Product not found", 404);
            }

            res.status(200).json(product);

        } catch (error) {
            throw new HttpClientError("Failed to fetch product", 500);
        }
    },

    
};