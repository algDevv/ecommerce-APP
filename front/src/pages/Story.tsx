import { motion } from "framer-motion";
import { FaSeedling, FaTree, FaGlobeAmericas, FaHeart } from "react-icons/fa";

const Story = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête avec animation */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-5xl font-bold text-gray-900 mb-4">
            Notre Histoire
          </h1>
          <div className="flex justify-center items-center gap-3 text-4xl">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌳
            </motion.span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            >
              🌱
            </motion.span>
            <motion.span
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            >
              🌿
            </motion.span>
          </div>
        </motion.div>

        {/* Section 1 - L'origine */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-100 p-4 rounded-full">
              <FaSeedling className="text-3xl text-green-700" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              Une idée simple
            </h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            Greenroots est né d'une idée simple : et si chacun pouvait
            contribuer facilement à la reforestation, un arbre à la fois ?
          </p>
        </motion.div>

        {/* Section 2 - Le projet */}
        <motion.div
          className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-8 md:p-12 mb-12"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-white p-4 rounded-full">
              <FaTree className="text-3xl text-green-700" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              Un projet étudiant, une conviction profonde
            </h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            Notre projet est né dans le cadre d'un travail d'école, mais il
            reflète une conviction profonde : la planète a besoin de nous, et
            chaque geste compte.
          </p>
        </motion.div>

        {/* Section 3 - La mission */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-100 p-4 rounded-full">
              <FaGlobeAmericas className="text-3xl text-green-700" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Notre mission</h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Sur notre site, chacun peut financer la plantation d'arbres et
            suivre l'impact réel de sa contribution.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Ensemble, nous participons à la restauration des forêts, à la
            protection de la biodiversité et à la lutte contre le changement
            climatique.
          </p>
        </motion.div>

        {/* Citation finale */}
        <motion.div
          className="text-center bg-gradient-to-r from-green-700 to-green-900 rounded-2xl shadow-2xl p-12 text-white"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <FaHeart className="text-5xl mx-auto mb-6 animate-pulse" />
          <p className="text-2xl md:text-3xl font-semibold leading-relaxed">
            Chez Greenroots, nous croyons qu'il n'est jamais trop tard pour
            replanter l'avenir
          </p>
          <p className="text-4xl mt-6">🌍</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Story;
