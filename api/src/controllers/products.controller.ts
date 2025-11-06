import { HttpClientError } from "../lib/error";
import { prisma } from "../models/index.ts";

export const productsController = {

// GetALL

    async getAllProducts(req, res) {
    try {
      // 🔹 Récupération des paramètres de requête
      const {
        sort = "name",        // champ de tri par défaut
        order = "asc",        // asc | desc
        page = "1",           // numéro de page
        limit = "20",         // produits par page (par défaut 20)
      } = req.query;

      // 🔹 Calcul des bornes de pagination
      const take = parseInt(limit);
      const skip = (parseInt(page) - 1) * take;

      // 🔹 Validation du champ de tri pour éviter les erreurs Prisma
      const validSortFields = [
        "name",
        "price",
        "scientific_name",
        "species",
        "planting_country",
      ];

      const sortField = validSortFields.includes(sort) ? sort : "name";

      // 🔹 Requête principale Prisma
      const [products, total] = await Promise.all([
        prisma.product.findMany({
          orderBy: { [sortField]: order.toLowerCase() === "desc" ? "desc" : "asc" },
          skip,
          take,
        }),
        prisma.product.count(),
      ]);

      // 🔹 Calcul du nombre total de pages
      const totalPages = Math.ceil(total / take);

      // Ajout d'entête permettant a React Admin de calculer le nombre de page
      res.set("Content-Range", `products 0-${products.length - 1}/${products.length}`);
      res.set("Access-Control-Expose-Headers", "Content-Range");

      res.status(200).json({
        page: parseInt(page),
        limit: take,
        total,
        totalPages,
        sort: sortField,
        order: order.toLowerCase(),
        data: products,
      });

    } catch (error) {
      console.error(error);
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
