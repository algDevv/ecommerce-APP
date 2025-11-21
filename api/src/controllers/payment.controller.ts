import { Request, Response } from "express";
import Stripe from "stripe";

const stripe = new Stripe(
  "sk_test_51SUSyQ8g3vFXjP2rM6bAMpqtPkqF5ztf0pa2fcQZJos3SIAIu6EkAAUUDgzbZnV8OBiBoCDagJFnktHqHmTaNaSO00LBsWZ3QT",
  { apiVersion: "2024-11-20.acacia" }
);

export async function createCheckoutSession(req: Request, res: Response) {
  try {
    const { cartItems, email, userId } = req.body;

    const line_items = cartItems.map((item: any) => ({
      price_data: {
        currency: "eur",
        product_data: {
          name: item.name,
          description: item.description,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url:
        `${process.env.FRONT_BASE_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONT_BASE_URL}/payment-cancel`,
      customer_email: email,
      metadata: {
        userId,
        cart: JSON.stringify(cartItems),
      },
    });

    return res.json({ url: session.url });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
}
