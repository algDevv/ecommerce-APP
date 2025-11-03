import z from "zod";

export async function parseIdFromParams(id: unknown) {
  return await z.coerce.number().int().min(1).parseAsync(id);
}

export const passwordZodSchema = z
  .string()
  .min(8, "password should be at least 8 caracters")
  .regex(/[a-z]/, "password should contain a lowercased caracter")
  .regex(/[A-Z]/, "password should contain an uppercased caracter")
  .regex(/[0-9]/, "password should contain a number")
  .regex(/[!@#$%^&*]/, "password should contain of of these special caracter : ! @ # $ % ^ & *");