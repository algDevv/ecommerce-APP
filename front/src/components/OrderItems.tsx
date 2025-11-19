import React from 'react'
import type { CartItemType, OrderItem } from '../@types'


interface CartItemProps {
    item : CartItemType | OrderItem
}
const OrderItems = ({item} : CartItemProps) => {
    return (
        <div className="flex justify-baseline gap-3 items-center w-full">
            <img src={item.product.picture} className="w-10 h-10 rounded-md ring-1" alt="arbres" />
            <h3 className="text-sm md:text-md font-semibold tracking-tighter w-[7%]">{item.product.name}</h3>
            <span className="text-sm md:text-md font-semibold tracking-tighter ml-auto" >x{item.qty}</span>
            <span className="text-sm md:text-md font-semibold tracking-tighter ml-auto">{item.product.price}€</span>
        </div>
    )
}

export default OrderItems
