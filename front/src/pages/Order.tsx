import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiEdit2, FiSave, FiX } from "react-icons/fi";
import { useNavigate, useParams } from "react-router";
import type { Order } from "../@types";

const Order = () => {

  const naviguate = useNavigate();
  const { orderId } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [order, setOrder] = useState<Order>();
  const [currOrder, setCurrOrder] = useState<Order>();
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
    setOrder(data.order);
    setCurrOrder(data.order);
    console.log(data.order);
  }


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setOrder((prev) => ({
      ...prev!,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  useEffect(() => {
    fetchOrderById();
  }, [])

  const handleSave = () => {
    // TODO: Appeler l'API pour sauvegarder
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-lg max-w-4xl py-20 p-6 mx-auto mt-20"
    >
      <div className="flex flex-col items-start w-full justify-between md:flex-row gap-4 md:items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Votre Commande</h2>
        {!isEditing ? (
          <motion.button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 ring-2 ring-(--green-dark) text-(--green-dark) rounded-lg cursor-pointer hover:bg-(--green-dark) hover:text-white transition-colors"
          >
            <FiEdit2 className="w-4 h-4" />
            <span className="font-bold text-sm md:text-md">Modifier</span>
          </motion.button>
        ) : (
          <div className="flex gap-2">
            <motion.button
              onClick={handleCancel}
              className="flex items-center space-x-2 px-2 py-1 md:py-2 md:px-4 ring-2 ring-(--green-dark) text-(--green-dark) rounded-lg cursor-pointer hover:bg-(--green-dark) hover:text-white transition-colors"
            >
              <FiX className="w-4 h-4" />
              <span className="font-bold text-sm md:text-md">Annuler</span>
            </motion.button>
            <motion.button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 ring-2 ring-(--green-dark) text-(--green-dark) rounded-lg cursor-pointer hover:bg-(--green-dark) hover:text-white transition-colors"
            >
              <FiSave className="w-4 h-4" />
              <span className="font-bold text-sm md:text-md">Sauvegarder</span>
            </motion.button>
          </div>
        )}
      </div>

      <div className="space-y-6 my-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstname" className="block text-sm font-medium text-gray-700 mb-2">
              Prénom
            </label>
            {isEditing ? (
              <input
                type="text"
                id="firstname"
                name="firstname"
                value={order?.firstname}
                onChange={handleChange}
                placeholder="Votre prénom"
                className="w-full px-4 py-3 border-gray-300 rounded-lg border-2 focus:border-2 focus:border-(--green-dark) transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                {currOrder?.firstname || "Non renseigné"}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="lastname" className="block text-sm font-medium text-gray-700 mb-2">
              Nom
            </label>
            {isEditing ? (
              <input
                type="text"
                id="lastname"
                name="lastname"
                value={order?.lastname}
                onChange={handleChange}
                placeholder="Votre nom"
                className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                {currOrder?.lastname || "Non renseigné"}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Téléphone
          </label>
          {isEditing ? (
            <input
              type="tel"
              id="phone"
              name="phone"
              value={order?.phone}
              onChange={handleChange}
              placeholder="06 12 34 56 78"
              className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
            />
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.phone || "Non renseigné"}</p>
          )}
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
            Adresse
          </label>
          {isEditing ? (
            <input
              type="text"
              id="address"
              name="address"
              value={order?.address}
              onChange={handleChange}
              placeholder="123 Rue de la Paix"
              className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
            />
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.address || "Non renseigné"}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              Ville
            </label>
            {isEditing ? (
              <input
                type="text"
                id="city"
                name="city"
                value={order?.city}
                onChange={handleChange}
                placeholder="Paris"
                className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.city || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label htmlFor="postcode" className="block text-sm font-medium text-gray-700 mb-2">
              Code Postal
            </label>
            {isEditing ? (
              <input
                type="text"
                id="postcode"
                name="postcode"
                value={order?.postcode}
                onChange={handleChange}
                placeholder="75001"
                className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.postcode || "Non renseigné"}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
            Pays
          </label>
          {isEditing ? (
            <input
              type="text"
              id="country"
              name="country"
              value={order?.country}
              onChange={handleChange}
              placeholder="France"
              className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
            />
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">{currOrder?.country || "Non renseigné"}</p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
            Methode de paiement
          </label>
          {isEditing ? (
            <select
              id="status"
              name="status"
              value={order?.status}
              onChange={handleChange}
              className="w-full px-4 py-3 focus:border-2 focus:border-(--green-dark) rounded-lg border-gray-300 border-2 transition-all"
            >
              <option value="pending">Paypal</option>
              <option value="delivered">Carte Bancaire</option>
              <option value="cancelled">Revolut</option>
            </select>
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {currOrder?.payment_method || "Non renseigné"}
            </p>
          )}
        </div>
        {/* <div className="w-full lg:w-1/2">
          {
            order?.order_items.map((item) => (
              <OrderItems key={item.id} item={item} />
            ))
          }
        </div> */}
      </div>
    </motion.div>

  )
};

export default Order;
