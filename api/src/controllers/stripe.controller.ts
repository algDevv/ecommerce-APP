import { Request, Response } from "express";
import Stripe from "stripe";
import { prisma } from "../models";
import { getTotal, getTotalVat } from "../lib/totalOrder";
import { deleteAllCart } from "./cart.controller";

const stripe = new Stripe(
    "sk_test_51SUSyQ8g3vFXjP2rM6bAMpqtPkqF5ztf0pa2fcQZJos3SIAIu6EkAAUUDgzbZnV8OBiBoCDagJFnktHqHmTaNaSO00LBsWZ3QT",
    { apiVersion: "2024-11-20.acacia" }
);

export const confirmOrder = async (req: Request, res: Response) => {
    try {
        const { session_id } = req.query;
        if (!session_id) return res.status(400).json({ error: "Missing session_id" });

        const session = await stripe.checkout.sessions.retrieve(String(session_id));
        const cartItems = JSON.parse(session.metadata!.cart);
        const userId = session.metadata!.userId;
        // 🔹 Vérifie si une commande avec ce order_number (session_id) existe déjà
        const existingOrder = await prisma.order.findUnique({
            where: { order_number: String(session_id) },
        });

        //1205
        if (existingOrder) {
            return res.json({ success: true, message: "Commande déjà créée" });
        }

        const user = await prisma.user.findUnique({ where: { id: userId } });
        const orderItems = cartItems.map((item: any) => ({
            product_id: item.productId,
            qty: item.quantity,
            price: Number.parseFloat(item.price).toFixed(2)
        }));

        const total = getTotal(orderItems as any);
        const totalVat = getTotalVat(orderItems as any, 10);


        await prisma.order.create({
            data: {
                firstname: user?.firstname || "Non renseigné",
                lastname: user?.lastname || "Non renseigné",
                phone: user?.phone || "",
                address: user?.address || "",
                city: user?.city || "",
                postcode: user?.postcode || "",
                country: user?.country || "",
                order_number: String(session_id), // 🔹 utilise session_id comme identifiant unique
                total,
                total_vat: totalVat,
                vat: 10,
                payment_method: "card",
                status: "pending",
                user_id: userId,
                order_items: { create: orderItems },
            },
        });

        await deleteAllCart(req, res);

        return res.json({ success: true });
    } catch (err: any) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
};
