import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import ContactCard from "./ContactCard";

const ContactInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Informations de contact
        </h2>

        <ContactCard
          icon={<FiMail className="w-6 h-6 text-green-700" />}
          title="Email"
          content="connect.greenroots@gmail.com"
          subtitle="Nous répondons sous 24h"
        />

        <ContactCard
          icon={<FiPhone className="w-6 h-6 text-green-700" />}
          title="Téléphone"
          content="+33 1 02 03 04 05"
          subtitle="Lun-Ven, 9h-18h"
        />

        <ContactCard
          icon={<FiMapPin className="w-6 h-6 text-green-700" />}
          title="Adresse"
          content="123 Avenue de la Forêt, 75001 Paris, France"
        />
      </div>

      {/* Image décorative */}
      <motion.div
        className="hidden md:block rounded-lg overflow-hidden shadow-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt="Nature"
          className="w-full h-64 object-cover"
        />
      </motion.div>
    </motion.div>
  );
};

export default ContactInfo;
