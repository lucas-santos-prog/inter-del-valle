import CalendarBannerSection from "@/components/website/sections/calendar/CalendarBannerSection";
import CalendarServerEventListSection from "@/components/website/sections/calendar/CalendarServerEventListContainer";
import HomeCountdownSection from "@/components/website/sections/calendar/HomeCountdownSection";

import { Suspense } from "react";
import CalendarEventsLoading from "./loading";
import CalendarContactSection from "@/components/website/sections/calendar/CalendarContactSection";

export interface IEvent {
  id: string;
  name: string;
  description: string;
  date: string;
  hour: string;
  address: string;
  type: string;
  finished: boolean;
}

export default function SchedulePage() {
  return (
    <>
      <CalendarBannerSection />
      <HomeCountdownSection />
      <Suspense fallback={<CalendarEventsLoading />}>
        <CalendarServerEventListSection />
      </Suspense>
      <CalendarContactSection />
    </>
  );
}
