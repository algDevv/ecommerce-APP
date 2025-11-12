import { createContext, useContext, useEffect, useState } from 'react';
import type { CartItemType } from '../@types';

type CartContextProviderProps = {
    children: React.ReactNode;
};

type CartContextType = {
    cart: CartItemType[];
    setCart: React.Dispatch<React.SetStateAction<CartItemType[]>>
};

export const CartContext =
    createContext<CartContextType | undefined>(undefined);

export default function CartContextProvider({
    children,
}: CartContextProviderProps) {


    const [cart, setCart] = useState<CartItemType[]>([])

    const contextValues = {
        cart,
        setCart
    };

    const fetchCart = async () => {
        const URL = "http://localhost:3000/api/v1/carts";
        const token = localStorage.getItem("token");

        const res = await fetch(URL, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",

            },
            method: "GET",
        })
        const data = await res.json();
        setCart(data.cart);
    }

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