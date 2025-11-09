import { useState } from "react";
import Hero from "./Hero";
import HomeTreesSection from "./HomeTreesSection";
import HomeStorySection from "./HomeStorySection";
import HomeRootsSection from "./HomeRootsSection";

const Home = () => {
  const [heroAnimationComplete, setHeroAnimationComplete] =
    useState<boolean>(false);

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
