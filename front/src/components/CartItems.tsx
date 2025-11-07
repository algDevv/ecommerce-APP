import React, { useState } from 'react'
import type { CartItemType } from '../@types'
import CartItem from './CartItem'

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
                picture: "erable.jpg",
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
                picture: "olivier.jpg",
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
                name: "Pin sylvestre",
                scientific_name: "Pinus sylvestris",
                description: "Conifère résistant au froid.",
                price: "25",
                picture: "pin.jpg",
                species: "Arbre",
                slug: "pin-sylvestre",
                planting_country: "Finlande",
                stock: 20
            }
        }
    ])
    return (
        <div className='max-w-7xl mx-auto'>
            <div className='flex justify-center flex-col p-6 lg:justify-baseline gap-10 lg:gap-15'>
                <h1 className='text-black font-bold text-5xl '>Panier</h1>
                <div className='w-full flex flex-col sm:flex-row gap-10'>
                    <div className='flex sm:min-w-[60%] lg:w-[70%] flex-col g-5 md:gap-12 w-full p-10 border-2 rounded-2xl'>
                        {data.map((item) => (
                            <CartItem key={item.id} item={item} />
                        ))}

                    </div>
                    <div className='border-2 rounded-2xl w-full'>
                        Total de commandes
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItemsList