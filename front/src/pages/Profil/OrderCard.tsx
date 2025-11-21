import type { Order } from "../../@types"
import { getDate } from "../../utils/DateFormat";
import { useNavigate } from "react-router";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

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
          order.id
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
      <th onClick={() => naviguate(`/profil/order/${order.id}`)} className="flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
          <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
          <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7" />
        </svg>
      </th>
    </tr>
  )
}

export default OrderCard
