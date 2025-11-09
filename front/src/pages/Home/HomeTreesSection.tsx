import { motion } from "framer-motion";

interface HomeTreesSectionProps {
  startAnimation?: boolean;
}

const HomeTreesSection = ({
  startAnimation = false,
}: HomeTreesSectionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={startAnimation ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <section className="py-20 px-6 md:px-12">
        {/* Bloc 1 - Châtaignier */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-16 max-w-6xl mx-auto">
          {/* Texte Châtaignier - arrive de la gauche */}
          <motion.div
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-semibold mb-2">Châtaignier</h2>
            <p className="text-gray-600 mb-4">
              Arbre puissant aux larges feuilles vertes, ses fruits piquants
              cachent une douceur précieuse, et son bois raconte l'histoire des
              saisons.
            </p>
            <motion.button
              className="bg-gradient-to-br from-green-700 to-green-950 text-white px-4 py-2 rounded"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir
            </motion.button>
          </motion.div>

          {/* Image Châtaignier - arrive de la droite */}
          <motion.div
            className="order-1 md:order-2 rounded-lg w-full max-w-[400px] aspect-square md:ml-auto mx-auto md:mx-0 overflow-hidden"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1721830800850-378fe5b17394?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974"
              alt="Châtaignier"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Bloc 2 - Épicea */}
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Image Épicea - arrive de la gauche */}
          <motion.div
            className="rounded-lg w-full max-w-[400px] aspect-square md:mr-auto mx-auto md:mx-0 overflow-hidden"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1596575323302-3aafd6e03316?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=400"
              alt="Épicea"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Texte Épicea - arrive de la droite */}
          <motion.div
            className="order-1 md:order-2"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-semibold mb-2">Épicea</h2>
            <p className="text-gray-600 mb-4">
              Arbre élancé au feuillage vert dense, dont les branches en cône
              portent des aiguilles et des cônes pendants, symbole de forêt et
              de bois résineux.
            </p>
            <motion.button
              className="bg-gradient-to-br from-green-700 to-green-950 text-white px-4 py-2 rounded"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default HomeTreesSection;
