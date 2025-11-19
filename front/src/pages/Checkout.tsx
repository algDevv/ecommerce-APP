import { motion } from "framer-motion";
import { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext"; 
import { Link } from "react-router";

const Checkout = () => {
  const { user, token } = useAuth();
  const { cart } = useCart(); // Récupère le panier depuis le context
  
  const [isLoading, setIsLoading] = useState(false);



  // Calcul du total
  const total = cart.reduce(
    (sum, item) => sum + Number(item.product.price) * item.qty,
    0
  );

  // Fonction de paiement Stripe
  const handleCheckout = async () => {
    setIsLoading(true);

    try {
      // Transforme le format panier en format pour Stripe
      const cartItems = cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        description: `Espèce: ${item.product.species}`,
        price: Number(item.product.price),
        quantity: item.qty,
        picture: item.product.picture,
      }));

      const response = await fetch(
        "http://localhost:3000/api/v1/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            cartItems: cartItems,
            email: user?.email,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la création de la session");
      }

      const { url } = await response.json();

      // Redirige vers la page de paiement Stripe
      window.location.href = url;
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la redirection vers le paiement");
      setIsLoading(false);
    }
  };

  // Si le panier est vide
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Votre panier est vide
          </h2>
          <Link to="/products" className="text-green-700 hover:underline">
            Retour aux produits
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          {/* Titre */}
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Finaliser la commande
          </h1>

          {/* Résumé du panier */}
          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-gray-800">
              Votre panier
            </h2>

            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.product.picture}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {item.product.species}
                    </p>
                    <p className="text-sm text-gray-600">
                      Quantité: {item.qty}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {(Number(item.product.price) * item.qty).toFixed(2)}€
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.product.price}€ × {item.qty}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t pt-4 mb-8">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total</span>
              <span className="text-green-700">{total.toFixed(2)}€</span>
            </div>
          </div>

          {/* Bouton de paiement */}
          <motion.button
            onClick={handleCheckout}
            disabled={isLoading}
            className={`w-full py-4 rounded-lg font-semibold text-white transition-all ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-700 hover:bg-green-800"
            }`}
            whileHover={!isLoading ? { scale: 1.02 } : {}}
            whileTap={!isLoading ? { scale: 0.98 } : {}}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Redirection vers Stripe...
              </span>
            ) : (
              "Payer avec Stripe"
            )}
          </motion.button>

          {/* Info sécurité */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Paiement sécurisé par Stripe
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;
