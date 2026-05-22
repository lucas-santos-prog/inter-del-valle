import { headers } from "next/headers";
import CalendarEventListSection from "@/components/website/sections/calendar/CalendarEventListSection";
import { IEvent } from "@/app/(public)/calendario/page";

export default async function CalendarServerEventListSection() {
  const request = await fetch("http://localhost:3000/api/events", {
    method: "GET",
    headers: await headers(),
    cache: "no-store",
  });

  const response = await request.json();

  const events: IEvent[] = response.events ?? [];

  return <CalendarEventListSection events={events} />;
}
