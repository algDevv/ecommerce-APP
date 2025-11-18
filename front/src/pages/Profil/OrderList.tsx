import { useEffect, useState } from 'react'
import OrderCard from './OrderCard';
import type { Order } from '../../@types';
import OrderMobile from './OrderMobile';

const OrderList = () => {

    const [orders, setOrder] = useState<Order[]>([]);

    const fetchOrders = async () => {

        const url = import.meta.env.VITE_API_BASE_URL
        const URL = `${url}/api/v1/orders`
        const token = localStorage.getItem("token");

        const res = await fetch(URL, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            method: "GET"
        })

        if (!res.ok) {
            throw new Error('Impossible de récuperer les commandes')
        }
        const data = await res.json();
        setOrder(data.orders);

    }

    useEffect(() => {
        fetchOrders();
    }, [])

    return (

        <div className='w-full md:mt-10 py-6'>
             {/* Desktop Layout */}
            <div className="hidden md:block overflow-x-auto w-full">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th className='px-0'>N°</th>
                            <th>Prix</th>
                            <th>Ville</th>
                            <th>Date</th>
                            <th>Statut</th>
                            <th>Agir</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            orders.map((item) => (
                                <OrderCard key={item.order_number} order={item} />
                            ))
                        }
                    </tbody>
                </table>
            </div>
            {/* Mobile Layout */}
            <div className='md:hidden w-full'>
                {
                    orders.map((item) => (
                                <OrderMobile key={item.order_number} order={item}/>
                            ))
                }
            </div>
        </div>

    )
}

export default OrderList
