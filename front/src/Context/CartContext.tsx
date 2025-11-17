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

export default function CartContextProvider({
    children,
}: CartContextProviderProps) {

    const apiUrl = import.meta.env.VITE_API_BASE_URL;
    const [cart, setCart] = useState<CartItemType[]>([])
    const [totalOrder, setTotalOrder] = useState<number>(0)

    const totalItemToCart = cart.reduce((acc,item)=>{
        return acc + item.qty;
    },0)



    const contextValues = {
        cart,
        setCart,
        totalOrder,
        totalItemToCart
    };

    async () => {
        const URL = `${apiUrl}/api/v1/carts`;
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
    useEffect(() => {
        const totalProductPrice= cart.reduce(
            (acc, item) => acc + item.qty * Number(item.product.price),
            0
        );
        setTotalOrder(totalProductPrice);
    }, [cart]);
    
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
