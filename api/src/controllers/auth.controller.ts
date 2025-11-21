import { Request, Response } from "express";
import { passwordZodSchema } from "./utils.ts";
import z from "zod";
import { BadRequestError, ConflictError, UnauthorizedError } from "../lib/error.ts";
import { prisma } from "../models/index.ts"
import * as argon2 from "argon2";
import { GenerateToken } from "../lib/token.ts";


export async function Register(req: Request, res: Response) {

  const registerUserBodySchema = z.object({
    email: z.email(),
    password: passwordZodSchema,
    confirm: passwordZodSchema,
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    role: z.enum(['user', 'admin']).default('user'),
    phone: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    country: z.string().optional()
  });

  const { password, confirm, ...userData } = await registerUserBodySchema.parseAsync(req.body);

  if (password !== confirm) {
    throw new BadRequestError("Password are not the same");
  }

  const isUserExist = await prisma.user.findUnique({ where: { email: userData.email } })

  if (isUserExist) {
    throw new ConflictError("This email is already taken");
  }

  const hashPassword = await argon2.hash(password);

  const user = await prisma.user.create({
    data: {
      ...userData,
      password: hashPassword,
    }
  })

  const userWithoutPassword = {
    id: user.id,
    email: user.email,
    firstname: user.firstname,
    lastname: user.lastname,
    role: user.role
  }

  res.status(201).json({ message: "User created successfully", userWithoutPassword });

}
export async function Login(req: Request, res: Response) {

  const loginUserBodySchema = z.object({
    email: z.email(),
    password: passwordZodSchema,
  })

  const { email, password } = await loginUserBodySchema.parseAsync(req.body);

  const user = await prisma.user.findFirst({ where: { email } })

  if (!user) {
    throw new UnauthorizedError("This account doesn't exist")
  }

  const isMatching = await argon2.verify(user.password, password);

  if (!isMatching) {
    throw new UnauthorizedError("Password is not correct");
  }

  const { accessToken } = GenerateToken(req, res, user);

  const userWithoutPassword = {
    id: user.id,
    email: user.email,
    firstname: user.firstname,
    lastname: user.lastname,
    phone: user.phone,
    address: user.address,
    city: user.city,
    postcode: user.postcode,
    country: user.country,
    role: user.role
  }

  res.status(200).json({ token: accessToken, currentUser: userWithoutPassword });
}

export async function refreshToken(req: Request, res: Response) {
  const refrechTokenBodySchema = z.object({
    token: z.string().min(1),
  });
  const { token: refreshToken } = await refrechTokenBodySchema.parseAsync(req.body);
  const storedToken = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: true },
  });

  if (!storedToken) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  if (storedToken.expiresAt < new Date()) {
    throw new UnauthorizedError("Refresh token has expired");
  }

  const user = storedToken.user;
  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  const { accessToken: newAccessToken, refreshToken: newRefreshToken } = GenerateToken(req, res, user);
  await prisma.refreshToken.delete({
    where: { id: storedToken.id }
  });

  res.json({
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  });

}
