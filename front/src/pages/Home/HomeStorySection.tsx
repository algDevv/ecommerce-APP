import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const HomeStorySection = () => {
  const navigate = useNavigate();
  return (
    <section className="text-center py-20 px-6 md:px-12 bg-gradient-to-b from-white to-gray-50 relative" style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1721494181338-db25b7a1d395?q=80&w=2062&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-xs"></div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white text-shadow-lg">Notre histoire</h2>
        <p className="text-white-500 text-lg mb-8 max-w-2xl mx-auto text-shadow-xl">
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
