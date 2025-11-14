import { motion } from "framer-motion";
import { useState } from "react";
import { FiEdit2, FiSave, FiX } from "react-icons/fi";
import { useAuth } from "../../Context/AuthContext";

const ProfilInfo = () => {
  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    nom: user?.nom || "",
    prenom: user?.prenom || "",
    email: user?.email || "",
    telephone: user?.telephone || "",
    adresse: user?.adresse || "",
    ville: user?.ville || "",
    codePostal: user?.codePostal || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    // TODO: Appeler l'API pour sauvegarder
    console.log("Données sauvegardées:", formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Réinitialiser avec les données du user
    setFormData({
      nom: user?.nom || "",
      prenom: user?.prenom || "",
      email: user?.email || "",
      telephone: user?.telephone || "",
      adresse: user?.adresse || "",
      ville: user?.ville || "",
      codePostal: user?.codePostal || "",
    });
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-lg p-8"
    >
      {/* En-tête */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Informations personnelles
        </h2>
        {!isEditing ? (
          <motion.button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiEdit2 className="w-4 h-4" />
            <span>Modifier</span>
          </motion.button>
        ) : (
          <div className="flex space-x-3">
            <motion.button
              onClick={handleCancel}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiX className="w-4 h-4" />
              <span>Annuler</span>
            </motion.button>
            <motion.button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiSave className="w-4 h-4" />
              <span>Sauvegarder</span>
            </motion.button>
          </div>
        )}
      </div>

      {/* Formulaire */}
      <div className="space-y-6">
        {/* Nom et Prénom */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="nom"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Nom
            </label>
            {isEditing ? (
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Votre nom"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                {formData.nom || "Non renseigné"}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="prenom"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Prénom
            </label>
            {isEditing ? (
              <input
                type="text"
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Votre prénom"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                {formData.prenom || "Non renseigné"}
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email
          </label>
          {isEditing ? (
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre.email@exemple.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {formData.email || "Non renseigné"}
            </p>
          )}
        </div>

        {/* Téléphone */}
        <div>
          <label
            htmlFor="telephone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Téléphone
          </label>
          {isEditing ? (
            <input
              type="tel"
              id="telephone"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="06 12 34 56 78"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {formData.telephone || "Non renseigné"}
            </p>
          )}
        </div>

        {/* Adresse */}
        <div>
          <label
            htmlFor="adresse"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Adresse
          </label>
          {isEditing ? (
            <input
              type="text"
              id="adresse"
              name="adresse"
              value={formData.adresse}
              onChange={handleChange}
              placeholder="123 Rue de la Paix"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {formData.adresse || "Non renseigné"}
            </p>
          )}
        </div>

        {/* Ville et Code Postal */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="ville"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Ville
            </label>
            {isEditing ? (
              <input
                type="text"
                id="ville"
                name="ville"
                value={formData.ville}
                onChange={handleChange}
                placeholder="Paris"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                {formData.ville || "Non renseigné"}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="codePostal"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Code Postal
            </label>
            {isEditing ? (
              <input
                type="text"
                id="codePostal"
                name="codePostal"
                value={formData.codePostal}
                onChange={handleChange}
                placeholder="75001"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                {formData.codePostal || "Non renseigné"}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilInfo;
