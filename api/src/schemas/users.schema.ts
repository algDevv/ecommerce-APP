import * as z from "zod";

export const updateUserSchema = z.object({
  email: z.email().optional(),
  password: z.string().min(8, "Password should be at least 8 characters").regex(/[A-Z]/, "Password must contain at least one uppercase letter").regex(/[0-9]/, "Password must contain at least one number").regex(/[^A-Za-z0-9]/, "Password must contain at least one special character").optional(),
  role: z.enum(['admin', 'user']).default('user'),
  firstname: z.string().optional(),
  lastname: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  postcode:z.string().optional()
});
