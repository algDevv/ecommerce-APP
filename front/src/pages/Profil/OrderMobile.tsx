import type { Order } from '../../@types'
import { FaRegEdit } from 'react-icons/fa'
import { FaRegTrashCan } from 'react-icons/fa6'
import { getDate } from '../../utils/DateFormat'


interface OrderMobileProps {
    order: Order
}
const OrderMobile = ({ order }: OrderMobileProps) => {

    const date = getDate(order.order_date);
    
    return (
        <div className='flex flex-col items-start justify-start gap-2 md:py-6 border-b-2 border-dashed border-zinc-600 py-5'>
            <div className='flex items-start justify-between w-full sm:items-center'>
                <div className='flex flex-row gap-2 items-baseline'>
                    <h1 className='font-extrabold text-md text-black/70'>Commande N° :</h1>
                    <span className='font-bold text-md text-black truncate max-w-[13ch] sm:max-w-full'>{order.order_number}</span>
                </div>
                <div className="flex items-center flex-col sm:flex-row gap-2">
                    <FaRegEdit className="cursor-pointer" size={20} color="blue"/>
                    <FaRegTrashCan className="cursor-pointer" size={20} color="red"/>
                </div>
            </div>
            <div className='flex items-basline justify-start gap-2'>
                <h2 className='font-extrabold text-md text-black/70'>Prix :</h2><span className='font-bold text-md text-black'>{order.total}€</span>
            </div>
            <div className='flex items-basline justify-start gap-2'>
                <h2 className='font-extrabold text-md text-black/70'>Date :</h2><span className='font-bold text-md text-black'>{date}</span>
            </div>
            <div className='flex items-basline justify-start gap-2'>
                <h2 className='font-extrabold text-md text-black/70'>Ville :</h2><span className='font-bold text-md text-black'>{order.city}</span>
            </div>
            <div className='flex items-basline justify-start gap-2'>
                <h2 className='font-extrabold text-md text-black/70'>Statut :</h2>
                {order.status === "pending" ? <div className="badge badge-success">
                    <svg className="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></circle><polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></polyline></g></svg>
                    Expédiée
                </div> : (<div className="badge badge-success">
                    <svg className="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></circle><polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></polyline></g></svg>
                    Livrée
                </div>)}
            </div>
        </div>
    )
}

export default OrderMobile
