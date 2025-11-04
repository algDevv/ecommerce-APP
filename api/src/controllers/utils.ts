import z from "zod";

export async function parseIdFromParams(id: unknown) {
  return await z.coerce.number().int().min(1).parseAsync(id);
}

export const passwordZodSchema = z
  .string()
  .min(8, "Password should be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character");