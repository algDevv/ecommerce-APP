import { Request, Response } from "express";
import { passwordZodSchema } from "./utils.ts";
import z from "zod";
import { BadRequestError, ConflictError, NotFoundError, UnauthorizedError } from "../lib/error.ts";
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
  });

  const { email, password, confirm, firstname, lastname } = await registerUserBodySchema.parseAsync(req.body);

  if (password !== confirm) {
    throw new BadRequestError("Password are not the same");
  }

  const isUserExist = await prisma.user.findUnique({ where: { email } })

  if (isUserExist) {
    throw new ConflictError("This email is already taken");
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

  res.status(201).json({ message: "User created successfully", userWithoutPassword });

}
export async function Login(req: Request, res: Response) {

  const loginUserBodySchema = z.object({
    email: z.email(),
    password: passwordZodSchema,
  })

  const { email, password } = await loginUserBodySchema.parseAsync(req.body);
  console.log(email, password)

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
    email: user.email,
    firstname: user.firstname,
    lastname: user.lastname,
    phone: user.phone,
    address: user.address,
    city: user.city,
    postcode: user.postcode,
    country: user.country
  }

  res.status(200).json({ token: accessToken, currentUser: userWithoutPassword });
}

export async function GetMe(req: Request, res: Response) {

  const { userId } = req;

  const userWithPassword = await prisma.user.findFirst({
    where: {
      id: userId
    }
  })

  if (!userWithPassword) {
    throw new NotFoundError("User not found");
  }

  const userWithoutPassword = {
    email: userWithPassword.email,
    firstname: userWithPassword.firstname,
    lastname: userWithPassword.lastname,
    phone: userWithPassword.phone,
    address: userWithPassword.address,
    city: userWithPassword.city,
    postcode: userWithPassword.postcode,
    country: userWithPassword.country
  }

  res.status(200).json({ userWithoutPassword })
}