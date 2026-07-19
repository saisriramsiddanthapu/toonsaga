import Navbar from "@/components/layout/Navbar";
import HeroCarousel from "@/components/sections/HeroCarousel";
import FeaturedStories from "@/components/sections/FeaturedStories";
import WallpaperSection from "@/components/sections/WallpaperSection";
import ComingSoon from "@/components/sections/ComingSoon";
import CreatorSection from "@/components/sections/CreatorSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroCarousel />
      <FeaturedStories />
      <WallpaperSection />
      <ComingSoon />
      <CreatorSection />
      <Footer />
    </>
  );
}