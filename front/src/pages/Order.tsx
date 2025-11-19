import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate, useParams } from "react-router";
import type { Order } from "../@types";
import OrderItems from "../components/OrderItems";
import { getDate } from "../utils/DateFormat";

const OrderPage = () => {

  const naviguate = useNavigate();
  const { orderId } = useParams();
  const [currOrder, setCurrOrder] = useState<Order>();
  const [date, setDate] = useState<string>();

  const fetchOrderById = async () => {

    const url = import.meta.env.VITE_API_BASE_URL
    const URL = `${url}/api/v1/order/${orderId}`
    const token = localStorage.getItem("token");


    const res = await fetch(URL, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      method: "GET"
    })

    if (!res.ok) {
      throw new Error('Impossible de récuperer la commande')
    }
    if (res.status === 401) {
      naviguate("/")
    }
    const data = await res.json();
    setCurrOrder(data.order);
  }


  useEffect(() => {
    fetchOrderById();
  }, [])

  useEffect(() => {
    if (currOrder)
      setDate(getDate(currOrder.order_date))
  }, [currOrder])
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-lg max-w-4xl py-20 p-6 mx-auto mt-20"
    >
      <div className="flex flex-col items-start w-full justify-between sm:flex-row gap-4 md:items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Votre Commande</h2>
        <motion.button
          onClick={() => naviguate("/profil")}
          className="flex items-center space-x-2 px-4 py-2 ring-2 ring-(--green-dark) text-(--green-dark) rounded-lg cursor-pointer hover:bg-(--green-dark) hover:text-white transition-colors"
        >
          <IoArrowBack />
          <span className="font-bold text-sm md:text-md">Retour</span>
        </motion.button>
      </div>

      <div className="space-y-6 my-20 mx-auto">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstname" className="block text-sm font-medium text-gray-700 mb-2">
              Prénom
            </label>
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {currOrder?.firstname || "Non renseigné"}
            </p>
          </div>
          <div>
            <label htmlFor="lastname" className="block text-sm font-medium text-gray-700 mb-2">
              Nom
            </label>

            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {currOrder?.lastname || "Non renseigné"}
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Téléphone
          </label>
          <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.phone || "Non renseigné"}</p>
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
            Adresse
          </label>
          <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.address || "Non renseigné"}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              Ville
            </label>
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.city || "Non renseigné"}</p>
          </div>

          <div>
            <label htmlFor="postcode" className="block text-sm font-medium text-gray-700 mb-2">
              Code Postal
            </label>
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.postcode || "Non renseigné"}</p>
          </div>
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
            Pays
          </label>
          <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.country || "Non renseigné"}</p>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
            Methode de paiement
          </label>
          <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
            {currOrder?.payment_method || "Non renseigné"}
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 w-full">
          <div className="flex gap-3 flex-col w-full md:max-w-[80%]">
            <h1 className="text-sm font-medium text-gray-700 mb-2">Produits</h1>
            {
              currOrder?.order_items?.map((order) => (
                <OrderItems key={order.id} item={order} />
              ))
            }
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
              Total
            </label>
            <p className="py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.total || "Non renseigné"}€</p>
          </div>
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <p className="py-3 bg-gray-50 rounded-lg text-gray-900">{date || "Non renseigné"}</p>
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
            Statut
          </label>
          {currOrder?.status === "pending" ? <div className="badge badge-success">
            <svg className="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></circle><polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></polyline></g></svg>
            <span className="font-extrabold">Expédiée</span>
          </div> : (<div className="badge badge-success">
            <svg className="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></circle><polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" strokeLinecap="square" strokeMiterlimit="10" strokeWidth="2"></polyline></g></svg>
            <span className="font-extrabold">Livrée</span>
          </div>)}
      </div>
    </div>
    </motion.div >

  )
};

export default OrderPage;
