import { motion } from "framer-motion";

const HomeRootsSection = () => {
  const cards = [
    {
      title: "Planter, c'est agir.",
      description:
        "Chaque arbre que tu plantes contribue à restaurer la nature.",
    },
    {
      title: "Observer, c'est comprendre.",
      description:
        "Suis la croissance de tes arbres et apprends à connaître les espèces.",
    },
    {
      title: "Un geste simple, grand impact.",
      description:
        "Suis l'évolution de tes plantations et partage ton engagement.",
    },
    {
      title: "Des racines pour demain.",
      description: "Chaque graine plantée est une promesse pour l'avenir.",
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-gray-50">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Nos arbres, nos racines
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <h3 className="font-semibold text-lg mb-3 text-green-900">
              {card.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HomeRootsSection;
