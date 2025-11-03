import { Request, Response } from "express";
import { passwordZodSchema } from "./utils.ts";
import z from "zod";
import { BadRequestError, ConflictError } from "../lib/error.ts";
import { prisma } from "../models/index.ts"
import * as argon2 from "argon2";

export async function Register(req: Request, res: Response) {

  const registerUserBodySchema = z.object({
    email: z.string().min(1),
    password: passwordZodSchema,
    confirm: passwordZodSchema,
    firstname: z.string().min(1),
    lastname: z.string().min(1),
  });

  const { email, password, confirm, firstname, lastname } = await registerUserBodySchema.parseAsync(req.body);

  if (password !== confirm) {
    throw new BadRequestError("Password are not the same");
  }

  const isUserExist = await prisma.user.findUnique({ where: { email } })

  if (isUserExist) {
    throw new ConflictError("Account already exists");
  }

  const hashPassword = await argon2.hash(password);

  await prisma.user.create({
    data: {
      email: email,
      password: hashPassword,
      firstname: firstname,
      lastname: lastname,
      role: "user"
    }
  })
  const userWithoutPassword = {
    email: email,
    firstname: firstname,
    lastname: lastname,
    role: "user"
  }

  res.json({ message: "User created successfully", userWithoutPassword });

}










export async function Login(req: Request, res: Response) {
  res.json({ message: "Login controller" });
}
