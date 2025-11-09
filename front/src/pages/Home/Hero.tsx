import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

interface TypewriterTextProps {
  text: string;
  className: string;
  delay?: number;
  duration?: number;
}

const TypewriterText = ({
  text,
  className,
  delay = 0,
  duration = 2,
}: TypewriterTextProps) => {
  const controls = useAnimation();

  useEffect(() => {
    const animateText = async () => {
      await new Promise((resolve) => setTimeout(resolve, delay * 1000));
      await controls.start({
        width: "100%",
        transition: { duration, ease: "easeInOut" },
      });
    };

    animateText();
  }, [controls, delay, duration]);

  return (
    <div className="relative inline-block">
      <span className={`${className} invisible`}>{text}</span>
      <motion.div
        className={`absolute top-0 left-0 overflow-hidden ${className}`}
        initial={{ width: "0%" }}
        animate={controls}
      >
        {text}
      </motion.div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="h-[50vh] relative flex items-center justify-center overflow-hidden">
      {/* Image de fond */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529027467590-53b96b2a71a2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1200')",
        }}
      ></div>

      {/* Overlay vert */}
      <div className="absolute inset-0 bg-green-950/30"></div>

      {/* Contenu */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight flex justify-center items-center space-x-4 drop-shadow-text">
          <TypewriterText
            text="GreenRoots"
            className="bg-gradient-to-r from-green-700 via-green-950 to-green-700 bg-clip-text text-transparent"
            delay={0}
            duration={1.5}
          />
        </h1>
        <motion.p
          className="text-lg md:text-xl mb-8 opacity-90"
          style={{ textShadow: "0 4px 12px rgba(0, 0, 0, 0.6)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 2 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="block md:inline">Ensemble,</span> plantons les
          racines d'un futur durable.
        </motion.p>
        <motion.div
          className="text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          <motion.button
            className="min-w-[140px] px-6 py-2 bg-gradient-to-br from-green-700 to-green-950 text-white text-sm font-medium rounded-lg"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Commencer
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
