import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const HomeStorySection = () => {
  const navigate = useNavigate();
  return (
    <section className="text-center py-20 px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre histoire</h2>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Découvrez notre passion pour la nature et l'impact de chaque arbre que
          nous plantons.
        </p>
          <motion.button
            onClick={() => navigate("/our-story")}
            className="bg-gradient-to-br from-green-700 to-green-950 text-white px-6 py-3 rounded-lg text-lg"
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            À propos
          </motion.button>
      </motion.div>
    </section>
  );
};

export default HomeStorySection;
