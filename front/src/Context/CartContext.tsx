import { createContext, useContext, useEffect, useState } from 'react';
import type { CartItemType } from '../@types';

type CartContextProviderProps = {
    children: React.ReactNode;
};

type CartContextType = {
    cart: CartItemType[];
    setCart: React.Dispatch<React.SetStateAction<CartItemType[]>>;
    totalOrder: number;
    totalItemToCart: number;
};

export const CartContext =
    createContext<CartContextType | undefined>(undefined);
export default function CartContextProvider({ children }: CartContextProviderProps) {


    const [cart, setCart] = useState<CartItemType[]>(() => {
        const saved = localStorage.getItem("cart");
        if (!saved) return [];
        try {
            return JSON.parse(saved);
        } catch {
            localStorage.removeItem("cart");
            return [];
        }
    });
    const [totalOrder, setTotalOrder] = useState<number>(0);

    const [totalItemToCart, setTotalItemToCart] = useState<number>(0);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
        const totalItemToCart = cart.reduce((acc, item) => {
            return acc + item.qty;
        }, 0);
        setTotalItemToCart(totalItemToCart);
        localStorage.setItem("totalItems", JSON.stringify(totalItemToCart))
    }, [cart]);


    useEffect(() => {
        const totalProductPrice = cart.reduce(
            (acc, item) => acc + item.qty * Number(item.product.price),
            0
        );
        setTotalOrder(totalProductPrice);
    }, [cart]);

    const fetchCart = async () => {
        const token = localStorage.getItem("token");
        const userConnected = localStorage.getItem("isUserConnected")

        try {
            const url = import.meta.env.VITE_API_BASE_URL

            const res = await fetch(`${url}/api/v1/carts`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (res.status === 401) {
                localStorage.setItem("isUserConnected", "false");
                localStorage.setItem("token", "");
                window.location.href = "/"
                return;
            }

            const data = await res.json();

            if (!data.cart || !Array.isArray(data.cart)) {
                return;
            }

            setCart(data.cart);

        } catch (error) {
            console.error("fetchCart error :", error);
        }
    };
    useEffect(() => {
        const token = localStorage.getItem("token");
        const userConnected = localStorage.getItem("isUserConnected")

        if (!token) return;
        if (userConnected === "false") return;
        fetchCart();
    }, []);



    const contextValues = {
        cart,
        setCart,
        totalOrder,
        totalItemToCart,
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
        throw new Error(
            'useCart doit être utilisé dans AuthContextProvider',
        );
    }

    return context;
}
