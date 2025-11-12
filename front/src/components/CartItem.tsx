import { useState } from "react";
import type { CartItemType } from "../@types";
import { motion } from "framer-motion";
import { useCart } from "../Context/CartContext";

interface CartItemProps {
    item: CartItemType;
    layoutId: string;
}

const CartItem = ({ item, layoutId }: CartItemProps) => {
    const [productToUpdate, setProductToUpdate] = useState<CartItemType>()
    const [productToDelete, setProductToDelete] = useState<CartItemType>()
    const { cart, setCart } = useCart();

    const fetchUpdateItemFromCart = async (item: CartItemType) => {


        const updatedCart = cart.map((product) => {
            if (item.product.id === product.product.id) {
                return { ...product, qty: product.qty + 1 }
            } else return product;
        }
        )
        setCart(updatedCart);
        console.log(updatedCart);
        const URL = `http://localhost:3000/api/v1/cart/${item.product_id}`;
        const token = localStorage.getItem("token")

        const res = await fetch(URL, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        })
        if (!res.ok) {
            throw new Error("echec lors de la modification d'un element au panier")
        }

    }

    const fetchRemoveItemFromCart = async (item: CartItemType) => {

        const updatedCart: CartItemType[] = cart.map((product) => {
            if (item.product_id === product.product_id) {
                if (product.qty > 1) {
                    return { ...product, qty: product.qty - 1 }
                } else return null
            } else return product
        }).filter((p): p is CartItemType => p !== null && p !== undefined);

        setCart(updatedCart);
        const URL = `http://localhost:3000/api/v1/cart/${item.product_id}`;
        const token = localStorage.getItem("token")

        const res = await fetch(URL, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        })
        if (!res.ok) {
            throw new Error("echec lors de la modification d'un element au panier")
        }
    }




    return (
        <div className="flex justify-between w-full custom-shadow shadow-(--shadow) ">
            <motion.div
                layout
                layoutId={`cart-${item.product.id}`}
                className="flex w-full gap-5 py-6 lg:gap-6 lg:py-8 px-6 h-44 lg:h-58"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <div className="w-[125px] md:w-[150px] h-full">
                    <img
                        src={item.product.picture}
                        className="w-full rounded-3xl object-cover h-full shadow-lg shadow-black/30"
                        alt="product"
                    />
                </div>

                <div className="flex flex-col items-start justify-baseline text-[11px] lg:text-sm font-medium">
                    <div>
                        <h2 className="text-xs md:text-lg font-bold">{item.product.name}</h2>
                    </div>

                    <div className="flex flex-col mt-3 text-gray-700 ">
                        {item.product.stock > 1 ? (
                            <span>Stock : Oui</span>
                        ) : (
                            <span>Stock : Non</span>
                        )}

                        <span>Catégorie : {item.product.species}</span>
                    </div>

                    <div className="flex flex-col mt-2 text-xs lg:text-[1rem] text-shadow-md font-medium">
                        <span>Quantité : {item.qty}</span>
                        <span className="leading-none">{item.product.price}€</span>
                    </div>
                </div>

                <div className="flex flex-col justify-center items-center mr-2 ml-auto lg:mr-20">
                    <button
                        className="px-4 py-2 outline-1 -outline-offset-2 rounded text-black font-bold cursor-pointer"
                        onClick={() => { fetchUpdateItemFromCart(item), setProductToUpdate(item) }}
                    >
                        +
                    </button>

                    <span className="px-4 py-2 text-md">{item.qty}</span>

                    <button
                        className="px-4 py-2 bg-black text-white font-bold rounded cursor-pointer"
                        onClick={() => { fetchRemoveItemFromCart(item), setProductToDelete(item) }}
                    >
                        -
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default CartItem
