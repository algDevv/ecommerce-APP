import * as z from "zod";
import { BadRequestError, NotFoundError } from "../lib/error";
import { prisma } from "../models";
import { Request, Response } from "express";
import type { ReqWithUser } from "../@types/express";
import { updateUserSchema } from "../schemas/users.schema";
import argon2 from "argon2";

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
  let id: string | undefined;

  try {    
    if (req.headers['x-client-type'] === 'admin') {
      // Admin peut modifier n'importe quel user
      id = req.params.id;
    } else {
      if (req.userId) {
        id = req.userId;
      }
    }
    if (!id) throw new NotFoundError("User not found");

    const existingUser = await prisma.user.findUnique({ where: { id }});
    if (!existingUser) throw new NotFoundError('User not found');

    console.log('reqbody: ', req.body)

    const validatedData = updateUserSchema.parse(req.body);

    console.log('validateData', validatedData)

     const updateData: any = {
      ...validatedData,
      updated_at: new Date(),
    };

    if (validatedData.password) {
      const hashedPassword = await argon2.hash(validatedData.password);
      updateData.password = hashedPassword;
    }

    const user = await prisma.user.update({
      where: { id: id },
      data: updateData,
      select: {
        id: true,
        email: true,
        firstname: true,
        lastname: true,
        role: true,
        updated_at: true,
      },
    })

    res.status(200).json(user);
  } catch (error) {
    if (error instanceof z.ZodError) throw new BadRequestError('Data is not validate');
  };
}
