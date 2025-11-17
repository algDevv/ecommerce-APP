import * as z from "zod";
import { HttpClientError, NotFoundError } from "../lib/error";
import { prisma } from "../models/index.ts";
import {
  createProductSchema,
  updateProductSchema,
} from "../schemas/products.schema.ts";
import slugify from "slugify";
import { uploadFile } from "../services/uploadService.ts";

export const productsController = {
  // GetALL
  async getAllProducts(req, res) {
    try {
      // 🔹 Récupération des paramètres de requête
      const {
        sort = "name",        // champ de tri par défaut
        order = "asc",        // asc | desc
        page = "1",           // numéro de page
        limit = "12",         // produits par page (par défaut 12)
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
          orderBy: {
            [sortField]: order.toLowerCase() === "desc" ? "desc" : "asc",
          },
          skip,
          take,
        }),
        prisma.product.count(),
      ]);

      // 🔹 Calcul du nombre total de pages
      const totalPages = Math.ceil(total / take);

      // Ajout d'entête permettant a React Admin de calculer le nombre de page
      res.set(
        "Content-Range",
        `products 0-${products.length - 1}/${products.length}`
      );
      res.set("Access-Control-Expose-Headers", "Content-Range");


      res.status(200).json({
        page: parseInt(page),
        limit: take,
        total,
        totalPages,
        sort: sortField,
        order: order.toLowerCase(),
        products: products,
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

  // POST
  async createProduct(req, res) {
    try {
      const validatedData = createProductSchema.parse(req.body);
      const pictureUrl = uploadFile(req.file);

      const {
        name,
        price,
        scientific_name,
        description,
        species,
        planting_country,
        stock,
      } = validatedData;

      const slug = slugify(name);

      const product = await prisma.product.create({
        data: {
          name,
          scientific_name,
          description,
          price,
          picture: pictureUrl,
          species,
          slug,
          planting_country,
          stock: stock ?? 0,
        },
      });
      res.status(201).json(product);
    } catch (error) {
      console.error(error);

      // Erreur Validation Zod
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.issues,
        });
      }
      // Erreur de slug déjà existant
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "A product with this name already exists",
          field: error.meta?.target,
        });
      }
      throw new HttpClientError("Failed to create product", 500);
    }
  },

  // PUT
  async updateProduct(req, res) {
    try {
      const { slug } = req.params;

      const existingProduct = await prisma.product.findUnique({ where: { slug } });
      if (!existingProduct) {
        throw new NotFoundError('Le produit n\'existe pas');
      }

      // Gestion de l'image avec détection des trois états :
      // 1. Nouvelle image uploadée (req.file existe)
      // 2. Image supprimée (req.body.picture === '')
      // 3. Image non modifiée (req.body.picture contient le chemin existant)

      if (req.file) {
        // Cas 1 : Nouvelle image uploadée
        req.body.picture = `/uploads/${req.file.filename}`;
      } else if (req.body.picture === '') {
        // Cas 2 : Image supprimée (utilisateur a cliqué sur le bouton delete)
        req.body.picture = null;
      } else if (req.body.picture && typeof req.body.picture === 'string') {
        // Cas 3 : Image existante non modifiée (chemin conservé)
        req.body.picture = req.body.picture;
      } else if (req.body.picture === undefined || req.body.picture === null) {
        // Fallback : pas d'image envoyée, conserver l'existante
        req.body.picture = existingProduct.picture;
      }

      const validatedData = updateProductSchema.parse(req.body);

      let newSlug = slug;
      if (validatedData.name) {
        newSlug = slugify(validatedData.name, { lower: true, strict: true });
      }
      const product = await prisma.product.update({
        where: { slug },
        data: {
          ...validatedData,
          slug: newSlug,
        },
      });

      res.status(200).json(product);
    } catch (error) {
      console.error(error);

      // Erreur de validation Zod
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.issues,
        });
      }

      // Produit non trouvé
      if (error.code === "P2025") {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      // Conflit de slug (si le nouveau slug existe déjà)
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "A product with this name already exists",
        });
      }
      throw new HttpClientError("Failed to update Product", 500);
    }
  },

  async deleteProduct(req, res) {
    try {
      const { slug } = req.params;
      const delProduct = await prisma.product.delete({
        where: { slug },
      });
      res.status(204).send();
    } catch (error) {
      console.error(error);

      // Produit non trouvé
      if (error.code === "P2025") {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      throw new HttpClientError("Failed to delete product", 500);
    }
  },
};
