import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { db } from "@/db";

import { members } from "@/db/schemas";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
  }

  try {
    const users = await db.select().from(members);
    return NextResponse.json({
      user: {
        id: session.user.id,
      },
      users,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Erro ao buscar usuários." },
      { status: 500 },
    );
  }
}
