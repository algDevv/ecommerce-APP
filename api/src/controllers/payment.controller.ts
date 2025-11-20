import { Request, Response } from "express";
import Stripe from "stripe";

const stripe = new Stripe(
  "sk_test_51SV7FRRXgTtiI9A8WLtV1HFV28Jt12x37w1EdqumcjqWSqOK1U5EqT8CRsOzOawZDH85he0W6IuZiaBIu6OGDBng00ODfVQs7V",
  {
    apiVersion: "2024-11-20.acacia",
  }
);

export async function createCheckoutSession(req: Request, res: Response) {
  try {
    const { cartItems, email } = req.body; //  Récupère le panier depuis le frontend

    console.log("STRIPE - Cart items reçus:", cartItems);

    // Validation
    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: "Le panier est vide" });
    }

    //  Transforme CHAQUE produit du panier en format Stripe
    const line_items = cartItems.map((item: any) => ({
      price_data: {
        currency: "eur",
        product_data: {
          name: item.name,
          description:
            item.description || `Espèce: ${item.species || "Non spécifiée"}`,
        },
        unit_amount: Math.round(Number(item.price) * 100), // Prix en centimes
      },
      quantity: item.quantity,
    }));

    console.log(" STRIPE - Line items créés:", line_items);

    // Crée la session Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url:
        "http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/payment-cancel",
      customer_email: email, // Optionnel
      metadata: {
        cartItems: JSON.stringify(
          cartItems.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
          }))
        ),
      },
    });

    console.log("STRIPE - Session créée:", session.id);

    res.json({ url: session.url, sessionId: session.id });
  } catch (error: any) {
    console.error(" STRIPE - Erreur:", error);
    res.status(500).json({
      error: "Erreur lors de la création de la session de paiement",
      details: error.message,
    });
  }
}