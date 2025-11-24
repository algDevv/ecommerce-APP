import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiEdit2, FiSave, FiX } from "react-icons/fi";
import { useAuth } from "../../Context/AuthContext";
import { Autocomplete } from "@react-google-maps/api";
import type { FormData } from "../../@types";

const apiUrl = import.meta.env.VITE_API_BASE_URL;

const ProfilInfo = () => {
  const { user, token, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isProfilEdited, setIsProfilEdited] = useState(false);
  const [messageLayout, setMessageLayout] = useState(false);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const messageRef = useRef<HTMLDivElement>(null);


  const [formData, setFormData] = useState<FormData>({
    nom: user?.lastname || "",
    prenom: user?.firstname || "",
    email: user?.email || "",
    telephone: user?.phone || "",
    adresse: user?.address || "",
    ville: user?.city || "",
    codePostal: user?.postcode || "",
  });

  const handlePlaceChanged = () => {
    if (!autocompleteRef.current) return;

    const place: google.maps.places.PlaceResult = autocompleteRef.current.getPlace();
    if (!place || !place.address_components) return;

    const comps: google.maps.GeocoderAddressComponent[] = place.address_components;

    const get = (type: string) => {
      const c = comps.find((component) => component.types.includes(type));
      return c ? c.long_name : "";
    };

    const streetNumber = get("street_number");
    const street = get("route");
    const city = get("locality");
    const postalCode = get("postal_code");

    const cleanAddress = streetNumber && street ? `${streetNumber} ${street}` : street || "";

    setFormData({
      ...formData,
      adresse: cleanAddress,
      ville: city,
      codePostal: postalCode,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const dataToSend = {
        firstname: formData.prenom,
        lastname: formData.nom,
        email: formData.email,
        phone: formData.telephone,
        address: formData.adresse,
        city: formData.ville,
        postcode: formData.codePostal,
      };

      const id = user?.id;
      const url = `${apiUrl}/api/v1/users/${id}`;

      const response = await fetch(
        url,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(dataToSend),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erreur lors de la mise à jour");
      }

      const updatedUser = await response.json();

      // Créer l'objet user mis à jour avec les nouveaux champs
      const userWithUpdatedFields = {
        ...user,
        firstname: updatedUser.firstname,
        lastname: updatedUser.lastname,
        email: updatedUser.email,
        phone: updatedUser.phone,
        address: updatedUser.address,
        city: updatedUser.city,
        postcode: updatedUser.postcode,
      };

      // Mettre à jour le contexte
      setUser(userWithUpdatedFields);

      localStorage.setItem("user", JSON.stringify(updatedUser));
      // Mettre à jour le localStorage
      // localStorage.setItem("user", JSON.stringify(userWithUpdatedFields));

      setMessageLayout(true)
      setIsProfilEdited(true)
      setIsEditing(false);
    } catch (error) {
      console.log(error)
      throw new Error("Echec lors de la modification du profil")
    } finally {
      setTimeout(() => {
        messageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    // Réinitialiser avec les données du user
    setFormData({
      nom: user?.lastname || "",
      prenom: user?.firstname || "",
      email: user?.email || "",
      telephone: user?.phone || "",
      adresse: user?.address || "",
      ville: user?.city || "",
      codePostal: user?.postcode || "",
    });
    setIsEditing(false);
  };

  useEffect(() => {
    setTimeout(() => {
      setIsProfilEdited(false)
      setMessageLayout(false)
    }, 5000);
  }, [messageLayout])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-lg max-w-4xl py-8"
    >
      <AnimatePresence>
        {messageLayout &&
          <motion.div
            ref={messageRef}
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 1 }} className="absolute top-0 left-0 z-50 w-full h-18 py-6 text-center bg-(--green-dark) text-white text-md">
            <div className='flex items-center justify-center gap-2 w-full hover:underline cursor-pointer'>
              {
                isProfilEdited && <span> Votre profil a été mis à jour avec succées ✅ </span>
              }
            </div>
          </motion.div>
        }
      </AnimatePresence>
      {/* En-tête */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Informations personnelles
        </h2>
        {!isEditing ? (
          <motion.button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 cursor-pointer px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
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
              disabled={isSaving}
              className={`flex items-center space-x-2 px-4 cursor-pointer py-2 rounded-lg transition-colors ${isSaving
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              whileHover={!isSaving ? { scale: 1.05 } : {}}
              whileTap={!isSaving ? { scale: 0.95 } : {}}
            >
              <FiX className="w-4 h-4" />
              <span>Annuler</span>
            </motion.button>
            <motion.button
              onClick={handleSave}
              disabled={isSaving}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg cursor-pointer transition-colors ${isSaving
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-green-700 hover:bg-green-800 text-white"
                }`}
              whileHover={!isSaving ? { scale: 1.05 } : {}}
              whileTap={!isSaving ? { scale: 0.95 } : {}}
            >
              <FiSave className="w-4 h-4" />
              <span>{isSaving ? "Sauvegarde..." : "Sauvegarder"}</span>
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
                {user?.lastname || "Non renseigné"}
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
                {user?.firstname || "Non renseigné"}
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
              {user?.email || "Non renseigné"}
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
              {user?.phone || "Non renseigné"}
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
            <Autocomplete onLoad={(ref) => (autocompleteRef.current = ref)} onPlaceChanged={handlePlaceChanged}>
              <input
                type="text"
                id="adresse"
                name="adresse"
                value={formData.adresse}
                onChange={handleChange}
                placeholder="123 Rue de la Paix"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </Autocomplete>
          ) : (
            <p className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
              {user?.address || "Non renseigné"}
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
                {user?.city || "Non renseigné"}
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
                {user?.postcode || "Non renseigné"}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilInfo;
