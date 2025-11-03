import z from "zod";

export async function parseIdFromParams(id: unknown) {
  return await z.coerce.number().int().min(1).parseAsync(id);
}

export const passwordZodSchema = z
  .string()
  .min(8, "password should be at least 8 caracters");