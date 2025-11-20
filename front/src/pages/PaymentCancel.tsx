import { Link } from "react-router";
import { motion } from "framer-motion";

const PaymentCancel = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center"
      >
        {/* Icône annulation */}
        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-12 h-12 text-orange-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Paiement annulé
        </h1>
        
        <p className="text-gray-600 mb-6">
          Vous avez annulé le paiement. Vos articles sont toujours dans votre panier.
        </p>

        <div className="space-y-3">
          <Link
            to="/cart"
            className="block w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition-colors font-semibold"
          >
            Retour au panier
          </Link>
          
          <Link
            to="/products"
            className="block w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Continuer mes achats
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentCancel;