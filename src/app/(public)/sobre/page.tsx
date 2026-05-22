import AboutBannerSection from "@/components/website/sections/about/AboutBannerSection";
import AboutLanguageBarSection from "@/components/website/sections/about/AboutLanguageBarSection";
import AboutMissionSection from "@/components/website/sections/about/AboutMissionSection";
import AboutOficialTeamSection from "@/components/website/sections/about/AboutOficialTeamSection";
import AboutOurTimelineSection from "@/components/website/sections/about/AboutOurTimelineSection";
import AboutOurValuesSection from "@/components/website/sections/about/AboutOurValuesSection";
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
      <AboutOurValuesSection />
      <AboutOurTimelineSection />
    </>
  );
}
