import { useState } from "react";
import type { CartItemType } from "../@types";
import { motion } from "framer-motion";


interface CartItemProps {
    item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
    const [quantity, setQuantity] = useState(0)
    return (
        <div className="flex justify-between w-full">
            <motion.div className="flex w-full gap-5 py-6 lg:gap-6 lg:py-8 pl-8 shadow-[4px_4px_10px_rgba(0,0,0,0.25)] h-44 lg:h-58"
                initial={{ y: 50, opacity: 0}}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    duration: 0.3,
                    ease: "easeOut"
                }}
            >
                <div className="w-[125px] md:w-[150px] h-full">
                    <img
                        src={item.product.picture}
                        className="w-full rounded-sm object-cover h-full shadow-lg shadow-black/30"
                        alt="product"
                    />
                </div>
                <div className="flex flex-col items-start text-[10px] lg:text-sm sm:gap-1 font-medium">
                    <div>
                        <h2 className="text-lg font-bold leading-4">{item.product.name}</h2>
                    </div>
                    <div className="flex flex-col mt-3 text-gray-700 ">
                        {item.product.stock > 1 ? <span>Stock: Yes</span> :
                            (<span>In Stock: No</span>)}

                        <span>Categorie : {item.product.species}</span>
                        <span>Scientific name : {item.product.scientific_name}</span>
                    </div>
                    <div className="flex flex-col mt-2 text-xs lg:text-[1rem] text-shadow-md font-medium">
                        <span>Quantity : {item.qty}</span>
                        <span className="leading-none">{item.product.price}€</span>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center ml-auto mr-8 lg:mr-20">
                    <button className="px-4 py-2 bg-(--green-dark) text-white font-bold rounded-2xl cursor-pointer" onClick={() => setQuantity(quantity + 1)}>+</button>
                    <span className="px-4 py-2 text-md">{quantity}</span>
                    <button className="px-4 py-2 bg-(--green-dark) text-white font-bold rounded-2xl cursor-pointer" onClick={() => quantity === 0 ? setQuantity(0) : (setQuantity(quantity - 1))}>-</button>
                </div>
            </motion.div>
        </div>
    )
}

export default CartItem