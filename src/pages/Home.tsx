import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import AnnouncementBar from "../components/layout/AnnouncementBar";
import Hero from "../sections/Hero";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";
import PromoBanner from "../sections/PromoBanner";
import Benefits from "../sections/Benefits";
import Footer from "../components/layout/Footer";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.substring(1);

    // Wait until the page has rendered before scrolling
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [location.hash]);

  return (
    <>
      <AnnouncementBar />

      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <PromoBanner />
        <Benefits />
        <Footer />
      </main>
    </>
  );
}

export default Home;
