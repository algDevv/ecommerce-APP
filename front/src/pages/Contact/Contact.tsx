import { motion } from "framer-motion";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nous contacter
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-4">
            Vous avez des questions ou souhaitez en savoir plus sur Green Roots
            ? Notre équipe est là pour vous répondre.
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Que ce soit pour en savoir plus sur nos plantations, nos produits ou
            votre compte, n'hésitez pas à nous écrire.
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto mt-4">
            Nous nous engageons à répondre rapidement et à vous accompagner dans
            votre démarche écologique. Vous pouvez utiliser le formulaire
            ci-dessous, nous envoyer un email ou nous joindre via nos réseaux
            sociaux.
          </p>
        </motion.div>

        {/* Grille avec infos et formulaire */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;
