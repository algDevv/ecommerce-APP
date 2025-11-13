import { NotFoundError } from "../lib/error";
import { prisma } from "../models";
import { Request, Response } from "express";
import type { ReqWithUser } from "../@types/express";

export async function getUsers(req: Request, res: Response) {
  const {
    sort = "name",        // champ de tri par défaut
    order = "asc",        // asc | desc
    page = "1",           // numéro de page
    limit = "12",         // produits par page (par défaut 12)
  } = req.query as Record<string, string>;

  const take = parseInt(limit);
  const skip = (parseInt(page) - 1) * take;

  const validSortFields = [
    "firstname",
    "lastname",
    "role",
    "email",
    "city",
    "country",
    "postcode",
    "last_connection"
  ];

  const sortField = validSortFields.includes(sort) ? sort : 'firstname';

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      orderBy: { [sortField]: order.toLocaleLowerCase() === "desc" ? "desc" : "asc"},
      skip,
      take,
    }),
    prisma.user.count()
  ]);

  const totalPages = Math.ceil(total / take);


  res.set("Content-Range", `users 0-${users.length -1}/${users.length}`);
  res.set("Access-Control-Expose-Headers", "Content-Range");

  res.status(200).json({
    page: parseInt(page),
    limit: take,
    total,
    totalPages,
    sort: sortField,
    order: order.toLocaleLowerCase(),
    users: users
  });
}

export async function getUserById(req: ReqWithUser, res: Response) {
  let id: string | undefined;

  if (req.headers['x-client-type'] === 'admin') {
    id = req.params.id;
  } else {
    if (req.userId){
      id = req.userId;
    }
  }

   if (!id) {
    throw new NotFoundError("Missing user ID");
  }

  const user = await prisma.user.findFirst({
    where: {
      id: id
    },
    omit: {
      password: true
    },
  })

  if (!user) {
    throw new NotFoundError("User not found");
  }

  res.status(200).json(user)
}

export async function updateUserById(req: Request, res: Response) {
  res.status(200).json('hello');
}
