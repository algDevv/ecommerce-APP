import { HiArrowRight } from "react-icons/hi";
import { FaCcVisa } from "react-icons/fa";
import { FaCcMastercard } from "react-icons/fa";
import { FaCcAmex } from "react-icons/fa";
import { FaPaypal } from "react-icons/fa";
import { useEffect, useState } from "react";
import SkeletonCart from "./SkeletonCart";
import { motion } from "framer-motion";
import { useCart } from "../Context/CartContext";
import { useAuth } from "../Context/AuthContext";
import OrderItems from "./OrderItems";

const OrderCard = () => {
  const { cart, totalOrder } = useCart();
  const { user, token } = useAuth();
  const delivery = 6.99;
  const reduction = 0;
  const [isLoading, setIsLoading] = useState(true);
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  });

  const handleCheckout = async () => {
    setIsPaymentLoading(true);

    try {
      // Transforme le panier pour Stripe
      const cartItems = cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        description: `Espèce: ${item.product.species}`,
        price: Number(item.product.price),
        quantity: item.qty,
        picture: item.product.picture,
      }));

      const response = await fetch(
        "http://localhost:3000/api/v1/create-checkout-session", // mettre api base path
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

      // Redirige directement vers Stripe
      window.location.href = url;
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la redirection vers le paiement");
      setIsPaymentLoading(false);
    }
  };
  return (
    <>
      {isLoading && <SkeletonCart />}
      {!isLoading && (
        <motion.div
          className="flex flex-col items-start gap-8 p-6 lg:p-10 lg:py-8 h-full custom-shadow shadow-(--shadow)"
          initial={{ y: 30 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <div className="flex flex-col gap-2 w-full mb-auto">
            <h1 className="text-lg md:text-xl font-semibold tracking-tighter">
              VOTRE COMMANDE
            </h1>
            <span className="border w-full"></span>
          </div>
          <div className="flex flex-col gap-3 justify-start w-full my-auto">
            {cart.map((item) => (
              <OrderItems key={item.id} item={item} />
            ))}
          </div>
          <div className="w-full my-auto">
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-md font-normal tracking-tighter">
                Réduction
              </h2>
              <span className="text-sm font-semibold tracking-tighter">
                {reduction}€
              </span>
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-md font-normal tracking-tighter">
                Livraison
              </h2>
              <span className="text-sm font-semibold tracking-tighter">
                {delivery}€
              </span>
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-md font-bold tracking-tighter">
                PRIX TOTAL
              </h2>
              <span className="text-lg md:text-xl font-bold tracking-tighter">
                {totalOrder + delivery - reduction}€
              </span>
            </div>
            <div className="flex flex-col items-start mt-8 gap-2">
              <h2 className="text-sm md:text-md font-bold tracking-tighter">
                PAIEMENT SÉCURISÉ
              </h2>
              <div className="flex items center gap-8 ">
                <FaCcVisa className="w-6 h-6 md:w-8 md:h-8 cursor-pointer" />
                <FaCcMastercard className="w-6 h-6 md:w-8 md:h-8 cursor-pointer" />
                <FaCcAmex className="w-6 h-6 md:w-8 md:h-8 cursor-pointer" />
                <FaPaypal className="w-6 h-6 md:w-8 md:h-8 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col gap-2 my-auto">
            <div className="flex justify-between items-center outline-1 -outline-offset-1">
              <input
                className="py-2 px-4 md:text-xs lg:text-sm w-full"
                type="text"
                placeholder="Entre ton code de promotion"
              />
              <button className="bg-black text-white py-2 font-medium cursor-pointer hover:bg-white/90 hover:-outline-offset-1 outline-1 hover:text-black transition-colors px-4 text-md tracking-tighter">
                Appliquer
              </button>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isPaymentLoading}
              className={`w-full flex justify-center items-center gap-1 text-md tracking-tighter py-2 font-medium transition-colors ${
                isPaymentLoading
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-black text-white hover:bg-white/90 hover:ring-1 hover:text-black cursor-pointer"
              }`}
            >
              {isPaymentLoading ? "Redirection vers Stripe..." : "COMMANDER"}
              <HiArrowRight />
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default OrderCard;
