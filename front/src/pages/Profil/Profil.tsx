import { motion } from "framer-motion";
import ProfileInfo from "./ProfilInfo";
import Orders from "./Orders";
import { LoadScript } from "@react-google-maps/api";

const Profil = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white py-20 my-20 px-6">
      <div className="max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Mon Profil</h1>
          <p className="text-gray-600">
            Gérez vos informations personnelles et consultez vos commandes
          </p>
        </motion.div>

        {/* Section Profil */}
        <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_KEY} libraries={["places"]}>
          <ProfileInfo />
        </LoadScript>

        <Orders/>
      </div>
    </div>
  );
};

export default Profil;
