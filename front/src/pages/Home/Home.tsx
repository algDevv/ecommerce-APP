import Hero from "./Hero";
import HomeTreesSection from "./HomeTreesSection";
import HomeStorySection from "./HomeStorySection";
import HomeRootsSection from "./HomeRootsSection";
import { useState } from "react";

const Home = () => {
  const [heroAnimationComplete, setHeroAnimationComplete] = useState(false);
  
  return (
    <>
      <Hero onAnimationComplete={() => setHeroAnimationComplete(true)} />
      <HomeTreesSection startAnimation={heroAnimationComplete} />
      <HomeStorySection />
      <HomeRootsSection />
    </>
  );
};

export default Home;
