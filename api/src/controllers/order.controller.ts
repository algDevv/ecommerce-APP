import { Request, Response } from "express";
import { OrderItem, Prisma, prisma } from "../models";
import { BadRequestError, NotFoundError, UnauthorizedError } from "../lib/error";
import z from "zod";
import { getTotal, getTotalVat } from "../lib/totalOrder";
import { v4 as uuidv4 } from "uuid";

export async function getAllOrder(req: Request, res: Response) {

    const { userId } = req;

    const user = await prisma.user.findUnique({ where: { id: userId } })

    if (!user) {
        throw new NotFoundError("User not found");
    }

    const orders = await prisma.order.findMany({
        include: {
            order_items: true
        }
    })

    res.status(200).json({ orders });
}

export async function getAllOrderByUserId(req: Request, res: Response) {


    const { userId } = req;
    // si c'est un user ou un admin je veux récuperer que ses commandes à lui
    const orders = await prisma.order.findMany({
        where: {
            user_id: userId
        },
        include: {
            order_items: true
        }
    })
    res.status(200).json({ orders });
}

export async function createOrder(req: Request, res: Response) {

    const { userId } = req;

    if (!userId) {
        throw new UnauthorizedError("token invalid or expired")
    }

    const createOrderBodyShema = z.object({
        firstname: z.string().min(1),
        lastname: z.string().min(1),
        phone: z.string().min(1),
        address: z.string().min(1),
        city: z.string().min(1),
        postcode: z.string().min(1).max(5),
        country: z.string().min(1),
        total: z.number().positive(),
        total_vat: z.number().positive(),
        vat: z.number().positive(),
        payment_method: z.string().min(1),
        status: z.string().min(1)
    })

    const { firstname, lastname, phone, address, city, postcode, country, total,
        total_vat, vat, payment_method, status } = await createOrderBodyShema.parseAsync(req.body)

    const { order_items } = req.body;

    // fonction qui permet de calculer le total en back avant de l'enregistrer 
    const currTotal = getTotal(order_items);
    // fonction qui permet de calculer le total vat en back avant de l'enregistrer 
    const currTotalVat = getTotalVat(order_items, vat);

    const order_number = uuidv4();

    const createdOrder = await prisma.order.create({
        data: {
            firstname: firstname,
            lastname: lastname,
            phone: phone,
            address: address,
            city: city,
            postcode: postcode,
            country: country,
            order_number: String(order_number),
            total: currTotal,
            total_vat: currTotalVat,
            vat: vat,
            payment_method: payment_method,
            status: status,
            order_items: {
                create: order_items
            },
            user_id: userId
        }
    })
    res.status(200).json({ createdOrder })
}



export async function getOneOrder(req: Request, res: Response) {

    const { userId } = req;

    const { orderId } = req.params;

    const order = await prisma.order.findFirst({
        where: {
            id: Number(orderId)
        },
        include: {
            order_items: {
                include: {
                    product: true
                },
            },
            user: {
                select: {
                    id: true,
                    email: true,
                    firstname: true,
                    lastname: true,
                    role: true
                }

            }
        }
    })

    const user = await prisma.user.findFirst({ where: { id: userId } });

    if (!order) {
        throw new NotFoundError("Commande introuvable");
    }
    if (order.user_id !== userId) {
        if (user?.role === "user")
            throw new UnauthorizedError("Cette commande ne vous appartient pas")
    }
    res.status(200).json({ order })
}

export async function updateOrder(req: Request, res: Response) {

    const { userId } = req;
    const { orderId } = req.params;

    if (!userId) {
        throw new UnauthorizedError("token invalid or expired")
    }

    const createOrderBodyShema = z.object({
        firstname: z.string().min(1).optional(),
        lastname: z.string().min(1).optional(),
        phone: z.string().min(1).optional(),
        address: z.string().min(1).optional(),
        city: z.string().min(1).optional(),
        postcode: z.string().min(1).max(5).optional(),
        country: z.string().min(1).optional(),
        payment_method: z.string().min(1).optional(),
        vat: z.number().min(1)
    })

    const { firstname, lastname, phone, address, city, postcode, country, payment_method, vat } = await createOrderBodyShema.parseAsync(req.body)

    const { order_items } = req.body;

    const orderToDelete = await prisma.order.findFirst({ where: { id: orderId } })
    const user = await prisma.user.findFirst({ where: { id: userId } })

    if (!orderToDelete) {
        throw new NotFoundError("Order not found");
    }
    if (user?.role === "user") {
        if (orderToDelete.user_id !== userId) {
            throw new BadRequestError("You can't update this order");
        }
    }

    // pour calculer le total coté back et non pas coté front

    const total = getTotal(order_items);
    const total_vat = getTotalVat(order_items, vat)

    const updatedOrder = await prisma.order.update({
        where: {
            id: orderId
        },
        data: {
            firstname: firstname,
            lastname: lastname,
            phone: phone,
            address: address,
            city: city,
            postcode: postcode,
            country: country,
            payment_method: payment_method,
            total: total,
            total_vat: total_vat,
            vat: vat,
            order_items: {
                deleteMany: {},
                create: order_items
            },
        }, include: { order_items: true }
    })
    res.status(200).json({ updatedOrder })

}

// Pour annuler une commande passée
export async function deleteOrder(req: Request, res: Response) {

    const { userId } = req;
    const { orderId } = req.params;

    const orderToDelete = await prisma.order.findFirst({
        where: {
            id: orderId
        },
        include: {
            user: true
        }
    })
    if (!orderToDelete) {
        throw new NotFoundError("Order not found")
    }
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (userId !== orderToDelete.user.id) {
        if (user?.role === "user")
            throw new UnauthorizedError("This is not your order")
    }
    const order = await prisma.order.delete({
        where: {
            id: orderId
        }
    })
    res.status(200).json({ message: `Votre commande N°${order.order_number} à été supprimé avec succées`, order })
}
