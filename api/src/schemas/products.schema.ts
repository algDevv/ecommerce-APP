import * as z from "zod";

// créer un produit (POST)
export const createProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z
    .number()
    .positive("Price must be positive")
    .or(z.string().transform(Number)),
  scientific_name: z.string().optional(),
  description: z.string().optional(),
  picture: z
    .string()
    .optional()
    .or(z.literal("")),
  species: z.string().optional(),
  planting_country: z.string().optional(),
  stock: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .or(z.string().transform(Number)),
});