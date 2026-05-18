import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";

import { db } from "@/db";
import { auth } from "@/lib/auth";
import { members, events, eventParticipants } from "@/db/schemas";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
  }

  const [member] = await db
    .select()
    .from(members)
    .where(eq(members.userId, session.user.id))
    .limit(1);

  const userEvents = member
    ? await db
        .select({
          id: events.id,
          name: events.name,
          date: events.date,
          type: events.type,
          finished: events.finished,
        })
        .from(eventParticipants)
        .innerJoin(events, eq(events.id, eventParticipants.eventId))
        .where(eq(eventParticipants.memberId, member.id))
        .orderBy(desc(events.date))
        .limit(20)
    : [];

  return NextResponse.json({
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
    },
    member: member ?? null,
    events: userEvents,
  });
}
