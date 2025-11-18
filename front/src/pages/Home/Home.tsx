import { useState } from "react";
import Hero from "./Hero";
import HomeTreesSection from "./HomeTreesSection";
import HomeStorySection from "./HomeStorySection";
import HomeRootsSection from "./HomeRootsSection";

const Home = () => {
  const [heroAnimationComplete, setHeroAnimationComplete] =
    useState(false);

  return (
    <div className="overflow-x-hidden">
      <Hero onAnimationComplete={() => setHeroAnimationComplete(true)} />
      <HomeTreesSection startAnimation={heroAnimationComplete} />
      <HomeStorySection />
      <HomeRootsSection />
    </div>
  );
};

export default Home;
