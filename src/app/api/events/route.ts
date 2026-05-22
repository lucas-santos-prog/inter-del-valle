// src/app/api/events/route.ts

import { db } from "@/db";
import { events } from "@/db/schemas";
import { auth } from "@/lib/auth";
import { desc } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { message: "Não autenticado." },
        { status: 401 },
      );
    }

    const userEvents = await db
      .select({
        id: events.id,
        name: events.name,
        description: events.description,
        date: events.date,
        hour: events.hour,
        address: events.address,
        type: events.type,
        finished: events.finished,
      })
      .from(events)
      .orderBy(desc(events.date));

    return NextResponse.json(
      {
        message: "Eventos encontrados.",
        user: {
          id: session.user.id,
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
        },
        events: userEvents,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET_EVENTS_ERROR:", error);

    return NextResponse.json(
      { message: "Erro interno ao buscar eventos." },
      { status: 500 },
    );
  }
}
