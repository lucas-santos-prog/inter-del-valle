import HomeAboutSection from "@/components/website/sections/home/HomeAboutSection";
import HomeCTASection from "@/components/website/sections/home/HomeCTASection";
import HomeHeroSection from "@/components/website/sections/home/HomeHeroSection";
import HomeInformalEventSection from "@/components/website/sections/home/HomeInformalEventSection";
import HomePlayersSection from "@/components/website/sections/home/HomePlayersSection";
import HomeSponsorsBannerSection from "@/components/website/sections/home/HomeSponsorsBannerSection";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeAboutSection />
      <HomeInformalEventSection />
      <HomeSponsorsBannerSection />
      <HomePlayersSection />
      <HomeCTASection />
    </>
  );
}
