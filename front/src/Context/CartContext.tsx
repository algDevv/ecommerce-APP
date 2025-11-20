import { createContext, useContext, useEffect, useState } from "react";
import type { CartItemType } from "../@types";
import { useAuth } from "./AuthContext";

type CartContextProviderProps = {
  children: React.ReactNode;
};

type CartContextType = {
  cart: CartItemType[];
  setCart: React.Dispatch<React.SetStateAction<CartItemType[]>>;
  totalOrder: number;
  totalItemToCart: number;
  loadCart: () => Promise<void>; // 👈 Fonction pour recharger le panier
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export default function CartContextProvider({
  children,
}: CartContextProviderProps) {
  const apiUrl = import.meta.env.VITE_API_BASE_URL;
  const [cart, setCart] = useState<CartItemType[]>([]);
  const [totalOrder, setTotalOrder] = useState<number>(0);
  const [totalItemToCart, setTotalItemToCart] = useState<number>(0);
  const { isUserConnected } = useAuth();

  // 👇 Fonction pour charger le panier
  const loadCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCart([]);
      return;
    }

    try {
      const URL = `${apiUrl}/api/v1/carts`;
      const res = await fetch(URL, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      if (!res.ok) {
        throw new Error("Erreur lors du chargement du panier");
      }

      const data = await res.json();
      setCart(data.cart || []);
    } catch (error) {
      console.error("Erreur chargement panier:", error);
      setCart([]);
    }
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    const totalItemToCart = cart.reduce((acc, item) => {
      return acc + item.qty;
    }, 0);
    setTotalItemToCart(totalItemToCart);
    localStorage.setItem("totalItems", JSON.stringify(totalItemToCart));
  }, [cart]);

  // 👇 Charge le panier au montage du composant
  useEffect(() => {
    loadCart();
  }, [isUserConnected]);

  // 👇 Calcule le total quand le panier change
  useEffect(() => {
    const totalProductPrice = cart.reduce(
      (acc, item) => acc + item.qty * Number(item.product.price),
      0
    );
    setTotalOrder(totalProductPrice);
  }, [cart]);

  const contextValues = {
    cart,
    setCart,
    totalOrder,
    totalItemToCart,
    loadCart, // 👈 Expose la fonction pour recharger si besoin
  };

  return (
    <CartContext.Provider value={contextValues}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart doit être utilisé dans CartContextProvider");
  }
  return context;
}
