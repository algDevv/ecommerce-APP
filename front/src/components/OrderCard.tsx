import { HiArrowRight } from "react-icons/hi";
import { FaCcVisa } from "react-icons/fa";
import { FaCcMastercard } from "react-icons/fa";
import { FaCcAmex } from "react-icons/fa";
import { FaPaypal } from "react-icons/fa";
import type { CartItemType } from "../@types";
import { useEffect, useState } from "react";
import SkeletonCart from "./SkeletonCart";
import { motion } from "framer-motion";

const OrderCard = () => {

  const [data, setData] = useState<CartItemType[]>([
    {
      id: "c1",
      qty: 2,
      user_id: "u1",
      product_id: "p1",
      product: {
        id: "p1",
        name: "Érable",
        scientific_name: "Acer saccharum",
        description: "Arbre décoratif avec des feuilles rouges en automne.",
        price: "30",
        picture: "https://images.unsplash.com/photo-1503785640985-f62e3aeee448?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXJicmVzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
        species: "Arbre",
        slug: "erable",
        planting_country: "Canada",
        stock: 15
      }
    },
    {
      id: "c2",
      qty: 1,
      user_id: "u1",
      product_id: "p2",
      product: {
        id: "p2",
        name: "Olivier",
        scientific_name: "Olea europaea",
        description: "Arbre méditerranéen robuste et durable.",
        price: "45",
        picture: "https://images.unsplash.com/photo-1503785640985-f62e3aeee448?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXJicmVzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
        species: "Arbre",
        slug: "olivier",
        planting_country: "Italie",
        stock: 8
      }
    },
    {
      id: "c3",
      qty: 3,
      user_id: "u1",
      product_id: "p3",
      product: {
        id: "p3",
        name: "Sylvestre",
        scientific_name: "Pinus sylvestris",
        description: "Conifère résistant au froid.",
        price: "25",
        picture: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXJicmVzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
        species: "Arbre",
        slug: "pin-sylvestre",
        planting_country: "Finlande",
        stock: 20
      }
    }
  ])

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 1500);
  })
  return (
    <>
      {isLoading && <SkeletonCart />}
      {
        !isLoading &&
        <motion.div className='flex flex-col items-start gap-8 p-6 lg:p-10 lg:py-8 h-full custom-shadow shadow-(--shadow)'
          initial={{ y: 30 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.3,
            ease: "easeOut"
          }}>
          <div className="flex flex-col gap-2 w-full mb-auto">
            <h1 className="text-lg md:text-xl font-semibold tracking-tighter">VOTRE COMMANDE</h1>
            <span className="border w-full"></span>
          </div>
          <div className="flex flex-col gap-3 justify-start w-full my-auto">
            {
              data.map((item) => (
                <div className="flex justify-baseline gap-3 items-center w-full">
                  <img src={item.product.picture} className="w-10 h-10 rounded-md ring-1" alt="arbres" />
                  <h3 className="text-sm md:text-md font-semibold tracking-tighter w-[7%]">{item.product.name}</h3>
                  <span className="text-sm md:text-md font-semibold tracking-tighter ml-auto" >x{item.qty}</span>
                  <span className="text-sm md:text-md font-semibold tracking-tighter ml-auto">{item.product.price}$</span>
                </div>
              ))
            }
          </div>
          <div className="w-full my-auto">
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-md font-normal tracking-tighter">Réduction</h2>
              <span className="text-sm font-semibold tracking-tighter">0$</span>
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-md font-normal tracking-tighter">Livraison</h2>
              <span className="text-sm font-semibold tracking-tighter">6,99$</span>
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-md font-bold tracking-tighter">PRIX TOTAL</h2>
              <span className="text-lg md:text-xl font-bold tracking-tighter">120$</span>
            </div>
            <div className="flex flex-col items-start mt-8 gap-2">
              <h2 className="text-sm md:text-md font-bold tracking-tighter">PAIEMENT SÉCURISÉ</h2>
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
              <input className="py-2 px-4 md:text-xs lg:text-sm w-full" type="text" placeholder="Entre ton code de promotion" />
              <button className="bg-black text-white py-2 font-medium cursor-pointer hover:bg-white/90 hover:-outline-offset-1 outline-1 hover:text-black transition-colors px-4 text-md tracking-tighter">Appliquer</button>
            </div>
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-1 text-md tracking-tighter bg-black text-white py-2 font-medium cursor-pointer hover:bg-white/90 hover:ring-1 hover:text-black transition-colors"
            >
              COMMANDER
              <HiArrowRight />
            </button>
          </div>
        </motion.div>
      }
    </>
  )
}

export default OrderCard