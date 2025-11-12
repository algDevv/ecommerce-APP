import { useEffect, useState } from 'react'
import type { CartItemType } from '../@types'
import CartItem from './CartItem'
import { HiOutlineShoppingBag } from "react-icons/hi";
import SkeletonItem from './SkeletonItem';
import { motion } from 'framer-motion';
import OrderCard from './OrderCard';



const CartItemsList = () => {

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

    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    })
    return (
        <div className='max-w-7xl mx-auto'>
            <div className='flex justify-center flex-col lg:justify-baseline gap-6'>
                <div className='flex flex-col text-black font-bold text-3xl md:text-4xl p-6'>
                    <motion.div className='flex flex-row'
                        initial={{ x: -200, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{
                            duration: 1,
                            ease: "easeOut"
                        }}>
                        <HiOutlineShoppingBag />
                        <h1 className='leading-none'>Mon Panier</h1>
                    </motion.div>
                    <div className="w-[155px] md:w-[180px] h-1 md:h-1.5 relative top-4 left-1 rounded-full">
                        <motion.span
                            className="block h-full bg-(--green-dark) rounded-full"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{
                                duration: 1,
                                ease: "easeOut"
                            }}
                        />
                    </div>
                </div>
                <div className='w-full flex flex-col md:flex-row gap-12 md:gap-5 p-4 lg:px-6 lg:py-8'>
                    <div className='flex sm:min-w-[60%] lg:w-[70%] flex-col gap-2 md:gap-10 w-full'>
                        {data.map((item) => (
                            isLoading ? <SkeletonItem /> : (
                                <CartItem key={item.id} item={item} />)
                        ))}
                    </div>
                    <div className='w-full'>
                        <OrderCard />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItemsList