import { Request, Response } from "express";
import { prisma } from "../models";
import { NotFoundError } from "../lib/error";

export async function getUserCart(req: Request, res: Response) {

    const { userId } = req;

    const user = await prisma.user.findFirst({ where: { id: userId } });

    if (!user) {
        throw new NotFoundError("User not found")
    }

    const cart = await prisma.cartItem.findMany({
        where: {
            user_id: userId
        }, include: {
            product: true
        }
    })

    res.status(200).json({ cart })
}


export async function addItemToCart(req: Request, res: Response) {

    const { userId } = req;

    const { productId } = req.params;

    // je verifie si le produit est deja dans le panier  ou non
    const productInCart = await prisma.cartItem.findFirst({ where: { product_id: productId, user_id: userId } })

    if (productInCart) {
        updateItemFromCart(req, res);
    }

    if (!productInCart) {
        const itemToCart = await prisma.cartItem.create({
            data: {
                user_id: userId as string,
                qty: 1,
                product_id: productId
            }
        })
         res.status(200).json({ itemToCart })
    }
}


export async function updateItemFromCart(req: Request, res: Response) {

    const { userId } = req;
    const { productId } = req.params;

    const productInCart = await prisma.cartItem.findFirst({ where: { product_id: productId, user_id: userId } })


    if (!productInCart) {
        throw new NotFoundError("Product not found")
    }
    const updatedProduct = await prisma.cartItem.update({
        where: {
            id: productInCart.id
        },
        data: {
            qty: productInCart.qty + 1
        }
    });
    res.status(200).json({ updatedProduct })
}




export async function removeItemFromCart(req: Request, res: Response) {

    const { userId } = req;
    const { productId } = req.params;

    const productToDelete = await prisma.cartItem.findFirst({
        where: {
            user_id: userId,
            product_id: productId
        }
    })

    if (productToDelete) {
        if (productToDelete.qty === 1) { // Si la quantité est 1 je le supprime de la table
            await prisma.cartItem.delete({
                where: {
                    id: productToDelete.id
                }
            })
            res.status(200).json({ message: "Product deleted successfully" })
        } else {
            const deletedProduct = await prisma.cartItem.update({
                where: {
                    id: productToDelete.id
                }, data: {
                    qty: productToDelete.qty - 1
                }
            })
            res.status(200).json({ deletedProduct })
        }
    }
}


export async function deleteAllCart(req: Request, res: Response) {

    const { userId } = req;

    await prisma.cartItem.deleteMany({
        where: {
            user_id: userId
        }
    })
    res.status(200).json({ message: "All cart deleted successfully" })
}