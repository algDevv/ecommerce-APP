import { useEffect, useState } from 'react'
import CartItem from './CartItem'
import { HiArrowRight, HiOutlineShoppingBag } from "react-icons/hi";
import SkeletonItem from './SkeletonItem';
import { motion } from 'framer-motion';
import OrderCard from './OrderCard';
import { useCart } from '../Context/CartContext';
import { LuPackageOpen } from 'react-icons/lu';
import { Link } from 'react-router';

const CartItemsList = () => {
    const { cart, setCart } = useCart();
    const [isLoading, setIsLoading] = useState(true)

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

    useEffect(() => {
        fetchCart();
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    }, [])

    return (
        <div className='max-w-7xl mx-auto'>
            <div className='flex justify-center flex-col lg:justify-baseline gap-6 my-14'>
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
                        {isLoading ? <SkeletonItem /> : cart.length === 0 ?
                            <div className="flex flex-col items-center justify-center mt-auto p-6 lg:py-8 text-center">
                                <LuPackageOpen className="text-7xl mb-4 text-(--green-dark)" />

                                <p className="text-xl font-semibold underline text-(--green-dark) decoration-(--green-dark) decoration-2 underline-offset-4">
                                    Votre panier est vide
                                </p>

                                <p className="text-sm font-medium text-(--green-dark) mt-1">
                                    Ajoutez des articles pour commencer vos achats.
                                </p>

                                <Link to={"/products"} className="flex gap-1 cursor-pointer hover:ring-1 hover:ring-(--green-dark) items-center mt-6 px-6 py-2 bg-(--green-dark) text-white hover:text-black hover:bg-white transition-colors">
                                    Continuer mes achats
                                    <HiArrowRight />
                                </Link>
                            </div> : (
                                cart.length > 0 &&
                                cart.map((item) =>
                                    isLoading ? (
                                        <SkeletonItem key={`skeleton-${item.product.id}`} />
                                    ) : (
                                        <CartItem
                                            key={item.product.id}
                                            layoutId={`cart-${item.product.id}`}
                                            item={item}
                                        />
                                    )
                                )
                            )
                        }
                    </div>
                    <div className='w-full min-h-58'>
                        <OrderCard />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItemsList
