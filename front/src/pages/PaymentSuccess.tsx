import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { motion } from "framer-motion";
import { useCart } from "../Context/CartContext";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { setCart } = useCart();

  useEffect(() => {
    if (!sessionId) return;

    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/v1/confirm-order?session_id=${sessionId}`, {
      method: "GET",
    })
      .then((res) => res.json())
      .then(() => {
        setCart([]);
        localStorage.removeItem("cart");
      });
  }, [sessionId]);
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Paiement réussi ! 🎉
        </h1>

        <p className="text-gray-600 mb-2">
          Merci pour votre commande. Vous allez recevoir un email de confirmation.
        </p>

        {sessionId && (
          <p className="text-xs text-gray-400 mb-6">
            Référence: {sessionId.slice(0, 20)}...
          </p>
        )}

        <div className="space-y-3">
          <Link
            to="/products"
            className="block w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition-colors font-semibold"
          >
            Continuer mes achats
          </Link>

          <Link
            to="/profil"
            className="block w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Voir mes commandes
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
