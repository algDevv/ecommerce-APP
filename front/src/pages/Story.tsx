import { motion } from "framer-motion";

const Story = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            🌳 Notre histoire 🌳
          </h1>

          <div className="text-lg text-gray-600 max-w-3xl mx-auto mb-4 space-y-6">
            <p>
              Greenroots est né d’une idée simple : et si chacun pouvait
              contribuer facilement à la reforestation, un arbre à la fois ?
            </p>
            <p>
              Notre projet est né dans le cadre d’un travail d’école, mais il
              reflète une conviction profonde : la planète a besoin de nous, et
              chaque geste compte6
            </p>
            <p>
              Sur notre site, chacun peut financer la plantation d’arbres et
              suivre l’impact réel de sa contribution.
            </p>

            <p>
              Ensemble, nous participons à la restauration des forêts, à la
              protection de la biodiversité et à la lutte contre le changement
              climatique.
            </p>
            <p>
              Chez Greenroots, nous croyons qu’il n’est jamais trop tard pour
              replanter l’avenir 🌍.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Story;
