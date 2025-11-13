import { prisma } from "../models";
import { Request, Response } from "express";

export async function getUsers(req: Request, res: Response) {
  const users = await prisma.user.findMany();

  console.log(users)

  res.status(200).json({ user: users })
}
