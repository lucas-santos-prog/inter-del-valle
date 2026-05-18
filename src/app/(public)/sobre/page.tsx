import AboutBannerSection from "@/components/website/sections/about/AboutBannerSection";
import AboutLanguageBarSection from "@/components/website/sections/about/AboutLanguageBarSection";
import AboutMissionSection from "@/components/website/sections/about/AboutMissionSection";
import AboutOficialTeamSection from "@/components/website/sections/about/AboutOficialTeamSection";
import AboutPublicEventSecton from "@/components/website/sections/about/AboutPublicEventSecton";
import AboutSponsorSliderSection from "@/components/website/sections/about/AboutSponsorSliderSection";

export default function AboutPage() {
  return (
    <>
      <AboutBannerSection />
      <AboutLanguageBarSection />
      <AboutSponsorSliderSection />
      <AboutMissionSection />
      <AboutPublicEventSecton />
      <AboutOficialTeamSection />
    </>
  );
}
