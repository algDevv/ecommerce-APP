import { Request, Response } from "express";

export async function getUserCart(req: Request, res: Response) {

    res.json({ message: "Get Cart for user controller" })
}


export async function addItemToCart(req: Request, res: Response) {

    res.json({ message: "add item to cart" })

}
export async function removeItemFromCart(req: Request, res: Response) {

    res.json({ message: "delete item to cart" })
}


export async function deleteAllCart(req: Request, res: Response) {

    res.json({ message: "Delete all cart controller" })
}