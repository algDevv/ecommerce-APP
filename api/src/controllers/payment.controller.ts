import { Request, Response } from "express";
import Stripe from "stripe";

const stripe = new Stripe(
  "sk_test_51SV7FRRXgTtiI9A8WLtV1HFV28Jt12x37w1EdqumcjqWSqOK1U5EqT8CRsOzOawZDH85he0W6IuZiaBIu6OGDBng00ODfVQs7V",
  {
    apiVersion: "2024-11-20.acacia",
  }
);

export async function createCheckoutSession(req: Request, res: Response) {
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        // price_data en dur pour tester :
        price_data: {
          currency: "eur",
          product_data: {
            name: "Chêne - 1 arbre planté",
          },
          unit_amount: 2000, // 20.00€ en centimes
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: "http://localhost:5173/payment-success",
    cancel_url: "http://localhost:5173",
  });

  res.json({ url: session.url });
}
