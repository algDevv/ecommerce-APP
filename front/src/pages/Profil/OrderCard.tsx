import type { Order } from "../../@types"
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { getDate } from "../../utils/DateFormat";
import { useNavigate } from "react-router";

interface OrderCardProps {
  order: Order
}


const OrderCard = ({ order }: OrderCardProps) => {

  const date = getDate(order.order_date);

  const naviguate = useNavigate();
  

  return (
    <tr className="cursor-pointer hover:bg-slate-400/13">
      <th onClick={() => naviguate(`/profil/order/${order.id}`)} className="max-w-[15ch] lg:max-w-full truncate px-0">
        {
          order.order_number
        }
      </th>
      <th onClick={() => naviguate(`/profil/order/${order.id}`)}>{order.total}€</th>
      <th onClick={() => naviguate(`/profil/order/${order.id}`)}>{order.city}</th>
      <th onClick={() => naviguate(`/profil/order/${order.id}`)}>{date}</th>
      <th onClick={() => naviguate(`/profil/order/${order.id}`)}>{order.status === "pending" ? <div className="badge badge-success">
        <svg className="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></circle><polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></polyline></g></svg>
        <span className="font-extrabold">Expédiée</span>
      </div> : (<div className="badge badge-success">
        <svg className="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></circle><polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></polyline></g></svg>
        <span className="font-extrabold">Livrée</span>
      </div>)}</th>
      <th className="flex items-center gap-2">
        <FaRegEdit className="cursor-pointer" size={20} color="blue" />
        <FaRegTrashCan className="cursor-pointer" size={20} color="red" />
      </th>
    </tr>
  )
}

export default OrderCard
