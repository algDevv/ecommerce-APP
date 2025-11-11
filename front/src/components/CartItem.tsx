import { useState } from "react";
import type { CartItemType } from "../@types";
import { motion } from "framer-motion";

interface CartItemProps {
    item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
    const [quantity, setQuantity] = useState(0)
    return (
        <div className="flex justify-between w-full custom-shadow shadow-(--shadow) ">
            <motion.div className="flex w-full gap-5 py-6 lg:gap-6 lg:py-8 px-6 h-44 lg:h-58"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    duration: 0.3,
                    ease: "easeOut"
                }}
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
                        onClick={() => setQuantity(quantity + 1)}
                    >
                        +
                    </button>

                    <span className="px-4 py-2 text-md">{quantity}</span>

                    <button
                        className="px-4 py-2 bg-black text-white font-bold rounded cursor-pointer"
                        onClick={() =>
                            quantity === 0 ? setQuantity(0) : setQuantity(quantity - 1)
                        }
                    >
                        -
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default CartItem
