import { FaClipboardList } from "react-icons/fa";
import OrderList from "./OrderList";
const Orders = () => {
  return (
    <div className='flex flex-col justify-start items-start gap-3 md:gap-6 w-full py-4 md:py-8 my-10'>
      <div>
        <h1 className="flex gap-2 items-center text-4xl font-bold text-gray-900 mb-2">
          <FaClipboardList />
          Commandes</h1>
        <h3 className="text-gray-600">Retrouvez toutes vos commandes passées et leur statut</h3>
      </div>
      <OrderList/>
    </div>
  )
}

export default Orders
