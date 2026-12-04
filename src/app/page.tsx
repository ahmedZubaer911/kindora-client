import CommunityImpact from "@/components/home/CommunityImpact";
import FeaturesSection from "@/components/home/FeaturesSection";
import GallerySection from "@/components/home/GallerySection";
import HeroSection from "@/components/home/HeroSection";
import LatestEvents from "@/components/home/LatestEvents";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LatestEvents />
      <CommunityImpact />
      <FeaturesSection />
      <GallerySection />
      <NewsletterSection />
    </>
  )
}
